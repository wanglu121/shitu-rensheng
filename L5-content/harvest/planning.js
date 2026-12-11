/* ============================================================================
 * L5-content/harvest/planning.js —— 规划调研语料包（第二波收割产物）
 * 由 _dev/harvest-events.js 从活跃目录原样收割：正文/选项文案不动，
 * 档位标签（tier/decide）剥除，改声明动作 act；运行时由 event-catalog.js 按位派生。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};
  ST.content.harvest["planning"] =
[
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
  "title": "回购方案收到不同意见",
  "body": "{project}的部门研究材料包含按固定收益回购股权的条款，财政意见未签、合法性意见提出异议。本次会议研究部门投资意见，政府承诺另需审批。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核对回购条款和资金条件，补齐财政及司法意见，再提交投资建议"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "删去固定收益回购条款，保留现有预算能支持的配套"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "把回购条款和不同意见提交有权机关审议，先等回复"
   },
   {
    "act": "push",
    "mods": {
     "overreach": 1
    },
    "advance": true,
    "text": "不附不同意见，要求按固定收益回购条款签约并实施"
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
  "title": "项目用地需求超过现有指标",
  "body": "{project}已提出用地需求，本县已获分配指标不足。市级主管机关要求申报缺口，自然资源部门说明开工前需要用地批准。你需要研究申请指标或备选址。",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "通过市级政府与市级自然资源主管机关据实申报指标缺口，依法核实备选地块和资金条件，后移实施排期"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "研究合法存量地块，由自然资源机关核实规划与供地条件，接受区位变化"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交指标缺口与存量方案，等待有权机关核定，未获合法用地手续不实施"
   },
   {
    "act": "push",
    "mods": {
     "overreach": 1
    },
    "advance": true,
    "text": "未获用地批准就要求实施，并倒填批准日期"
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
    "act": "verify",
    "mods": {},
    "text": "比选避耕地后依法定选址：依法避让绿线与永久基本农田，不以事后补划代替法定占用批准"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "限定备选地块再提交选址：另选地块，限期再定：定下先调后占的原则，让招商报两个备选地块，限期提交"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "暂缓选址报请专项核查：附耕地与绿线重叠图，等待合法审查结论"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "答应先落地后补占补手续：答应招商先落地：占补的事以后想办法补上"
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
    "act": "verify",
    "mods": {},
    "text": "比选合法备选址并依法核原址：永久基本农田按法定禁止与例外审查，不以联席会替代审批"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "改用避让站址并协调供电需求：直接改推荐避让站址，原址取消，供电公司的工作做在会前"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交站址规划冲突有权会审：未有合法用地条件前不定开工"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "允许先占基本农田后补手续：先占先建，农田的事手续后补，保供要紧"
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
  "id": "fsrf.C4.f",
  "source": "own",
  "cluster": "commerce_soe",
  "title": "国有物业拟转让，首轮意向只有一家",
  "body": "市场触达记录不完整，拟拍卖的底价又沿用数年前的评估。",
  "opts": [
   {
    "act": "verify",
    "text": "核对评估基准、披露和交易程序，补足公开期后重新组织",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先完成产权和评估更新，延期挂牌并说明预计成本",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留原意向和评估意见，申请法定程序复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把唯一意向当作充分竞争，维持老评估直接定价",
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
  "id": "policynew.C4.review",
  "source": "own",
  "cluster": "office_affairs",
  "title": "一份旧文件的实施评估把政策变动当作效果",
  "body": "评估期里又实施了新补贴，受访企业把两项优惠报在同一档。",
  "opts": [
   {
    "act": "verify",
    "text": "比对不同适用时段、对象及申领记录，分别评估两项措施",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先报告有独立凭证的一项，另一项用待验证情景代替明确结论",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存调查原件，送审评估范围，暂缓写因果性意见",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将两项补贴的效果全记入旧文件，省掉额外调查",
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
  "id": "policynew.C4.trace",
  "source": "bureau",
  "cluster": "office_affairs",
  "title": "政策评估要求报三个反例，受托单位还没访问过",
  "body": "上一稿只附了当地提供的三个先进点位，原访查合同要求覆盖失效场景。",
  "opts": [
   {
    "act": "verify",
    "text": "核对受托合同及样本范围，安排独立复访和记录并按结果上报",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先报已核实的反例和剩余证据缺口，要求延期提交完整评估",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存提交稿与委托约定，报请确认是否需要重新评估",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用先进点位的表述改三段反面文字充数",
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
  "id": "partyleadnew.C4.split",
  "source": "own",
  "cluster": "office_affairs",
  "title": "基层组织换届方案中两个候选人资格有争议",
  "body": "核实可在一周内完成；直接调整名额可能影响选举日。",
  "opts": [
   {
    "act": "verify",
    "text": "督促核实参选资格及书面异议，按选举规则安排余下程序",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先审查无争议组织的材料，争议组织另安排会期",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "请组织部门书面复核资格并报告有权机关，现名单标作待核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "让基层自行删去争议者，再补无异议证明",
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
  "id": "partyleadnew.C4.integrity",
  "source": "own",
  "cluster": "office_affairs",
  "title": "班子评议里有人要求隐去一次未回避的发言",
  "body": "会议原始记录完整，相关决定还未生效，承办方担心重新研究耽误日程。",
  "opts": [
   {
    "act": "verify",
    "text": "核对原始记录，按规定处理回避并组织重新研究受影响事项",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先执行不受影响的决定，争议项重议，接受进度推迟",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "封存记录向有权机关报告程序疑点，暂缓该项落实",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "重打会议纪要删去发言和表决，维持已经议定的口径",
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
  "id": "partyleadnew.C4.forum",
  "source": "cross",
  "cluster": "office_affairs",
  "title": "委员会和政府都排了会议，但一个议题还没论证完",
  "body": "政府需要先完成条件审查；委员会研究的是方向和责任，不能替代实施审批。",
  "opts": [
   {
    "act": "verify",
    "text": "厘清两个会议各自所需材料和职权，等会商完成后按顺序组织议事",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究方向和监督事项，具体方案另由政府按期审议",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "列明尚未形成的条件和意见，提请调整议程并保留会前材料",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将委员会讨论纪要当作政府批复发给施工单位",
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
  "id": "govnew.C4.access",
  "source": "own",
  "cluster": "livelihood",
  "title": "三个政府服务点同时调整，居民只有一条可达路线",
  "body": "总体方案各点分别闭馆一天，恰逢替代接驳交通也改线。",
  "opts": [
   {
    "act": "verify",
    "text": "对齐三个点的停运时段和交通，安排连续服务、通告及现场引导",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障高频业务地点开放，暂停低频业务并先约后办",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记重叠停运和影响范围，提交主管会商调整计划",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "分别发三份通知，哪处都不解释替代路线",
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
  "id": "dev.F4.0.0",
  "title": "企业投资项目申报：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：把项目意向当成已具备投资条件，实际资金来源尚未落实。这周就要答复，你准备怎么办？\n依据：资金证明、建设条件清单与申报时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "企业投资项目申报：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：把项目意向当成已具备投资条件，实际资金来源尚未落实。这周就要答复，你准备怎么办？\n依据：资金证明、建设条件清单与申报时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "企业投资项目申报：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：把项目意向当成已具备投资条件，实际资金来源尚未落实。这周就要答复，你准备怎么办？\n依据：资金证明、建设条件清单与申报时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域重大项目储备评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：把项目意向当成已具备投资条件，实际资金来源尚未落实。这周就要答复，你准备怎么办？\n依据：资金证明、建设条件清单与申报时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省重大工程投资论证：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：把项目意向当成已具备投资条件，实际资金来源尚未落实。这周就要答复，你准备怎么办？\n依据：资金证明、建设条件清单与申报时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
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
    "text": "将意向、已核条件和待补条件分开评估，不以入库代替审批",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "dev.F4.0.1",
  "title": "企业投资项目申报：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。人手只够做一部分，你打算怎么安排？\n依据：资金证明、建设条件清单与申报时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "企业投资项目申报：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。人手只够做一部分，你打算怎么安排？\n依据：资金证明、建设条件清单与申报时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，再安排剩下的工作",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "企业投资项目申报：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。人手只够做一部分，你打算怎么安排？\n依据：资金证明、建设条件清单与申报时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，再安排剩下的工作",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域重大项目储备评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。人手只够做一部分，你打算怎么安排？\n依据：资金证明、建设条件清单与申报时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，再安排剩下的工作",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省重大工程投资论证：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。人手只够做一部分，你打算怎么安排？\n依据：资金证明、建设条件清单与申报时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，再安排剩下的工作",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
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
    "text": "将意向、已核条件和待补条件分开评估，不以入库代替审批，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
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
  "id": "dev.F4.0.2",
  "title": "企业投资项目申报：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。你准备怎么向对方说明情况？\n依据：资金证明、建设条件清单与申报时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "企业投资项目申报：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。你准备怎么向对方说明情况？\n依据：资金证明、建设条件清单与申报时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，回头问问是否真的解决",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "企业投资项目申报：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。你准备怎么向对方说明情况？\n依据：资金证明、建设条件清单与申报时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，回头问问是否真的解决",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域重大项目储备评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。你准备怎么向对方说明情况？\n依据：资金证明、建设条件清单与申报时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，回头问问是否真的解决",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省重大工程投资论证：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。你准备怎么向对方说明情况？\n依据：资金证明、建设条件清单与申报时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，回头问问是否真的解决",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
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
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "将意向、已核条件和待补条件分开评估，不以入库代替审批，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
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
   "line": "dev",
   "index": 0,
   "kind": 2,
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
  "id": "dev.F4.0.3",
  "title": "企业投资项目申报：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：把项目意向当成已具备投资条件，实际资金来源尚未落实。工作卡在这里，等你拿主意。\n依据：资金证明、建设条件清单与申报时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "企业投资项目申报：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：把项目意向当成已具备投资条件，实际资金来源尚未落实。工作卡在这里，等你拿主意。\n依据：资金证明、建设条件清单与申报时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，把双方分歧说清楚",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "企业投资项目申报：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：把项目意向当成已具备投资条件，实际资金来源尚未落实。工作卡在这里，等你拿主意。\n依据：资金证明、建设条件清单与申报时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，把双方分歧说清楚",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域重大项目储备评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：把项目意向当成已具备投资条件，实际资金来源尚未落实。工作卡在这里，等你拿主意。\n依据：资金证明、建设条件清单与申报时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，把双方分歧说清楚",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省重大工程投资论证：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：把项目意向当成已具备投资条件，实际资金来源尚未落实。工作卡在这里，等你拿主意。\n依据：资金证明、建设条件清单与申报时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，把双方分歧说清楚",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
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
    "text": "将意向、已核条件和待补条件分开评估，不以入库代替审批，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "dev.F4.0.4",
  "title": "企业投资项目申报：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：把项目意向当成已具备投资条件，实际资金来源尚未落实。这周还得说明情况，你准备怎么办？\n依据：资金证明、建设条件清单与申报时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "企业投资项目申报：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：把项目意向当成已具备投资条件，实际资金来源尚未落实。这周还得说明情况，你准备怎么办？\n依据：资金证明、建设条件清单与申报时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，如实说明还没弄清的地方",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "企业投资项目申报：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：把项目意向当成已具备投资条件，实际资金来源尚未落实。这周还得说明情况，你准备怎么办？\n依据：资金证明、建设条件清单与申报时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，如实说明还没弄清的地方",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域重大项目储备评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：把项目意向当成已具备投资条件，实际资金来源尚未落实。这周还得说明情况，你准备怎么办？\n依据：资金证明、建设条件清单与申报时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，如实说明还没弄清的地方",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省重大工程投资论证：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：把项目意向当成已具备投资条件，实际资金来源尚未落实。这周还得说明情况，你准备怎么办？\n依据：资金证明、建设条件清单与申报时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，如实说明还没弄清的地方",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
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
    "text": "将意向、已核条件和待补条件分开评估，不以入库代替审批，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  ]
 },
 {
  "id": "dev.F4.0.5",
  "title": "企业投资项目申报：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。有人建议先算完成、以后再补，你会怎么选？\n依据：资金证明、建设条件清单与申报时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "企业投资项目申报：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。有人建议先算完成、以后再补，你会怎么选？\n依据：资金证明、建设条件清单与申报时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，没做完就继续处理",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "企业投资项目申报：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。有人建议先算完成、以后再补，你会怎么选？\n依据：资金证明、建设条件清单与申报时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，没做完就继续处理",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域重大项目储备评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。有人建议先算完成、以后再补，你会怎么选？\n依据：资金证明、建设条件清单与申报时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，没做完就继续处理",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省重大工程投资论证：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：把项目意向当成已具备投资条件，实际资金来源尚未落实。有人建议先算完成、以后再补，你会怎么选？\n依据：资金证明、建设条件清单与申报时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "将意向、已核条件和待补条件分开评估，不以入库代替审批，没做完就继续处理",
     "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资金证明、建设条件清单与申报时点",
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
    "text": "将意向、已核条件和待补条件分开评估，不以入库代替审批，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估资金与建设条件齐备的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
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
  "id": "dev.F4.3.0",
  "title": "产业招商条件复核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：优惠条款限定本地采购，合法性审查未对限制竞争作说明。这周就要答复，你准备怎么办？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "产业招商条件复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：优惠条款限定本地采购，合法性审查未对限制竞争作说明。这周就要答复，你准备怎么办？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "产业招商条件复核：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：优惠条款限定本地采购，合法性审查未对限制竞争作说明。这周就要答复，你准备怎么办？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域招商政策公平竞争审查：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：优惠条款限定本地采购，合法性审查未对限制竞争作说明。这周就要答复，你准备怎么办？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国统一市场准入规则评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：优惠条款限定本地采购，合法性审查未对限制竞争作说明。这周就要答复，你准备怎么办？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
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
    "text": "剔除无依据的限制条件，将合法服务与财政承诺分开",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "dev.F4.3.1",
  "title": "产业招商条件复核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。人手只够做一部分，你打算怎么安排？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "产业招商条件复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。人手只够做一部分，你打算怎么安排？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，再安排剩下的工作",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "产业招商条件复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。人手只够做一部分，你打算怎么安排？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，再安排剩下的工作",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域招商政策公平竞争审查：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。人手只够做一部分，你打算怎么安排？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，再安排剩下的工作",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国统一市场准入规则评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。人手只够做一部分，你打算怎么安排？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，再安排剩下的工作",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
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
    "text": "剔除无依据的限制条件，将合法服务与财政承诺分开，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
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
  "id": "dev.F4.3.2",
  "title": "产业招商条件复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。你准备怎么向对方说明情况？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "产业招商条件复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。你准备怎么向对方说明情况？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，回头问问是否真的解决",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "产业招商条件复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。你准备怎么向对方说明情况？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，回头问问是否真的解决",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域招商政策公平竞争审查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。你准备怎么向对方说明情况？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，回头问问是否真的解决",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国统一市场准入规则评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。你准备怎么向对方说明情况？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，回头问问是否真的解决",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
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
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "剔除无依据的限制条件，将合法服务与财政承诺分开，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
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
   "line": "dev",
   "index": 3,
   "kind": 2,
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
  "id": "dev.F4.3.3",
  "title": "产业招商条件复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：优惠条款限定本地采购，合法性审查未对限制竞争作说明。工作卡在这里，等你拿主意。\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "产业招商条件复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：优惠条款限定本地采购，合法性审查未对限制竞争作说明。工作卡在这里，等你拿主意。\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，把双方分歧说清楚",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "产业招商条件复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：优惠条款限定本地采购，合法性审查未对限制竞争作说明。工作卡在这里，等你拿主意。\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，把双方分歧说清楚",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域招商政策公平竞争审查：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：优惠条款限定本地采购，合法性审查未对限制竞争作说明。工作卡在这里，等你拿主意。\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，把双方分歧说清楚",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国统一市场准入规则评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：优惠条款限定本地采购，合法性审查未对限制竞争作说明。工作卡在这里，等你拿主意。\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，把双方分歧说清楚",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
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
    "text": "剔除无依据的限制条件，将合法服务与财政承诺分开，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "dev.F4.3.4",
  "title": "产业招商条件复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：优惠条款限定本地采购，合法性审查未对限制竞争作说明。这周还得说明情况，你准备怎么办？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "产业招商条件复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：优惠条款限定本地采购，合法性审查未对限制竞争作说明。这周还得说明情况，你准备怎么办？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，如实说明还没弄清的地方",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "产业招商条件复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：优惠条款限定本地采购，合法性审查未对限制竞争作说明。这周还得说明情况，你准备怎么办？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，如实说明还没弄清的地方",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域招商政策公平竞争审查：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：优惠条款限定本地采购，合法性审查未对限制竞争作说明。这周还得说明情况，你准备怎么办？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，如实说明还没弄清的地方",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国统一市场准入规则评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：优惠条款限定本地采购，合法性审查未对限制竞争作说明。这周还得说明情况，你准备怎么办？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，如实说明还没弄清的地方",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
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
    "text": "剔除无依据的限制条件，将合法服务与财政承诺分开，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  ]
 },
 {
  "id": "dev.F4.3.5",
  "title": "产业招商条件复核：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。有人建议先算完成、以后再补，你会怎么选？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "产业招商条件复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。有人建议先算完成、以后再补，你会怎么选？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，没做完就继续处理",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "产业招商条件复核：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。有人建议先算完成、以后再补，你会怎么选？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，没做完就继续处理",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域招商政策公平竞争审查：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。有人建议先算完成、以后再补，你会怎么选？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，没做完就继续处理",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国统一市场准入规则评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：优惠条款限定本地采购，合法性审查未对限制竞争作说明。有人建议先算完成、以后再补，你会怎么选？\n依据：协议草案、政策依据与公平竞争审查意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除无依据的限制条件，将合法服务与财政承诺分开，没做完就继续处理",
     "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "协议草案、政策依据与公平竞争审查意见",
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
    "text": "剔除无依据的限制条件，将合法服务与财政承诺分开，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保留现有政策允许的公共服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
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
  "id": "gov.F4.5.0",
  "title": "政府决策执行复核：说法对不上",
  "body": "镇内有关办、中心和县级主责部门送来的两份资料对不上：任务下达数被当成落实数，关键效果尚无验证。这周就要答复，你准备怎么办？\n依据：决策记录、责任清单与效果证明。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "政府决策执行复核：说法对不上",
    "body": "镇内有关办、中心和县级主责部门送来的两份资料对不上：任务下达数被当成落实数，关键效果尚无验证。这周就要答复，你准备怎么办？\n依据：决策记录、责任清单与效果证明。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "政府决策执行复核：说法对不上",
    "body": "本级主管部门送来的两份资料对不上：任务下达数被当成落实数，关键效果尚无验证。这周就要答复，你准备怎么办？\n依据：决策记录、责任清单与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政府决策执行复核：说法对不上",
    "body": "本级主管部门及相关县级政府送来的两份资料对不上：任务下达数被当成落实数，关键效果尚无验证。这周就要答复，你准备怎么办？\n依据：决策记录、责任清单与效果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级重大决策执行评估：说法对不上",
    "body": "相关市级政府及本级主管部门送来的两份资料对不上：任务下达数被当成落实数，关键效果尚无验证。这周就要答复，你准备怎么办？\n依据：决策记录、责任清单与效果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家重大决策落实评估：说法对不上",
    "body": "相关省级政府及中央有关部门送来的两份资料对不上：任务下达数被当成落实数，关键效果尚无验证。这周就要答复，你准备怎么办？\n依据：决策记录、责任清单与效果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策记录、责任清单与效果证明",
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
    "text": "分开部署、实施和效果，安排责任单位据实复核",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "gov.F4.5.1",
  "title": "政府决策执行复核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：任务下达数被当成落实数，关键效果尚无验证。人手只够做一部分，你打算怎么安排？\n依据：决策记录、责任清单与效果证明。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "政府决策执行复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：任务下达数被当成落实数，关键效果尚无验证。人手只够做一部分，你打算怎么安排？\n依据：决策记录、责任清单与效果证明。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，再安排剩下的工作",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "政府决策执行复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：任务下达数被当成落实数，关键效果尚无验证。人手只够做一部分，你打算怎么安排？\n依据：决策记录、责任清单与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，再安排剩下的工作",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政府决策执行复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：任务下达数被当成落实数，关键效果尚无验证。人手只够做一部分，你打算怎么安排？\n依据：决策记录、责任清单与效果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，再安排剩下的工作",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级重大决策执行评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：任务下达数被当成落实数，关键效果尚无验证。人手只够做一部分，你打算怎么安排？\n依据：决策记录、责任清单与效果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，再安排剩下的工作",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家重大决策落实评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：任务下达数被当成落实数，关键效果尚无验证。人手只够做一部分，你打算怎么安排？\n依据：决策记录、责任清单与效果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，再安排剩下的工作",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策记录、责任清单与效果证明",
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
    "text": "分开部署、实施和效果，安排责任单位据实复核，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "gov.F4.5.3",
  "title": "政府决策执行复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：任务下达数被当成落实数，关键效果尚无验证。工作卡在这里，等你拿主意。\n依据：决策记录、责任清单与效果证明。\n边界：超出本镇职责，报县级主管机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "政府决策执行复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：任务下达数被当成落实数，关键效果尚无验证。工作卡在这里，等你拿主意。\n依据：决策记录、责任清单与效果证明。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，把双方分歧说清楚",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "政府决策执行复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：任务下达数被当成落实数，关键效果尚无验证。工作卡在这里，等你拿主意。\n依据：决策记录、责任清单与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，把双方分歧说清楚",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "政府决策执行复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：任务下达数被当成落实数，关键效果尚无验证。工作卡在这里，等你拿主意。\n依据：决策记录、责任清单与效果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，把双方分歧说清楚",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级重大决策执行评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：任务下达数被当成落实数，关键效果尚无验证。工作卡在这里，等你拿主意。\n依据：决策记录、责任清单与效果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，把双方分歧说清楚",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "国家重大决策落实评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：任务下达数被当成落实数，关键效果尚无验证。工作卡在这里，等你拿主意。\n依据：决策记录、责任清单与效果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，把双方分歧说清楚",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策记录、责任清单与效果证明",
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
    "text": "分开部署、实施和效果，安排责任单位据实复核，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "gov.F4.5.4",
  "title": "政府决策执行复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：任务下达数被当成落实数，关键效果尚无验证。这周还得说明情况，你准备怎么办？\n依据：决策记录、责任清单与效果证明。\n边界：超出本镇职责，报县级主管机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "政府决策执行复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任务下达数被当成落实数，关键效果尚无验证。这周还得说明情况，你准备怎么办？\n依据：决策记录、责任清单与效果证明。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，如实说明还没弄清的地方",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "政府决策执行复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任务下达数被当成落实数，关键效果尚无验证。这周还得说明情况，你准备怎么办？\n依据：决策记录、责任清单与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，如实说明还没弄清的地方",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "政府决策执行复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任务下达数被当成落实数，关键效果尚无验证。这周还得说明情况，你准备怎么办？\n依据：决策记录、责任清单与效果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，如实说明还没弄清的地方",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级重大决策执行评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任务下达数被当成落实数，关键效果尚无验证。这周还得说明情况，你准备怎么办？\n依据：决策记录、责任清单与效果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，如实说明还没弄清的地方",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "国家重大决策落实评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：任务下达数被当成落实数，关键效果尚无验证。这周还得说明情况，你准备怎么办？\n依据：决策记录、责任清单与效果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，如实说明还没弄清的地方",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策记录、责任清单与效果证明",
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
    "text": "分开部署、实施和效果，安排责任单位据实复核，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "gov.F4.5.5",
  "title": "政府决策执行复核：现在能算办完吗",
  "body": "镇内有关办、中心和县级主责部门说事情已经办完，你却发现：任务下达数被当成落实数，关键效果尚无验证。有人建议先算完成、以后再补，你会怎么选？\n依据：决策记录、责任清单与效果证明。\n边界：超出本镇职责，报县级主管机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "政府决策执行复核：现在能算办完吗",
    "body": "镇内有关办、中心和县级主责部门说事情已经办完，你却发现：任务下达数被当成落实数，关键效果尚无验证。有人建议先算完成、以后再补，你会怎么选？\n依据：决策记录、责任清单与效果证明。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，没做完就继续处理",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "政府决策执行复核：现在能算办完吗",
    "body": "本级主管部门说事情已经办完，你却发现：任务下达数被当成落实数，关键效果尚无验证。有人建议先算完成、以后再补，你会怎么选？\n依据：决策记录、责任清单与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，没做完就继续处理",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "政府决策执行复核：现在能算办完吗",
    "body": "本级主管部门及相关县级政府说事情已经办完，你却发现：任务下达数被当成落实数，关键效果尚无验证。有人建议先算完成、以后再补，你会怎么选？\n依据：决策记录、责任清单与效果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，没做完就继续处理",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级重大决策执行评估：现在能算办完吗",
    "body": "相关市级政府及本级主管部门说事情已经办完，你却发现：任务下达数被当成落实数，关键效果尚无验证。有人建议先算完成、以后再补，你会怎么选？\n依据：决策记录、责任清单与效果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，没做完就继续处理",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "国家重大决策落实评估：现在能算办完吗",
    "body": "相关省级政府及中央有关部门说事情已经办完，你却发现：任务下达数被当成落实数，关键效果尚无验证。有人建议先算完成、以后再补，你会怎么选？\n依据：决策记录、责任清单与效果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，没做完就继续处理",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策记录、责任清单与效果证明",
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
    "text": "分开部署、实施和效果，安排责任单位据实复核，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "edu.F4.0.0",
  "title": "学位与招生安排：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：预测未扣除重复登记，资源计划高估了新增需求。这周就要答复，你准备怎么办？\n依据：学籍数据、人口预测与资源清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "学位与招生安排：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：预测未扣除重复登记，资源计划高估了新增需求。这周就要答复，你准备怎么办？\n依据：学籍数据、人口预测与资源清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "学位与招生安排：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：预测未扣除重复登记，资源计划高估了新增需求。这周就要答复，你准备怎么办？\n依据：学籍数据、人口预测与资源清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省义务教育资源评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：预测未扣除重复登记，资源计划高估了新增需求。这周就要答复，你准备怎么办？\n依据：学籍数据、人口预测与资源清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国义务教育资源政策评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：预测未扣除重复登记，资源计划高估了新增需求。这周就要答复，你准备怎么办？\n依据：学籍数据、人口预测与资源清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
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
    "text": "校正重复和迁移口径，依法调整资源建议并保障在学学生",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  ]
 },
 {
  "id": "edu.F4.0.1",
  "title": "学位与招生安排：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：预测未扣除重复登记，资源计划高估了新增需求。人手只够做一部分，你打算怎么安排？\n依据：学籍数据、人口预测与资源清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "学位与招生安排：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：预测未扣除重复登记，资源计划高估了新增需求。人手只够做一部分，你打算怎么安排？\n依据：学籍数据、人口预测与资源清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，再安排剩下的工作",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "学位与招生安排：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：预测未扣除重复登记，资源计划高估了新增需求。人手只够做一部分，你打算怎么安排？\n依据：学籍数据、人口预测与资源清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，再安排剩下的工作",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省义务教育资源评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：预测未扣除重复登记，资源计划高估了新增需求。人手只够做一部分，你打算怎么安排？\n依据：学籍数据、人口预测与资源清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，再安排剩下的工作",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国义务教育资源政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：预测未扣除重复登记，资源计划高估了新增需求。人手只够做一部分，你打算怎么安排？\n依据：学籍数据、人口预测与资源清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，再安排剩下的工作",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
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
    "text": "校正重复和迁移口径，依法调整资源建议并保障在学学生，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "edu.F4.0.2",
  "title": "学位与招生安排：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：预测未扣除重复登记，资源计划高估了新增需求。你准备怎么向对方说明情况？\n依据：学籍数据、人口预测与资源清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "学位与招生安排：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：预测未扣除重复登记，资源计划高估了新增需求。你准备怎么向对方说明情况？\n依据：学籍数据、人口预测与资源清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，回头问问是否真的解决",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "学位与招生安排：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：预测未扣除重复登记，资源计划高估了新增需求。你准备怎么向对方说明情况？\n依据：学籍数据、人口预测与资源清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，回头问问是否真的解决",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省义务教育资源评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：预测未扣除重复登记，资源计划高估了新增需求。你准备怎么向对方说明情况？\n依据：学籍数据、人口预测与资源清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，回头问问是否真的解决",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国义务教育资源政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：预测未扣除重复登记，资源计划高估了新增需求。你准备怎么向对方说明情况？\n依据：学籍数据、人口预测与资源清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，回头问问是否真的解决",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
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
    "text": "校正重复和迁移口径，依法调整资源建议并保障在学学生，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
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
   "line": "edu",
   "index": 0,
   "kind": 2,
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
  "id": "edu.F4.0.3",
  "title": "学位与招生安排：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：预测未扣除重复登记，资源计划高估了新增需求。工作卡在这里，等你拿主意。\n依据：学籍数据、人口预测与资源清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "学位与招生安排：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：预测未扣除重复登记，资源计划高估了新增需求。工作卡在这里，等你拿主意。\n依据：学籍数据、人口预测与资源清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，把双方分歧说清楚",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "学位与招生安排：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：预测未扣除重复登记，资源计划高估了新增需求。工作卡在这里，等你拿主意。\n依据：学籍数据、人口预测与资源清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，把双方分歧说清楚",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省义务教育资源评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：预测未扣除重复登记，资源计划高估了新增需求。工作卡在这里，等你拿主意。\n依据：学籍数据、人口预测与资源清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，把双方分歧说清楚",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国义务教育资源政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：预测未扣除重复登记，资源计划高估了新增需求。工作卡在这里，等你拿主意。\n依据：学籍数据、人口预测与资源清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，把双方分歧说清楚",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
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
    "text": "校正重复和迁移口径，依法调整资源建议并保障在学学生，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  ]
 },
 {
  "id": "edu.F4.0.4",
  "title": "学位与招生安排：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：预测未扣除重复登记，资源计划高估了新增需求。这周还得说明情况，你准备怎么办？\n依据：学籍数据、人口预测与资源清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "学位与招生安排：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：预测未扣除重复登记，资源计划高估了新增需求。这周还得说明情况，你准备怎么办？\n依据：学籍数据、人口预测与资源清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，如实说明还没弄清的地方",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "学位与招生安排：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：预测未扣除重复登记，资源计划高估了新增需求。这周还得说明情况，你准备怎么办？\n依据：学籍数据、人口预测与资源清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，如实说明还没弄清的地方",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省义务教育资源评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：预测未扣除重复登记，资源计划高估了新增需求。这周还得说明情况，你准备怎么办？\n依据：学籍数据、人口预测与资源清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，如实说明还没弄清的地方",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国义务教育资源政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：预测未扣除重复登记，资源计划高估了新增需求。这周还得说明情况，你准备怎么办？\n依据：学籍数据、人口预测与资源清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，如实说明还没弄清的地方",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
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
    "text": "校正重复和迁移口径，依法调整资源建议并保障在学学生，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "edu.F4.0.5",
  "title": "学位与招生安排：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：预测未扣除重复登记，资源计划高估了新增需求。有人建议先算完成、以后再补，你会怎么选？\n依据：学籍数据、人口预测与资源清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "学位与招生安排：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：预测未扣除重复登记，资源计划高估了新增需求。有人建议先算完成、以后再补，你会怎么选？\n依据：学籍数据、人口预测与资源清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，没做完就继续处理",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "学位与招生安排：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：预测未扣除重复登记，资源计划高估了新增需求。有人建议先算完成、以后再补，你会怎么选？\n依据：学籍数据、人口预测与资源清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，没做完就继续处理",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省义务教育资源评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：预测未扣除重复登记，资源计划高估了新增需求。有人建议先算完成、以后再补，你会怎么选？\n依据：学籍数据、人口预测与资源清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，没做完就继续处理",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国义务教育资源政策评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：预测未扣除重复登记，资源计划高估了新增需求。有人建议先算完成、以后再补，你会怎么选？\n依据：学籍数据、人口预测与资源清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "校正重复和迁移口径，依法调整资源建议并保障在学学生，没做完就继续处理",
     "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "学籍数据、人口预测与资源清单",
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
    "text": "校正重复和迁移口径，依法调整资源建议并保障在学学生，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排已经核清的实际需求；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  ]
 },
 {
  "id": "edu.F4.4.0",
  "title": "学生资助核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一期间在两个资助渠道重复计入受助人数。这周就要答复，你准备怎么办？\n依据：资助规则、学籍与期间明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "学生资助核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：同一期间在两个资助渠道重复计入受助人数。这周就要答复，你准备怎么办？\n依据：资助规则、学籍与期间明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "学生资助核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：同一期间在两个资助渠道重复计入受助人数。这周就要答复，你准备怎么办？\n依据：资助规则、学籍与期间明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域学生资助监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：同一期间在两个资助渠道重复计入受助人数。这周就要答复，你准备怎么办？\n依据：资助规则、学籍与期间明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国学生资助政策衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：同一期间在两个资助渠道重复计入受助人数。这周就要答复，你准备怎么办？\n依据：资助规则、学籍与期间明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "资助规则、学籍与期间明细",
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
    "text": "按规则区分可以叠加的待遇和重复统计，保护正当权益",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "edu.F4.4.1",
  "title": "学生资助核验：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：同一期间在两个资助渠道重复计入受助人数。人手只够做一部分，你打算怎么安排？\n依据：资助规则、学籍与期间明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "学生资助核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一期间在两个资助渠道重复计入受助人数。人手只够做一部分，你打算怎么安排？\n依据：资助规则、学籍与期间明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，再安排剩下的工作",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "学生资助核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一期间在两个资助渠道重复计入受助人数。人手只够做一部分，你打算怎么安排？\n依据：资助规则、学籍与期间明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，再安排剩下的工作",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域学生资助监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一期间在两个资助渠道重复计入受助人数。人手只够做一部分，你打算怎么安排？\n依据：资助规则、学籍与期间明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，再安排剩下的工作",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国学生资助政策衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：同一期间在两个资助渠道重复计入受助人数。人手只够做一部分，你打算怎么安排？\n依据：资助规则、学籍与期间明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，再安排剩下的工作",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资助规则、学籍与期间明细",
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
    "text": "按规则区分可以叠加的待遇和重复统计，保护正当权益，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "edu.F4.4.3",
  "title": "学生资助核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：同一期间在两个资助渠道重复计入受助人数。工作卡在这里，等你拿主意。\n依据：资助规则、学籍与期间明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "学生资助核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一期间在两个资助渠道重复计入受助人数。工作卡在这里，等你拿主意。\n依据：资助规则、学籍与期间明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，把双方分歧说清楚",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "学生资助核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一期间在两个资助渠道重复计入受助人数。工作卡在这里，等你拿主意。\n依据：资助规则、学籍与期间明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，把双方分歧说清楚",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域学生资助监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一期间在两个资助渠道重复计入受助人数。工作卡在这里，等你拿主意。\n依据：资助规则、学籍与期间明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，把双方分歧说清楚",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国学生资助政策衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一期间在两个资助渠道重复计入受助人数。工作卡在这里，等你拿主意。\n依据：资助规则、学籍与期间明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，把双方分歧说清楚",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "资助规则、学籍与期间明细",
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
    "text": "按规则区分可以叠加的待遇和重复统计，保护正当权益，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "edu.F4.4.4",
  "title": "学生资助核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：同一期间在两个资助渠道重复计入受助人数。这周还得说明情况，你准备怎么办？\n依据：资助规则、学籍与期间明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "学生资助核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一期间在两个资助渠道重复计入受助人数。这周还得说明情况，你准备怎么办？\n依据：资助规则、学籍与期间明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，如实说明还没弄清的地方",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "学生资助核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一期间在两个资助渠道重复计入受助人数。这周还得说明情况，你准备怎么办？\n依据：资助规则、学籍与期间明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，如实说明还没弄清的地方",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域学生资助监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一期间在两个资助渠道重复计入受助人数。这周还得说明情况，你准备怎么办？\n依据：资助规则、学籍与期间明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，如实说明还没弄清的地方",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国学生资助政策衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：同一期间在两个资助渠道重复计入受助人数。这周还得说明情况，你准备怎么办？\n依据：资助规则、学籍与期间明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，如实说明还没弄清的地方",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "资助规则、学籍与期间明细",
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
    "text": "按规则区分可以叠加的待遇和重复统计，保护正当权益，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "edu.F4.4.5",
  "title": "学生资助核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同一期间在两个资助渠道重复计入受助人数。有人建议先算完成、以后再补，你会怎么选？\n依据：资助规则、学籍与期间明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "学生资助核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：同一期间在两个资助渠道重复计入受助人数。有人建议先算完成、以后再补，你会怎么选？\n依据：资助规则、学籍与期间明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，没做完就继续处理",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "学生资助核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：同一期间在两个资助渠道重复计入受助人数。有人建议先算完成、以后再补，你会怎么选？\n依据：资助规则、学籍与期间明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，没做完就继续处理",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域学生资助监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：同一期间在两个资助渠道重复计入受助人数。有人建议先算完成、以后再补，你会怎么选？\n依据：资助规则、学籍与期间明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，没做完就继续处理",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国学生资助政策衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：同一期间在两个资助渠道重复计入受助人数。有人建议先算完成、以后再补，你会怎么选？\n依据：资助规则、学籍与期间明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，没做完就继续处理",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "资助规则、学籍与期间明细",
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
    "text": "按规则区分可以叠加的待遇和重复统计，保护正当权益，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "edu.F4.5.0",
  "title": "青年志愿服务衔接：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：活动记录只列报名数，实际服务时间与保障条件没有核实。这周就要答复，你准备怎么办？\n依据：服务签到、保障方案与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "青年志愿服务衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：活动记录只列报名数，实际服务时间与保障条件没有核实。这周就要答复，你准备怎么办？\n依据：服务签到、保障方案与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "青年志愿服务衔接：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：活动记录只列报名数，实际服务时间与保障条件没有核实。这周就要答复，你准备怎么办？\n依据：服务签到、保障方案与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省青年服务计划：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：活动记录只列报名数，实际服务时间与保障条件没有核实。这周就要答复，你准备怎么办？\n依据：服务签到、保障方案与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国青年学生服务政策评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：活动记录只列报名数，实际服务时间与保障条件没有核实。这周就要答复，你准备怎么办？\n依据：服务签到、保障方案与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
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
    "text": "核实服务和保障，不以报名数字替代完成情况",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  ]
 },
 {
  "id": "edu.F4.5.1",
  "title": "青年志愿服务衔接：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：活动记录只列报名数，实际服务时间与保障条件没有核实。人手只够做一部分，你打算怎么安排？\n依据：服务签到、保障方案与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "青年志愿服务衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：活动记录只列报名数，实际服务时间与保障条件没有核实。人手只够做一部分，你打算怎么安排？\n依据：服务签到、保障方案与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，再安排剩下的工作",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "青年志愿服务衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：活动记录只列报名数，实际服务时间与保障条件没有核实。人手只够做一部分，你打算怎么安排？\n依据：服务签到、保障方案与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，再安排剩下的工作",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省青年服务计划：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：活动记录只列报名数，实际服务时间与保障条件没有核实。人手只够做一部分，你打算怎么安排？\n依据：服务签到、保障方案与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，再安排剩下的工作",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国青年学生服务政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：活动记录只列报名数，实际服务时间与保障条件没有核实。人手只够做一部分，你打算怎么安排？\n依据：服务签到、保障方案与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，再安排剩下的工作",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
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
    "text": "核实服务和保障，不以报名数字替代完成情况，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "edu.F4.5.2",
  "title": "青年志愿服务衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：活动记录只列报名数，实际服务时间与保障条件没有核实。你准备怎么向对方说明情况？\n依据：服务签到、保障方案与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "青年志愿服务衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：活动记录只列报名数，实际服务时间与保障条件没有核实。你准备怎么向对方说明情况？\n依据：服务签到、保障方案与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，回头问问是否真的解决",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "青年志愿服务衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：活动记录只列报名数，实际服务时间与保障条件没有核实。你准备怎么向对方说明情况？\n依据：服务签到、保障方案与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，回头问问是否真的解决",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省青年服务计划：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：活动记录只列报名数，实际服务时间与保障条件没有核实。你准备怎么向对方说明情况？\n依据：服务签到、保障方案与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，回头问问是否真的解决",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国青年学生服务政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：活动记录只列报名数，实际服务时间与保障条件没有核实。你准备怎么向对方说明情况？\n依据：服务签到、保障方案与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，回头问问是否真的解决",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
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
    "text": "核实服务和保障，不以报名数字替代完成情况，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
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
   "line": "edu",
   "index": 5,
   "kind": 2,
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
  "id": "edu.F4.5.3",
  "title": "青年志愿服务衔接：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：活动记录只列报名数，实际服务时间与保障条件没有核实。工作卡在这里，等你拿主意。\n依据：服务签到、保障方案与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "青年志愿服务衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动记录只列报名数，实际服务时间与保障条件没有核实。工作卡在这里，等你拿主意。\n依据：服务签到、保障方案与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，把双方分歧说清楚",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "青年志愿服务衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动记录只列报名数，实际服务时间与保障条件没有核实。工作卡在这里，等你拿主意。\n依据：服务签到、保障方案与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，把双方分歧说清楚",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省青年服务计划：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动记录只列报名数，实际服务时间与保障条件没有核实。工作卡在这里，等你拿主意。\n依据：服务签到、保障方案与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，把双方分歧说清楚",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国青年学生服务政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动记录只列报名数，实际服务时间与保障条件没有核实。工作卡在这里，等你拿主意。\n依据：服务签到、保障方案与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，把双方分歧说清楚",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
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
    "text": "核实服务和保障，不以报名数字替代完成情况，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  ]
 },
 {
  "id": "edu.F4.5.4",
  "title": "青年志愿服务衔接：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：活动记录只列报名数，实际服务时间与保障条件没有核实。这周还得说明情况，你准备怎么办？\n依据：服务签到、保障方案与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "青年志愿服务衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：活动记录只列报名数，实际服务时间与保障条件没有核实。这周还得说明情况，你准备怎么办？\n依据：服务签到、保障方案与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，如实说明还没弄清的地方",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "青年志愿服务衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：活动记录只列报名数，实际服务时间与保障条件没有核实。这周还得说明情况，你准备怎么办？\n依据：服务签到、保障方案与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，如实说明还没弄清的地方",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省青年服务计划：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：活动记录只列报名数，实际服务时间与保障条件没有核实。这周还得说明情况，你准备怎么办？\n依据：服务签到、保障方案与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，如实说明还没弄清的地方",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国青年学生服务政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：活动记录只列报名数，实际服务时间与保障条件没有核实。这周还得说明情况，你准备怎么办？\n依据：服务签到、保障方案与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，如实说明还没弄清的地方",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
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
    "text": "核实服务和保障，不以报名数字替代完成情况，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "edu.F4.5.5",
  "title": "青年志愿服务衔接：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：活动记录只列报名数，实际服务时间与保障条件没有核实。有人建议先算完成、以后再补，你会怎么选？\n依据：服务签到、保障方案与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "青年志愿服务衔接：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：活动记录只列报名数，实际服务时间与保障条件没有核实。有人建议先算完成、以后再补，你会怎么选？\n依据：服务签到、保障方案与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，没做完就继续处理",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "青年志愿服务衔接：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：活动记录只列报名数，实际服务时间与保障条件没有核实。有人建议先算完成、以后再补，你会怎么选？\n依据：服务签到、保障方案与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，没做完就继续处理",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省青年服务计划：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：活动记录只列报名数，实际服务时间与保障条件没有核实。有人建议先算完成、以后再补，你会怎么选？\n依据：服务签到、保障方案与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，没做完就继续处理",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国青年学生服务政策评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：活动记录只列报名数，实际服务时间与保障条件没有核实。有人建议先算完成、以后再补，你会怎么选？\n依据：服务签到、保障方案与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实服务和保障，不以报名数字替代完成情况，没做完就继续处理",
     "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务签到、保障方案与参与反馈",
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
    "text": "核实服务和保障，不以报名数字替代完成情况，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认保障完整的服务批次；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  ]
 },
 {
  "id": "mca.F4.0.0",
  "title": "困难家庭救助核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：救助清单只取单一收入字段，没有核实必要支出和家庭变化。这周就要答复，你准备怎么办？\n依据：申请材料、收入核对与家庭变化记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "困难家庭救助核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：救助清单只取单一收入字段，没有核实必要支出和家庭变化。这周就要答复，你准备怎么办？\n依据：申请材料、收入核对与家庭变化记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "困难家庭救助核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：救助清单只取单一收入字段，没有核实必要支出和家庭变化。这周就要答复，你准备怎么办？\n依据：申请材料、收入核对与家庭变化记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省社会救助覆盖评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：救助清单只取单一收入字段，没有核实必要支出和家庭变化。这周就要答复，你准备怎么办？\n依据：申请材料、收入核对与家庭变化记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社会救助制度衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：救助清单只取单一收入字段，没有核实必要支出和家庭变化。这周就要答复，你准备怎么办？\n依据：申请材料、收入核对与家庭变化记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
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
    "text": "按救助规则核实实际困难，办理机关依法决定待遇",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "mca.F4.0.1",
  "title": "困难家庭救助核验：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。人手只够做一部分，你打算怎么安排？\n依据：申请材料、收入核对与家庭变化记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "困难家庭救助核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。人手只够做一部分，你打算怎么安排？\n依据：申请材料、收入核对与家庭变化记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，再安排剩下的工作",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "困难家庭救助核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。人手只够做一部分，你打算怎么安排？\n依据：申请材料、收入核对与家庭变化记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，再安排剩下的工作",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省社会救助覆盖评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。人手只够做一部分，你打算怎么安排？\n依据：申请材料、收入核对与家庭变化记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，再安排剩下的工作",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社会救助制度衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。人手只够做一部分，你打算怎么安排？\n依据：申请材料、收入核对与家庭变化记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，再安排剩下的工作",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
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
    "text": "按救助规则核实实际困难，办理机关依法决定待遇，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "mca.F4.0.3",
  "title": "困难家庭救助核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：救助清单只取单一收入字段，没有核实必要支出和家庭变化。工作卡在这里，等你拿主意。\n依据：申请材料、收入核对与家庭变化记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "困难家庭救助核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：救助清单只取单一收入字段，没有核实必要支出和家庭变化。工作卡在这里，等你拿主意。\n依据：申请材料、收入核对与家庭变化记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，把双方分歧说清楚",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "困难家庭救助核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：救助清单只取单一收入字段，没有核实必要支出和家庭变化。工作卡在这里，等你拿主意。\n依据：申请材料、收入核对与家庭变化记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，把双方分歧说清楚",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省社会救助覆盖评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：救助清单只取单一收入字段，没有核实必要支出和家庭变化。工作卡在这里，等你拿主意。\n依据：申请材料、收入核对与家庭变化记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，把双方分歧说清楚",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国社会救助制度衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：救助清单只取单一收入字段，没有核实必要支出和家庭变化。工作卡在这里，等你拿主意。\n依据：申请材料、收入核对与家庭变化记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，把双方分歧说清楚",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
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
    "text": "按救助规则核实实际困难，办理机关依法决定待遇，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "mca.F4.0.4",
  "title": "困难家庭救助核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：救助清单只取单一收入字段，没有核实必要支出和家庭变化。这周还得说明情况，你准备怎么办？\n依据：申请材料、收入核对与家庭变化记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "困难家庭救助核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：救助清单只取单一收入字段，没有核实必要支出和家庭变化。这周还得说明情况，你准备怎么办？\n依据：申请材料、收入核对与家庭变化记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，如实说明还没弄清的地方",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "困难家庭救助核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：救助清单只取单一收入字段，没有核实必要支出和家庭变化。这周还得说明情况，你准备怎么办？\n依据：申请材料、收入核对与家庭变化记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，如实说明还没弄清的地方",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省社会救助覆盖评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：救助清单只取单一收入字段，没有核实必要支出和家庭变化。这周还得说明情况，你准备怎么办？\n依据：申请材料、收入核对与家庭变化记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，如实说明还没弄清的地方",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国社会救助制度衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：救助清单只取单一收入字段，没有核实必要支出和家庭变化。这周还得说明情况，你准备怎么办？\n依据：申请材料、收入核对与家庭变化记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，如实说明还没弄清的地方",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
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
    "text": "按救助规则核实实际困难，办理机关依法决定待遇，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "mca.F4.0.5",
  "title": "困难家庭救助核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。有人建议先算完成、以后再补，你会怎么选？\n依据：申请材料、收入核对与家庭变化记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "困难家庭救助核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。有人建议先算完成、以后再补，你会怎么选？\n依据：申请材料、收入核对与家庭变化记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，没做完就继续处理",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "困难家庭救助核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。有人建议先算完成、以后再补，你会怎么选？\n依据：申请材料、收入核对与家庭变化记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，没做完就继续处理",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省社会救助覆盖评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。有人建议先算完成、以后再补，你会怎么选？\n依据：申请材料、收入核对与家庭变化记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，没做完就继续处理",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国社会救助制度衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。有人建议先算完成、以后再补，你会怎么选？\n依据：申请材料、收入核对与家庭变化记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，没做完就继续处理",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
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
    "text": "按救助规则核实实际困难，办理机关依法决定待遇，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "mca.F4.2.0",
  "title": "儿童福利保障：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：交接记录没有说明连续服务责任，转介期间出现空档。这周就要答复，你准备怎么办？\n依据：监护资料、转介凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "儿童福利保障：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：交接记录没有说明连续服务责任，转介期间出现空档。这周就要答复，你准备怎么办？\n依据：监护资料、转介凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "儿童福利保障：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：交接记录没有说明连续服务责任，转介期间出现空档。这周就要答复，你准备怎么办？\n依据：监护资料、转介凭证与服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省困境儿童服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：交接记录没有说明连续服务责任，转介期间出现空档。这周就要答复，你准备怎么办？\n依据：监护资料、转介凭证与服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国儿童福利政策完善：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：交接记录没有说明连续服务责任，转介期间出现空档。这周就要答复，你准备怎么办？\n依据：监护资料、转介凭证与服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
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
    "text": "核清接收责任和衔接时间，依法维持必要服务",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "mca.F4.2.1",
  "title": "儿童福利保障：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：交接记录没有说明连续服务责任，转介期间出现空档。人手只够做一部分，你打算怎么安排？\n依据：监护资料、转介凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "儿童福利保障：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接记录没有说明连续服务责任，转介期间出现空档。人手只够做一部分，你打算怎么安排？\n依据：监护资料、转介凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，再安排剩下的工作",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "儿童福利保障：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接记录没有说明连续服务责任，转介期间出现空档。人手只够做一部分，你打算怎么安排？\n依据：监护资料、转介凭证与服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，再安排剩下的工作",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省困境儿童服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接记录没有说明连续服务责任，转介期间出现空档。人手只够做一部分，你打算怎么安排？\n依据：监护资料、转介凭证与服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，再安排剩下的工作",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国儿童福利政策完善：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：交接记录没有说明连续服务责任，转介期间出现空档。人手只够做一部分，你打算怎么安排？\n依据：监护资料、转介凭证与服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，再安排剩下的工作",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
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
    "text": "核清接收责任和衔接时间，依法维持必要服务，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "mca.F4.2.2",
  "title": "儿童福利保障：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：交接记录没有说明连续服务责任，转介期间出现空档。你准备怎么向对方说明情况？\n依据：监护资料、转介凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "儿童福利保障：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：交接记录没有说明连续服务责任，转介期间出现空档。你准备怎么向对方说明情况？\n依据：监护资料、转介凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，回头问问是否真的解决",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "儿童福利保障：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：交接记录没有说明连续服务责任，转介期间出现空档。你准备怎么向对方说明情况？\n依据：监护资料、转介凭证与服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，回头问问是否真的解决",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省困境儿童服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：交接记录没有说明连续服务责任，转介期间出现空档。你准备怎么向对方说明情况？\n依据：监护资料、转介凭证与服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，回头问问是否真的解决",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国儿童福利政策完善：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：交接记录没有说明连续服务责任，转介期间出现空档。你准备怎么向对方说明情况？\n依据：监护资料、转介凭证与服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，回头问问是否真的解决",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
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
    "text": "核清接收责任和衔接时间，依法维持必要服务，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "mca.F4.2.3",
  "title": "儿童福利保障：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：交接记录没有说明连续服务责任，转介期间出现空档。工作卡在这里，等你拿主意。\n依据：监护资料、转介凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "儿童福利保障：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接记录没有说明连续服务责任，转介期间出现空档。工作卡在这里，等你拿主意。\n依据：监护资料、转介凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，把双方分歧说清楚",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "儿童福利保障：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接记录没有说明连续服务责任，转介期间出现空档。工作卡在这里，等你拿主意。\n依据：监护资料、转介凭证与服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，把双方分歧说清楚",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省困境儿童服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接记录没有说明连续服务责任，转介期间出现空档。工作卡在这里，等你拿主意。\n依据：监护资料、转介凭证与服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，把双方分歧说清楚",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国儿童福利政策完善：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：交接记录没有说明连续服务责任，转介期间出现空档。工作卡在这里，等你拿主意。\n依据：监护资料、转介凭证与服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，把双方分歧说清楚",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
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
    "text": "核清接收责任和衔接时间，依法维持必要服务，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "mca.F4.2.4",
  "title": "儿童福利保障：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：交接记录没有说明连续服务责任，转介期间出现空档。这周还得说明情况，你准备怎么办？\n依据：监护资料、转介凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "儿童福利保障：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接记录没有说明连续服务责任，转介期间出现空档。这周还得说明情况，你准备怎么办？\n依据：监护资料、转介凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，如实说明还没弄清的地方",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "儿童福利保障：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接记录没有说明连续服务责任，转介期间出现空档。这周还得说明情况，你准备怎么办？\n依据：监护资料、转介凭证与服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，如实说明还没弄清的地方",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省困境儿童服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接记录没有说明连续服务责任，转介期间出现空档。这周还得说明情况，你准备怎么办？\n依据：监护资料、转介凭证与服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，如实说明还没弄清的地方",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国儿童福利政策完善：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：交接记录没有说明连续服务责任，转介期间出现空档。这周还得说明情况，你准备怎么办？\n依据：监护资料、转介凭证与服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，如实说明还没弄清的地方",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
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
    "text": "核清接收责任和衔接时间，依法维持必要服务，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "mca.F4.2.5",
  "title": "儿童福利保障：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：交接记录没有说明连续服务责任，转介期间出现空档。有人建议先算完成、以后再补，你会怎么选？\n依据：监护资料、转介凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "儿童福利保障：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：交接记录没有说明连续服务责任，转介期间出现空档。有人建议先算完成、以后再补，你会怎么选？\n依据：监护资料、转介凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，没做完就继续处理",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "儿童福利保障：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：交接记录没有说明连续服务责任，转介期间出现空档。有人建议先算完成、以后再补，你会怎么选？\n依据：监护资料、转介凭证与服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，没做完就继续处理",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省困境儿童服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：交接记录没有说明连续服务责任，转介期间出现空档。有人建议先算完成、以后再补，你会怎么选？\n依据：监护资料、转介凭证与服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，没做完就继续处理",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国儿童福利政策完善：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：交接记录没有说明连续服务责任，转介期间出现空档。有人建议先算完成、以后再补，你会怎么选？\n依据：监护资料、转介凭证与服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清接收责任和衔接时间，依法维持必要服务，没做完就继续处理",
     "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "监护资料、转介凭证与服务记录",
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
    "text": "核清接收责任和衔接时间，依法维持必要服务，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已经确认的紧迫需求；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "mca.F4.3.0",
  "title": "退役军人优抚服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：转移资料的待遇期间不一致，接收方未明确续接日期。这周就要答复，你准备怎么办？\n依据：身份资料、待遇期间与移交凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "退役军人优抚服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：转移资料的待遇期间不一致，接收方未明确续接日期。这周就要答复，你准备怎么办？\n依据：身份资料、待遇期间与移交凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "退役军人优抚服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：转移资料的待遇期间不一致，接收方未明确续接日期。这周就要答复，你准备怎么办？\n依据：身份资料、待遇期间与移交凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域优抚安置政策衔接：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：转移资料的待遇期间不一致，接收方未明确续接日期。这周就要答复，你准备怎么办？\n依据：身份资料、待遇期间与移交凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国优抚待遇制度评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：转移资料的待遇期间不一致，接收方未明确续接日期。这周就要答复，你准备怎么办？\n依据：身份资料、待遇期间与移交凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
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
    "text": "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "mca.F4.3.1",
  "title": "退役军人优抚服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：转移资料的待遇期间不一致，接收方未明确续接日期。人手只够做一部分，你打算怎么安排？\n依据：身份资料、待遇期间与移交凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "退役军人优抚服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转移资料的待遇期间不一致，接收方未明确续接日期。人手只够做一部分，你打算怎么安排？\n依据：身份资料、待遇期间与移交凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，再安排剩下的工作",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "退役军人优抚服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转移资料的待遇期间不一致，接收方未明确续接日期。人手只够做一部分，你打算怎么安排？\n依据：身份资料、待遇期间与移交凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，再安排剩下的工作",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域优抚安置政策衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转移资料的待遇期间不一致，接收方未明确续接日期。人手只够做一部分，你打算怎么安排？\n依据：身份资料、待遇期间与移交凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，再安排剩下的工作",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国优抚待遇制度评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转移资料的待遇期间不一致，接收方未明确续接日期。人手只够做一部分，你打算怎么安排？\n依据：身份资料、待遇期间与移交凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，再安排剩下的工作",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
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
    "text": "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "mca.F4.3.2",
  "title": "退役军人优抚服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：转移资料的待遇期间不一致，接收方未明确续接日期。你准备怎么向对方说明情况？\n依据：身份资料、待遇期间与移交凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "退役军人优抚服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：转移资料的待遇期间不一致，接收方未明确续接日期。你准备怎么向对方说明情况？\n依据：身份资料、待遇期间与移交凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，回头问问是否真的解决",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "退役军人优抚服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：转移资料的待遇期间不一致，接收方未明确续接日期。你准备怎么向对方说明情况？\n依据：身份资料、待遇期间与移交凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，回头问问是否真的解决",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域优抚安置政策衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：转移资料的待遇期间不一致，接收方未明确续接日期。你准备怎么向对方说明情况？\n依据：身份资料、待遇期间与移交凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，回头问问是否真的解决",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国优抚待遇制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：转移资料的待遇期间不一致，接收方未明确续接日期。你准备怎么向对方说明情况？\n依据：身份资料、待遇期间与移交凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，回头问问是否真的解决",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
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
    "text": "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "mca.F4.3.3",
  "title": "退役军人优抚服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：转移资料的待遇期间不一致，接收方未明确续接日期。工作卡在这里，等你拿主意。\n依据：身份资料、待遇期间与移交凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "退役军人优抚服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转移资料的待遇期间不一致，接收方未明确续接日期。工作卡在这里，等你拿主意。\n依据：身份资料、待遇期间与移交凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，把双方分歧说清楚",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "退役军人优抚服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转移资料的待遇期间不一致，接收方未明确续接日期。工作卡在这里，等你拿主意。\n依据：身份资料、待遇期间与移交凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，把双方分歧说清楚",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域优抚安置政策衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转移资料的待遇期间不一致，接收方未明确续接日期。工作卡在这里，等你拿主意。\n依据：身份资料、待遇期间与移交凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，把双方分歧说清楚",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国优抚待遇制度评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转移资料的待遇期间不一致，接收方未明确续接日期。工作卡在这里，等你拿主意。\n依据：身份资料、待遇期间与移交凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，把双方分歧说清楚",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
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
    "text": "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "mca.F4.3.4",
  "title": "退役军人优抚服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：转移资料的待遇期间不一致，接收方未明确续接日期。这周还得说明情况，你准备怎么办？\n依据：身份资料、待遇期间与移交凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "退役军人优抚服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转移资料的待遇期间不一致，接收方未明确续接日期。这周还得说明情况，你准备怎么办？\n依据：身份资料、待遇期间与移交凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，如实说明还没弄清的地方",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "退役军人优抚服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转移资料的待遇期间不一致，接收方未明确续接日期。这周还得说明情况，你准备怎么办？\n依据：身份资料、待遇期间与移交凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，如实说明还没弄清的地方",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域优抚安置政策衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转移资料的待遇期间不一致，接收方未明确续接日期。这周还得说明情况，你准备怎么办？\n依据：身份资料、待遇期间与移交凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，如实说明还没弄清的地方",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国优抚待遇制度评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转移资料的待遇期间不一致，接收方未明确续接日期。这周还得说明情况，你准备怎么办？\n依据：身份资料、待遇期间与移交凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，如实说明还没弄清的地方",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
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
    "text": "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "mca.F4.3.5",
  "title": "退役军人优抚服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：转移资料的待遇期间不一致，接收方未明确续接日期。有人建议先算完成、以后再补，你会怎么选？\n依据：身份资料、待遇期间与移交凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "退役军人优抚服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：转移资料的待遇期间不一致，接收方未明确续接日期。有人建议先算完成、以后再补，你会怎么选？\n依据：身份资料、待遇期间与移交凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，没做完就继续处理",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "退役军人优抚服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：转移资料的待遇期间不一致，接收方未明确续接日期。有人建议先算完成、以后再补，你会怎么选？\n依据：身份资料、待遇期间与移交凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，没做完就继续处理",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域优抚安置政策衔接：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：转移资料的待遇期间不一致，接收方未明确续接日期。有人建议先算完成、以后再补，你会怎么选？\n依据：身份资料、待遇期间与移交凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，没做完就继续处理",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国优抚待遇制度评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：转移资料的待遇期间不一致，接收方未明确续接日期。有人建议先算完成、以后再补，你会怎么选？\n依据：身份资料、待遇期间与移交凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，没做完就继续处理",
     "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "身份资料、待遇期间与移交凭证",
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
    "text": "对齐待遇期间和接收责任，不以资料流转中断依法享有的待遇，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接期间与资料无争议的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "health.F4.2.0",
  "title": "基本公卫服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：服务人数包含过期随访，连续管理效果未验证。这周就要答复，你准备怎么办？\n依据：随访日期、服务规范与健康记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "基本公卫服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：服务人数包含过期随访，连续管理效果未验证。这周就要答复，你准备怎么办？\n依据：随访日期、服务规范与健康记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "基本公卫服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：服务人数包含过期随访，连续管理效果未验证。这周就要答复，你准备怎么办？\n依据：随访日期、服务规范与健康记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域基本公卫覆盖评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：服务人数包含过期随访，连续管理效果未验证。这周就要答复，你准备怎么办？\n依据：随访日期、服务规范与健康记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国基本公卫服务标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：服务人数包含过期随访，连续管理效果未验证。这周就要答复，你准备怎么办？\n依据：随访日期、服务规范与健康记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "随访日期、服务规范与健康记录",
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
    "text": "分开有效覆盖和历史记录，组织责任机构依法补足服务",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "health.F4.2.1",
  "title": "基本公卫服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：服务人数包含过期随访，连续管理效果未验证。人手只够做一部分，你打算怎么安排？\n依据：随访日期、服务规范与健康记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "基本公卫服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务人数包含过期随访，连续管理效果未验证。人手只够做一部分，你打算怎么安排？\n依据：随访日期、服务规范与健康记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，再安排剩下的工作",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "基本公卫服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务人数包含过期随访，连续管理效果未验证。人手只够做一部分，你打算怎么安排？\n依据：随访日期、服务规范与健康记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，再安排剩下的工作",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域基本公卫覆盖评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务人数包含过期随访，连续管理效果未验证。人手只够做一部分，你打算怎么安排？\n依据：随访日期、服务规范与健康记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，再安排剩下的工作",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国基本公卫服务标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务人数包含过期随访，连续管理效果未验证。人手只够做一部分，你打算怎么安排？\n依据：随访日期、服务规范与健康记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，再安排剩下的工作",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "随访日期、服务规范与健康记录",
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
    "text": "分开有效覆盖和历史记录，组织责任机构依法补足服务，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "health.F4.2.3",
  "title": "基本公卫服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：服务人数包含过期随访，连续管理效果未验证。工作卡在这里，等你拿主意。\n依据：随访日期、服务规范与健康记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "基本公卫服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务人数包含过期随访，连续管理效果未验证。工作卡在这里，等你拿主意。\n依据：随访日期、服务规范与健康记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，把双方分歧说清楚",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "基本公卫服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务人数包含过期随访，连续管理效果未验证。工作卡在这里，等你拿主意。\n依据：随访日期、服务规范与健康记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，把双方分歧说清楚",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域基本公卫覆盖评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务人数包含过期随访，连续管理效果未验证。工作卡在这里，等你拿主意。\n依据：随访日期、服务规范与健康记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，把双方分歧说清楚",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国基本公卫服务标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务人数包含过期随访，连续管理效果未验证。工作卡在这里，等你拿主意。\n依据：随访日期、服务规范与健康记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，把双方分歧说清楚",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "随访日期、服务规范与健康记录",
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
    "text": "分开有效覆盖和历史记录，组织责任机构依法补足服务，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "health.F4.2.4",
  "title": "基本公卫服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：服务人数包含过期随访，连续管理效果未验证。这周还得说明情况，你准备怎么办？\n依据：随访日期、服务规范与健康记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "基本公卫服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务人数包含过期随访，连续管理效果未验证。这周还得说明情况，你准备怎么办？\n依据：随访日期、服务规范与健康记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，如实说明还没弄清的地方",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "基本公卫服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务人数包含过期随访，连续管理效果未验证。这周还得说明情况，你准备怎么办？\n依据：随访日期、服务规范与健康记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，如实说明还没弄清的地方",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域基本公卫覆盖评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务人数包含过期随访，连续管理效果未验证。这周还得说明情况，你准备怎么办？\n依据：随访日期、服务规范与健康记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，如实说明还没弄清的地方",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国基本公卫服务标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务人数包含过期随访，连续管理效果未验证。这周还得说明情况，你准备怎么办？\n依据：随访日期、服务规范与健康记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，如实说明还没弄清的地方",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "随访日期、服务规范与健康记录",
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
    "text": "分开有效覆盖和历史记录，组织责任机构依法补足服务，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "health.F4.2.5",
  "title": "基本公卫服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：服务人数包含过期随访，连续管理效果未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：随访日期、服务规范与健康记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "基本公卫服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：服务人数包含过期随访，连续管理效果未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：随访日期、服务规范与健康记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，没做完就继续处理",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "基本公卫服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：服务人数包含过期随访，连续管理效果未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：随访日期、服务规范与健康记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，没做完就继续处理",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域基本公卫覆盖评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：服务人数包含过期随访，连续管理效果未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：随访日期、服务规范与健康记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，没做完就继续处理",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国基本公卫服务标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：服务人数包含过期随访，连续管理效果未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：随访日期、服务规范与健康记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，没做完就继续处理",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "随访日期、服务规范与健康记录",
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
    "text": "分开有效覆盖和历史记录，组织责任机构依法补足服务，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "health.F4.5.0",
  "title": "老年健康服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。这周就要答复，你准备怎么办？\n依据：服务协议、转诊回执与照护记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "老年健康服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。这周就要答复，你准备怎么办？\n依据：服务协议、转诊回执与照护记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "老年健康服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。这周就要答复，你准备怎么办？\n依据：服务协议、转诊回执与照护记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级医养结合服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。这周就要答复，你准备怎么办？\n依据：服务协议、转诊回执与照护记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国老年健康服务政策评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。这周就要答复，你准备怎么办？\n依据：服务协议、转诊回执与照护记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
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
    "text": "分别核实医疗接收和持续照护，不以转介代替实际服务",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "health.F4.5.1",
  "title": "老年健康服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。人手只够做一部分，你打算怎么安排？\n依据：服务协议、转诊回执与照护记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "老年健康服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。人手只够做一部分，你打算怎么安排？\n依据：服务协议、转诊回执与照护记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，再安排剩下的工作",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "老年健康服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。人手只够做一部分，你打算怎么安排？\n依据：服务协议、转诊回执与照护记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，再安排剩下的工作",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级医养结合服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。人手只够做一部分，你打算怎么安排？\n依据：服务协议、转诊回执与照护记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，再安排剩下的工作",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国老年健康服务政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。人手只够做一部分，你打算怎么安排？\n依据：服务协议、转诊回执与照护记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，再安排剩下的工作",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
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
    "text": "分别核实医疗接收和持续照护，不以转介代替实际服务，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "health.F4.5.2",
  "title": "老年健康服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。你准备怎么向对方说明情况？\n依据：服务协议、转诊回执与照护记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "老年健康服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。你准备怎么向对方说明情况？\n依据：服务协议、转诊回执与照护记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，回头问问是否真的解决",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "老年健康服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。你准备怎么向对方说明情况？\n依据：服务协议、转诊回执与照护记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，回头问问是否真的解决",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级医养结合服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。你准备怎么向对方说明情况？\n依据：服务协议、转诊回执与照护记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，回头问问是否真的解决",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国老年健康服务政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。你准备怎么向对方说明情况？\n依据：服务协议、转诊回执与照护记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，回头问问是否真的解决",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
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
    "text": "分别核实医疗接收和持续照护，不以转介代替实际服务，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "health.F4.5.3",
  "title": "老年健康服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。工作卡在这里，等你拿主意。\n依据：服务协议、转诊回执与照护记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "老年健康服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。工作卡在这里，等你拿主意。\n依据：服务协议、转诊回执与照护记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，把双方分歧说清楚",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "老年健康服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。工作卡在这里，等你拿主意。\n依据：服务协议、转诊回执与照护记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，把双方分歧说清楚",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级医养结合服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。工作卡在这里，等你拿主意。\n依据：服务协议、转诊回执与照护记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，把双方分歧说清楚",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国老年健康服务政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。工作卡在这里，等你拿主意。\n依据：服务协议、转诊回执与照护记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，把双方分歧说清楚",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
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
    "text": "分别核实医疗接收和持续照护，不以转介代替实际服务，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "health.F4.5.4",
  "title": "老年健康服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。这周还得说明情况，你准备怎么办？\n依据：服务协议、转诊回执与照护记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "老年健康服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。这周还得说明情况，你准备怎么办？\n依据：服务协议、转诊回执与照护记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，如实说明还没弄清的地方",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "老年健康服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。这周还得说明情况，你准备怎么办？\n依据：服务协议、转诊回执与照护记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，如实说明还没弄清的地方",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级医养结合服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。这周还得说明情况，你准备怎么办？\n依据：服务协议、转诊回执与照护记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，如实说明还没弄清的地方",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国老年健康服务政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。这周还得说明情况，你准备怎么办？\n依据：服务协议、转诊回执与照护记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，如实说明还没弄清的地方",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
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
    "text": "分别核实医疗接收和持续照护，不以转介代替实际服务，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "health.F4.5.5",
  "title": "老年健康服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。有人建议先算完成、以后再补，你会怎么选？\n依据：服务协议、转诊回执与照护记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "老年健康服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。有人建议先算完成、以后再补，你会怎么选？\n依据：服务协议、转诊回执与照护记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，没做完就继续处理",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "老年健康服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。有人建议先算完成、以后再补，你会怎么选？\n依据：服务协议、转诊回执与照护记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，没做完就继续处理",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级医养结合服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。有人建议先算完成、以后再补，你会怎么选？\n依据：服务协议、转诊回执与照护记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，没做完就继续处理",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国老年健康服务政策评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：转介协议未明确医疗与照护责任，反馈把转介算作服务完成。有人建议先算完成、以后再补，你会怎么选？\n依据：服务协议、转诊回执与照护记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实医疗接收和持续照护，不以转介代替实际服务，没做完就继续处理",
     "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务协议、转诊回执与照护记录",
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
    "text": "分别核实医疗接收和持续照护，不以转介代替实际服务，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接接收条件明确的机构；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "natres.F4.2.0",
  "title": "国土空间规划实施：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：专项边界与已批准规划不一致，说明没有列出冲突。这周就要答复，你准备怎么办？\n依据：批准图件、边界版本与审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国土空间规划实施：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：专项边界与已批准规划不一致，说明没有列出冲突。这周就要答复，你准备怎么办？\n依据：批准图件、边界版本与审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国土空间规划实施：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：专项边界与已批准规划不一致，说明没有列出冲突。这周就要答复，你准备怎么办？\n依据：批准图件、边界版本与审查意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域空间规划衔接：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：专项边界与已批准规划不一致，说明没有列出冲突。这周就要答复，你准备怎么办？\n依据：批准图件、边界版本与审查意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国国土空间规划评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：专项边界与已批准规划不一致，说明没有列出冲突。这周就要答复，你准备怎么办？\n依据：批准图件、边界版本与审查意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "批准图件、边界版本与审查意见",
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
    "text": "核清规划冲突，按相应审批权限提出调整建议",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "natres.F4.2.1",
  "title": "国土空间规划实施：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：专项边界与已批准规划不一致，说明没有列出冲突。人手只够做一部分，你打算怎么安排？\n依据：批准图件、边界版本与审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国土空间规划实施：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：专项边界与已批准规划不一致，说明没有列出冲突。人手只够做一部分，你打算怎么安排？\n依据：批准图件、边界版本与审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，再安排剩下的工作",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国土空间规划实施：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：专项边界与已批准规划不一致，说明没有列出冲突。人手只够做一部分，你打算怎么安排？\n依据：批准图件、边界版本与审查意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，再安排剩下的工作",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域空间规划衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：专项边界与已批准规划不一致，说明没有列出冲突。人手只够做一部分，你打算怎么安排？\n依据：批准图件、边界版本与审查意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，再安排剩下的工作",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国国土空间规划评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：专项边界与已批准规划不一致，说明没有列出冲突。人手只够做一部分，你打算怎么安排？\n依据：批准图件、边界版本与审查意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，再安排剩下的工作",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "批准图件、边界版本与审查意见",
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
    "text": "核清规划冲突，按相应审批权限提出调整建议，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "natres.F4.2.2",
  "title": "国土空间规划实施：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：专项边界与已批准规划不一致，说明没有列出冲突。你准备怎么向对方说明情况？\n依据：批准图件、边界版本与审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "国土空间规划实施：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：专项边界与已批准规划不一致，说明没有列出冲突。你准备怎么向对方说明情况？\n依据：批准图件、边界版本与审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，回头问问是否真的解决",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "国土空间规划实施：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：专项边界与已批准规划不一致，说明没有列出冲突。你准备怎么向对方说明情况？\n依据：批准图件、边界版本与审查意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，回头问问是否真的解决",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域空间规划衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：专项边界与已批准规划不一致，说明没有列出冲突。你准备怎么向对方说明情况？\n依据：批准图件、边界版本与审查意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，回头问问是否真的解决",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国国土空间规划评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：专项边界与已批准规划不一致，说明没有列出冲突。你准备怎么向对方说明情况？\n依据：批准图件、边界版本与审查意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，回头问问是否真的解决",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "批准图件、边界版本与审查意见",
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
    "text": "核清规划冲突，按相应审批权限提出调整建议，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 2,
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
  "id": "natres.F4.2.3",
  "title": "国土空间规划实施：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：专项边界与已批准规划不一致，说明没有列出冲突。工作卡在这里，等你拿主意。\n依据：批准图件、边界版本与审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "国土空间规划实施：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：专项边界与已批准规划不一致，说明没有列出冲突。工作卡在这里，等你拿主意。\n依据：批准图件、边界版本与审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，把双方分歧说清楚",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "国土空间规划实施：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：专项边界与已批准规划不一致，说明没有列出冲突。工作卡在这里，等你拿主意。\n依据：批准图件、边界版本与审查意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，把双方分歧说清楚",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域空间规划衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：专项边界与已批准规划不一致，说明没有列出冲突。工作卡在这里，等你拿主意。\n依据：批准图件、边界版本与审查意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，把双方分歧说清楚",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国国土空间规划评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：专项边界与已批准规划不一致，说明没有列出冲突。工作卡在这里，等你拿主意。\n依据：批准图件、边界版本与审查意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，把双方分歧说清楚",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "批准图件、边界版本与审查意见",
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
    "text": "核清规划冲突，按相应审批权限提出调整建议，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "natres.F4.2.4",
  "title": "国土空间规划实施：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：专项边界与已批准规划不一致，说明没有列出冲突。这周还得说明情况，你准备怎么办？\n依据：批准图件、边界版本与审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "国土空间规划实施：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：专项边界与已批准规划不一致，说明没有列出冲突。这周还得说明情况，你准备怎么办？\n依据：批准图件、边界版本与审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，如实说明还没弄清的地方",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "国土空间规划实施：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：专项边界与已批准规划不一致，说明没有列出冲突。这周还得说明情况，你准备怎么办？\n依据：批准图件、边界版本与审查意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，如实说明还没弄清的地方",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域空间规划衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：专项边界与已批准规划不一致，说明没有列出冲突。这周还得说明情况，你准备怎么办？\n依据：批准图件、边界版本与审查意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，如实说明还没弄清的地方",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国国土空间规划评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：专项边界与已批准规划不一致，说明没有列出冲突。这周还得说明情况，你准备怎么办？\n依据：批准图件、边界版本与审查意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，如实说明还没弄清的地方",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "批准图件、边界版本与审查意见",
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
    "text": "核清规划冲突，按相应审批权限提出调整建议，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "natres.F4.2.5",
  "title": "国土空间规划实施：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：专项边界与已批准规划不一致，说明没有列出冲突。有人建议先算完成、以后再补，你会怎么选？\n依据：批准图件、边界版本与审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "国土空间规划实施：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：专项边界与已批准规划不一致，说明没有列出冲突。有人建议先算完成、以后再补，你会怎么选？\n依据：批准图件、边界版本与审查意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，没做完就继续处理",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "国土空间规划实施：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：专项边界与已批准规划不一致，说明没有列出冲突。有人建议先算完成、以后再补，你会怎么选？\n依据：批准图件、边界版本与审查意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，没做完就继续处理",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域空间规划衔接：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：专项边界与已批准规划不一致，说明没有列出冲突。有人建议先算完成、以后再补，你会怎么选？\n依据：批准图件、边界版本与审查意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，没做完就继续处理",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "批准图件、边界版本与审查意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国国土空间规划评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：专项边界与已批准规划不一致，说明没有列出冲突。有人建议先算完成、以后再补，你会怎么选？\n依据：批准图件、边界版本与审查意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清规划冲突，按相应审批权限提出调整建议，没做完就继续处理",
     "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "批准图件、边界版本与审查意见",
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
    "text": "核清规划冲突，按相应审批权限提出调整建议，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接边界与权限无争议的内容；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "housing.F4.1.0",
  "title": "保障房分配服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：轮候名单更新不同步，已退出者仍占统计名额。这周就要答复，你准备怎么办？\n依据：申请条件、轮候版本与退出记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "保障房分配服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：轮候名单更新不同步，已退出者仍占统计名额。这周就要答复，你准备怎么办？\n依据：申请条件、轮候版本与退出记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "保障房分配服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：轮候名单更新不同步，已退出者仍占统计名额。这周就要答复，你准备怎么办？\n依据：申请条件、轮候版本与退出记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级住房保障覆盖评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：轮候名单更新不同步，已退出者仍占统计名额。这周就要答复，你准备怎么办？\n依据：申请条件、轮候版本与退出记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国住房保障政策衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：轮候名单更新不同步，已退出者仍占统计名额。这周就要答复，你准备怎么办？\n依据：申请条件、轮候版本与退出记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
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
    "text": "按程序核实有效需求，依法处理异议和更新",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "housing.F4.1.1",
  "title": "保障房分配服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：轮候名单更新不同步，已退出者仍占统计名额。人手只够做一部分，你打算怎么安排？\n依据：申请条件、轮候版本与退出记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "保障房分配服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：轮候名单更新不同步，已退出者仍占统计名额。人手只够做一部分，你打算怎么安排？\n依据：申请条件、轮候版本与退出记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，再安排剩下的工作",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "保障房分配服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：轮候名单更新不同步，已退出者仍占统计名额。人手只够做一部分，你打算怎么安排？\n依据：申请条件、轮候版本与退出记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，再安排剩下的工作",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级住房保障覆盖评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：轮候名单更新不同步，已退出者仍占统计名额。人手只够做一部分，你打算怎么安排？\n依据：申请条件、轮候版本与退出记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，再安排剩下的工作",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国住房保障政策衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：轮候名单更新不同步，已退出者仍占统计名额。人手只够做一部分，你打算怎么安排？\n依据：申请条件、轮候版本与退出记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，再安排剩下的工作",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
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
    "text": "按程序核实有效需求，依法处理异议和更新，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "housing.F4.1.2",
  "title": "保障房分配服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：轮候名单更新不同步，已退出者仍占统计名额。你准备怎么向对方说明情况？\n依据：申请条件、轮候版本与退出记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "保障房分配服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：轮候名单更新不同步，已退出者仍占统计名额。你准备怎么向对方说明情况？\n依据：申请条件、轮候版本与退出记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，回头问问是否真的解决",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "保障房分配服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：轮候名单更新不同步，已退出者仍占统计名额。你准备怎么向对方说明情况？\n依据：申请条件、轮候版本与退出记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，回头问问是否真的解决",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级住房保障覆盖评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：轮候名单更新不同步，已退出者仍占统计名额。你准备怎么向对方说明情况？\n依据：申请条件、轮候版本与退出记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，回头问问是否真的解决",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国住房保障政策衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：轮候名单更新不同步，已退出者仍占统计名额。你准备怎么向对方说明情况？\n依据：申请条件、轮候版本与退出记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，回头问问是否真的解决",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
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
    "text": "按程序核实有效需求，依法处理异议和更新，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "housing.F4.1.3",
  "title": "保障房分配服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：轮候名单更新不同步，已退出者仍占统计名额。工作卡在这里，等你拿主意。\n依据：申请条件、轮候版本与退出记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "保障房分配服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：轮候名单更新不同步，已退出者仍占统计名额。工作卡在这里，等你拿主意。\n依据：申请条件、轮候版本与退出记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，把双方分歧说清楚",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "保障房分配服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：轮候名单更新不同步，已退出者仍占统计名额。工作卡在这里，等你拿主意。\n依据：申请条件、轮候版本与退出记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，把双方分歧说清楚",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级住房保障覆盖评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：轮候名单更新不同步，已退出者仍占统计名额。工作卡在这里，等你拿主意。\n依据：申请条件、轮候版本与退出记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，把双方分歧说清楚",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国住房保障政策衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：轮候名单更新不同步，已退出者仍占统计名额。工作卡在这里，等你拿主意。\n依据：申请条件、轮候版本与退出记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，把双方分歧说清楚",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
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
    "text": "按程序核实有效需求，依法处理异议和更新，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "housing.F4.1.4",
  "title": "保障房分配服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：轮候名单更新不同步，已退出者仍占统计名额。这周还得说明情况，你准备怎么办？\n依据：申请条件、轮候版本与退出记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "保障房分配服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：轮候名单更新不同步，已退出者仍占统计名额。这周还得说明情况，你准备怎么办？\n依据：申请条件、轮候版本与退出记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，如实说明还没弄清的地方",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "保障房分配服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：轮候名单更新不同步，已退出者仍占统计名额。这周还得说明情况，你准备怎么办？\n依据：申请条件、轮候版本与退出记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，如实说明还没弄清的地方",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级住房保障覆盖评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：轮候名单更新不同步，已退出者仍占统计名额。这周还得说明情况，你准备怎么办？\n依据：申请条件、轮候版本与退出记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，如实说明还没弄清的地方",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国住房保障政策衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：轮候名单更新不同步，已退出者仍占统计名额。这周还得说明情况，你准备怎么办？\n依据：申请条件、轮候版本与退出记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，如实说明还没弄清的地方",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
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
    "text": "按程序核实有效需求，依法处理异议和更新，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "housing.F4.1.5",
  "title": "保障房分配服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：轮候名单更新不同步，已退出者仍占统计名额。有人建议先算完成、以后再补，你会怎么选？\n依据：申请条件、轮候版本与退出记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "保障房分配服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：轮候名单更新不同步，已退出者仍占统计名额。有人建议先算完成、以后再补，你会怎么选？\n依据：申请条件、轮候版本与退出记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，没做完就继续处理",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "保障房分配服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：轮候名单更新不同步，已退出者仍占统计名额。有人建议先算完成、以后再补，你会怎么选？\n依据：申请条件、轮候版本与退出记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，没做完就继续处理",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级住房保障覆盖评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：轮候名单更新不同步，已退出者仍占统计名额。有人建议先算完成、以后再补，你会怎么选？\n依据：申请条件、轮候版本与退出记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，没做完就继续处理",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国住房保障政策衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：轮候名单更新不同步，已退出者仍占统计名额。有人建议先算完成、以后再补，你会怎么选？\n依据：申请条件、轮候版本与退出记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按程序核实有效需求，依法处理异议和更新，没做完就继续处理",
     "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申请条件、轮候版本与退出记录",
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
    "text": "按程序核实有效需求，依法处理异议和更新，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清条件与记录完整的轮候数据；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "housing.F4.4.0",
  "title": "城市更新衔接：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：方案只测算建设成本，长期维护和服务中断未纳入。这周就要答复，你准备怎么办？\n依据：规划条件、成本测算与运营责任。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "城市更新衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：方案只测算建设成本，长期维护和服务中断未纳入。这周就要答复，你准备怎么办？\n依据：规划条件、成本测算与运营责任。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "城市更新衔接：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：方案只测算建设成本，长期维护和服务中断未纳入。这周就要答复，你准备怎么办？\n依据：规划条件、成本测算与运营责任。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域城市更新政策评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：方案只测算建设成本，长期维护和服务中断未纳入。这周就要答复，你准备怎么办？\n依据：规划条件、成本测算与运营责任。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国城市更新实施规则：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：方案只测算建设成本，长期维护和服务中断未纳入。这周就要答复，你准备怎么办？\n依据：规划条件、成本测算与运营责任。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "规划条件、成本测算与运营责任",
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
    "text": "分开建设和运营责任，依法核定可持续实施条件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "housing.F4.4.1",
  "title": "城市更新衔接：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：方案只测算建设成本，长期维护和服务中断未纳入。人手只够做一部分，你打算怎么安排？\n依据：规划条件、成本测算与运营责任。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "城市更新衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：方案只测算建设成本，长期维护和服务中断未纳入。人手只够做一部分，你打算怎么安排？\n依据：规划条件、成本测算与运营责任。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，再安排剩下的工作",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "城市更新衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：方案只测算建设成本，长期维护和服务中断未纳入。人手只够做一部分，你打算怎么安排？\n依据：规划条件、成本测算与运营责任。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，再安排剩下的工作",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域城市更新政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：方案只测算建设成本，长期维护和服务中断未纳入。人手只够做一部分，你打算怎么安排？\n依据：规划条件、成本测算与运营责任。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，再安排剩下的工作",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国城市更新实施规则：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：方案只测算建设成本，长期维护和服务中断未纳入。人手只够做一部分，你打算怎么安排？\n依据：规划条件、成本测算与运营责任。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，再安排剩下的工作",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "规划条件、成本测算与运营责任",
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
    "text": "分开建设和运营责任，依法核定可持续实施条件，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "housing.F4.4.2",
  "title": "城市更新衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：方案只测算建设成本，长期维护和服务中断未纳入。你准备怎么向对方说明情况？\n依据：规划条件、成本测算与运营责任。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "城市更新衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：方案只测算建设成本，长期维护和服务中断未纳入。你准备怎么向对方说明情况？\n依据：规划条件、成本测算与运营责任。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，回头问问是否真的解决",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "城市更新衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：方案只测算建设成本，长期维护和服务中断未纳入。你准备怎么向对方说明情况？\n依据：规划条件、成本测算与运营责任。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，回头问问是否真的解决",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域城市更新政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：方案只测算建设成本，长期维护和服务中断未纳入。你准备怎么向对方说明情况？\n依据：规划条件、成本测算与运营责任。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，回头问问是否真的解决",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国城市更新实施规则：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：方案只测算建设成本，长期维护和服务中断未纳入。你准备怎么向对方说明情况？\n依据：规划条件、成本测算与运营责任。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，回头问问是否真的解决",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "规划条件、成本测算与运营责任",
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
    "text": "分开建设和运营责任，依法核定可持续实施条件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "housing.F4.4.3",
  "title": "城市更新衔接：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：方案只测算建设成本，长期维护和服务中断未纳入。工作卡在这里，等你拿主意。\n依据：规划条件、成本测算与运营责任。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "城市更新衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：方案只测算建设成本，长期维护和服务中断未纳入。工作卡在这里，等你拿主意。\n依据：规划条件、成本测算与运营责任。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，把双方分歧说清楚",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "城市更新衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：方案只测算建设成本，长期维护和服务中断未纳入。工作卡在这里，等你拿主意。\n依据：规划条件、成本测算与运营责任。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，把双方分歧说清楚",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域城市更新政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：方案只测算建设成本，长期维护和服务中断未纳入。工作卡在这里，等你拿主意。\n依据：规划条件、成本测算与运营责任。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，把双方分歧说清楚",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国城市更新实施规则：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：方案只测算建设成本，长期维护和服务中断未纳入。工作卡在这里，等你拿主意。\n依据：规划条件、成本测算与运营责任。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，把双方分歧说清楚",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "规划条件、成本测算与运营责任",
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
    "text": "分开建设和运营责任，依法核定可持续实施条件，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "housing.F4.4.4",
  "title": "城市更新衔接：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：方案只测算建设成本，长期维护和服务中断未纳入。这周还得说明情况，你准备怎么办？\n依据：规划条件、成本测算与运营责任。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "城市更新衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：方案只测算建设成本，长期维护和服务中断未纳入。这周还得说明情况，你准备怎么办？\n依据：规划条件、成本测算与运营责任。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，如实说明还没弄清的地方",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "城市更新衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：方案只测算建设成本，长期维护和服务中断未纳入。这周还得说明情况，你准备怎么办？\n依据：规划条件、成本测算与运营责任。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，如实说明还没弄清的地方",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域城市更新政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：方案只测算建设成本，长期维护和服务中断未纳入。这周还得说明情况，你准备怎么办？\n依据：规划条件、成本测算与运营责任。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，如实说明还没弄清的地方",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国城市更新实施规则：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：方案只测算建设成本，长期维护和服务中断未纳入。这周还得说明情况，你准备怎么办？\n依据：规划条件、成本测算与运营责任。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，如实说明还没弄清的地方",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "规划条件、成本测算与运营责任",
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
    "text": "分开建设和运营责任，依法核定可持续实施条件，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "housing.F4.4.5",
  "title": "城市更新衔接：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：方案只测算建设成本，长期维护和服务中断未纳入。有人建议先算完成、以后再补，你会怎么选？\n依据：规划条件、成本测算与运营责任。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "城市更新衔接：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：方案只测算建设成本，长期维护和服务中断未纳入。有人建议先算完成、以后再补，你会怎么选？\n依据：规划条件、成本测算与运营责任。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，没做完就继续处理",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "城市更新衔接：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：方案只测算建设成本，长期维护和服务中断未纳入。有人建议先算完成、以后再补，你会怎么选？\n依据：规划条件、成本测算与运营责任。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，没做完就继续处理",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域城市更新政策评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：方案只测算建设成本，长期维护和服务中断未纳入。有人建议先算完成、以后再补，你会怎么选？\n依据：规划条件、成本测算与运营责任。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，没做完就继续处理",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "规划条件、成本测算与运营责任",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国城市更新实施规则：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：方案只测算建设成本，长期维护和服务中断未纳入。有人建议先算完成、以后再补，你会怎么选？\n依据：规划条件、成本测算与运营责任。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开建设和运营责任，依法核定可持续实施条件，没做完就继续处理",
     "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "规划条件、成本测算与运营责任",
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
    "text": "分开建设和运营责任，依法核定可持续实施条件，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先论证运营责任已经落实的内容；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "tax.F4.1.0",
  "title": "发票业务服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：服务反馈只看开具成功率，纠错和风险核验未单列。这周就要答复，你准备怎么办？\n依据：业务日志、纠错申请与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "发票业务服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：服务反馈只看开具成功率，纠错和风险核验未单列。这周就要答复，你准备怎么办？\n依据：业务日志、纠错申请与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "发票业务服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：服务反馈只看开具成功率，纠错和风险核验未单列。这周就要答复，你准备怎么办？\n依据：业务日志、纠错申请与核验依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省发票服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：服务反馈只看开具成功率，纠错和风险核验未单列。这周就要答复，你准备怎么办？\n依据：业务日志、纠错申请与核验依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国发票服务标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：服务反馈只看开具成功率，纠错和风险核验未单列。这周就要答复，你准备怎么办？\n依据：业务日志、纠错申请与核验依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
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
    "text": "区分技术成功和合规办理，保留依法纠错渠道",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "tax.F4.1.1",
  "title": "发票业务服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：服务反馈只看开具成功率，纠错和风险核验未单列。人手只够做一部分，你打算怎么安排？\n依据：业务日志、纠错申请与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "发票业务服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务反馈只看开具成功率，纠错和风险核验未单列。人手只够做一部分，你打算怎么安排？\n依据：业务日志、纠错申请与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，再安排剩下的工作",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "发票业务服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务反馈只看开具成功率，纠错和风险核验未单列。人手只够做一部分，你打算怎么安排？\n依据：业务日志、纠错申请与核验依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，再安排剩下的工作",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省发票服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务反馈只看开具成功率，纠错和风险核验未单列。人手只够做一部分，你打算怎么安排？\n依据：业务日志、纠错申请与核验依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，再安排剩下的工作",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国发票服务标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务反馈只看开具成功率，纠错和风险核验未单列。人手只够做一部分，你打算怎么安排？\n依据：业务日志、纠错申请与核验依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，再安排剩下的工作",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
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
    "text": "区分技术成功和合规办理，保留依法纠错渠道，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "tax.F4.1.3",
  "title": "发票业务服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：服务反馈只看开具成功率，纠错和风险核验未单列。工作卡在这里，等你拿主意。\n依据：业务日志、纠错申请与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "发票业务服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务反馈只看开具成功率，纠错和风险核验未单列。工作卡在这里，等你拿主意。\n依据：业务日志、纠错申请与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，把双方分歧说清楚",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "发票业务服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务反馈只看开具成功率，纠错和风险核验未单列。工作卡在这里，等你拿主意。\n依据：业务日志、纠错申请与核验依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，把双方分歧说清楚",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省发票服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务反馈只看开具成功率，纠错和风险核验未单列。工作卡在这里，等你拿主意。\n依据：业务日志、纠错申请与核验依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，把双方分歧说清楚",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国发票服务标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务反馈只看开具成功率，纠错和风险核验未单列。工作卡在这里，等你拿主意。\n依据：业务日志、纠错申请与核验依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，把双方分歧说清楚",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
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
    "text": "区分技术成功和合规办理，保留依法纠错渠道，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "tax.F4.1.4",
  "title": "发票业务服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：服务反馈只看开具成功率，纠错和风险核验未单列。这周还得说明情况，你准备怎么办？\n依据：业务日志、纠错申请与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "发票业务服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务反馈只看开具成功率，纠错和风险核验未单列。这周还得说明情况，你准备怎么办？\n依据：业务日志、纠错申请与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，如实说明还没弄清的地方",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "发票业务服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务反馈只看开具成功率，纠错和风险核验未单列。这周还得说明情况，你准备怎么办？\n依据：业务日志、纠错申请与核验依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，如实说明还没弄清的地方",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省发票服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务反馈只看开具成功率，纠错和风险核验未单列。这周还得说明情况，你准备怎么办？\n依据：业务日志、纠错申请与核验依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，如实说明还没弄清的地方",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国发票服务标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务反馈只看开具成功率，纠错和风险核验未单列。这周还得说明情况，你准备怎么办？\n依据：业务日志、纠错申请与核验依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，如实说明还没弄清的地方",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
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
    "text": "区分技术成功和合规办理，保留依法纠错渠道，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "tax.F4.1.5",
  "title": "发票业务服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：服务反馈只看开具成功率，纠错和风险核验未单列。有人建议先算完成、以后再补，你会怎么选？\n依据：业务日志、纠错申请与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "发票业务服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：服务反馈只看开具成功率，纠错和风险核验未单列。有人建议先算完成、以后再补，你会怎么选？\n依据：业务日志、纠错申请与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，没做完就继续处理",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "发票业务服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：服务反馈只看开具成功率，纠错和风险核验未单列。有人建议先算完成、以后再补，你会怎么选？\n依据：业务日志、纠错申请与核验依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，没做完就继续处理",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省发票服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：服务反馈只看开具成功率，纠错和风险核验未单列。有人建议先算完成、以后再补，你会怎么选？\n依据：业务日志、纠错申请与核验依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，没做完就继续处理",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国发票服务标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：服务反馈只看开具成功率，纠错和风险核验未单列。有人建议先算完成、以后再补，你会怎么选？\n依据：业务日志、纠错申请与核验依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，没做完就继续处理",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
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
    "text": "区分技术成功和合规办理，保留依法纠错渠道，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "tax.F4.5.0",
  "title": "纳税服务反馈：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：反馈把告知政策等同于问题解决，实际办理尚未完成。这周就要答复，你准备怎么办？\n依据：咨询记录、办理编号与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "纳税服务反馈：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：反馈把告知政策等同于问题解决，实际办理尚未完成。这周就要答复，你准备怎么办？\n依据：咨询记录、办理编号与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "纳税服务反馈：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：反馈把告知政策等同于问题解决，实际办理尚未完成。这周就要答复，你准备怎么办？\n依据：咨询记录、办理编号与结果回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省纳税服务质量评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：反馈把告知政策等同于问题解决，实际办理尚未完成。这周就要答复，你准备怎么办？\n依据：咨询记录、办理编号与结果回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国纳税服务制度评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：反馈把告知政策等同于问题解决，实际办理尚未完成。这周就要答复，你准备怎么办？\n依据：咨询记录、办理编号与结果回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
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
    "text": "核实告知和办理各自结果，解决共性服务障碍",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "tax.F4.5.1",
  "title": "纳税服务反馈：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：反馈把告知政策等同于问题解决，实际办理尚未完成。人手只够做一部分，你打算怎么安排？\n依据：咨询记录、办理编号与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "纳税服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈把告知政策等同于问题解决，实际办理尚未完成。人手只够做一部分，你打算怎么安排？\n依据：咨询记录、办理编号与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，再安排剩下的工作",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "纳税服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈把告知政策等同于问题解决，实际办理尚未完成。人手只够做一部分，你打算怎么安排？\n依据：咨询记录、办理编号与结果回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，再安排剩下的工作",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省纳税服务质量评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈把告知政策等同于问题解决，实际办理尚未完成。人手只够做一部分，你打算怎么安排？\n依据：咨询记录、办理编号与结果回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，再安排剩下的工作",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国纳税服务制度评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈把告知政策等同于问题解决，实际办理尚未完成。人手只够做一部分，你打算怎么安排？\n依据：咨询记录、办理编号与结果回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，再安排剩下的工作",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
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
    "text": "核实告知和办理各自结果，解决共性服务障碍，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "tax.F4.5.2",
  "title": "纳税服务反馈：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈把告知政策等同于问题解决，实际办理尚未完成。你准备怎么向对方说明情况？\n依据：咨询记录、办理编号与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "纳税服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈把告知政策等同于问题解决，实际办理尚未完成。你准备怎么向对方说明情况？\n依据：咨询记录、办理编号与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，回头问问是否真的解决",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "纳税服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈把告知政策等同于问题解决，实际办理尚未完成。你准备怎么向对方说明情况？\n依据：咨询记录、办理编号与结果回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，回头问问是否真的解决",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省纳税服务质量评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：反馈把告知政策等同于问题解决，实际办理尚未完成。你准备怎么向对方说明情况？\n依据：咨询记录、办理编号与结果回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，回头问问是否真的解决",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国纳税服务制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：反馈把告知政策等同于问题解决，实际办理尚未完成。你准备怎么向对方说明情况？\n依据：咨询记录、办理编号与结果回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，回头问问是否真的解决",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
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
    "text": "核实告知和办理各自结果，解决共性服务障碍，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "tax.F4.5.3",
  "title": "纳税服务反馈：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：反馈把告知政策等同于问题解决，实际办理尚未完成。工作卡在这里，等你拿主意。\n依据：咨询记录、办理编号与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "纳税服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈把告知政策等同于问题解决，实际办理尚未完成。工作卡在这里，等你拿主意。\n依据：咨询记录、办理编号与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，把双方分歧说清楚",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "纳税服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈把告知政策等同于问题解决，实际办理尚未完成。工作卡在这里，等你拿主意。\n依据：咨询记录、办理编号与结果回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，把双方分歧说清楚",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省纳税服务质量评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈把告知政策等同于问题解决，实际办理尚未完成。工作卡在这里，等你拿主意。\n依据：咨询记录、办理编号与结果回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，把双方分歧说清楚",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国纳税服务制度评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈把告知政策等同于问题解决，实际办理尚未完成。工作卡在这里，等你拿主意。\n依据：咨询记录、办理编号与结果回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，把双方分歧说清楚",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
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
    "text": "核实告知和办理各自结果，解决共性服务障碍，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "tax.F4.5.4",
  "title": "纳税服务反馈：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：反馈把告知政策等同于问题解决，实际办理尚未完成。这周还得说明情况，你准备怎么办？\n依据：咨询记录、办理编号与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "纳税服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈把告知政策等同于问题解决，实际办理尚未完成。这周还得说明情况，你准备怎么办？\n依据：咨询记录、办理编号与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，如实说明还没弄清的地方",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "纳税服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈把告知政策等同于问题解决，实际办理尚未完成。这周还得说明情况，你准备怎么办？\n依据：咨询记录、办理编号与结果回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，如实说明还没弄清的地方",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省纳税服务质量评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈把告知政策等同于问题解决，实际办理尚未完成。这周还得说明情况，你准备怎么办？\n依据：咨询记录、办理编号与结果回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，如实说明还没弄清的地方",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国纳税服务制度评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈把告知政策等同于问题解决，实际办理尚未完成。这周还得说明情况，你准备怎么办？\n依据：咨询记录、办理编号与结果回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，如实说明还没弄清的地方",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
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
    "text": "核实告知和办理各自结果，解决共性服务障碍，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "tax.F4.5.5",
  "title": "纳税服务反馈：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：反馈把告知政策等同于问题解决，实际办理尚未完成。有人建议先算完成、以后再补，你会怎么选？\n依据：咨询记录、办理编号与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "纳税服务反馈：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：反馈把告知政策等同于问题解决，实际办理尚未完成。有人建议先算完成、以后再补，你会怎么选？\n依据：咨询记录、办理编号与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，没做完就继续处理",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "纳税服务反馈：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：反馈把告知政策等同于问题解决，实际办理尚未完成。有人建议先算完成、以后再补，你会怎么选？\n依据：咨询记录、办理编号与结果回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，没做完就继续处理",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省纳税服务质量评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：反馈把告知政策等同于问题解决，实际办理尚未完成。有人建议先算完成、以后再补，你会怎么选？\n依据：咨询记录、办理编号与结果回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，没做完就继续处理",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国纳税服务制度评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：反馈把告知政策等同于问题解决，实际办理尚未完成。有人建议先算完成、以后再补，你会怎么选？\n依据：咨询记录、办理编号与结果回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实告知和办理各自结果，解决共性服务障碍，没做完就继续处理",
     "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "咨询记录、办理编号与结果回执",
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
    "text": "核实告知和办理各自结果，解决共性服务障碍，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访已经形成办理结果的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "fsr.F4.1.0",
  "title": "国企投资监督：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：投资测算未揭示有效担保和到期负债。这周就要答复，你准备怎么办？\n依据：投资方案、担保合同与现金流。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国企投资监督：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：投资测算未揭示有效担保和到期负债。这周就要答复，你准备怎么办？\n依据：投资方案、担保合同与现金流。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企投资监督：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：投资测算未揭示有效担保和到期负债。这周就要答复，你准备怎么办？\n依据：投资方案、担保合同与现金流。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省属企业投资风险评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：投资测算未揭示有效担保和到期负债。这周就要答复，你准备怎么办？\n依据：投资方案、担保合同与现金流。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央企业投资风险监督：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：投资测算未揭示有效担保和到期负债。这周就要答复，你准备怎么办？\n依据：投资方案、担保合同与现金流。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "投资方案、担保合同与现金流",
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
    "text": "区分经营收益与承担义务，按出资人程序复核风险",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "fsr.F4.1.1",
  "title": "国企投资监督：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：投资测算未揭示有效担保和到期负债。人手只够做一部分，你打算怎么安排？\n依据：投资方案、担保合同与现金流。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国企投资监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投资测算未揭示有效担保和到期负债。人手只够做一部分，你打算怎么安排？\n依据：投资方案、担保合同与现金流。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，再安排剩下的工作",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企投资监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投资测算未揭示有效担保和到期负债。人手只够做一部分，你打算怎么安排？\n依据：投资方案、担保合同与现金流。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，再安排剩下的工作",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省属企业投资风险评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投资测算未揭示有效担保和到期负债。人手只够做一部分，你打算怎么安排？\n依据：投资方案、担保合同与现金流。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，再安排剩下的工作",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央企业投资风险监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投资测算未揭示有效担保和到期负债。人手只够做一部分，你打算怎么安排？\n依据：投资方案、担保合同与现金流。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，再安排剩下的工作",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "投资方案、担保合同与现金流",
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
    "text": "区分经营收益与承担义务，按出资人程序复核风险，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "fsr.F4.1.2",
  "title": "国企投资监督：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投资测算未揭示有效担保和到期负债。你准备怎么向对方说明情况？\n依据：投资方案、担保合同与现金流。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "国企投资监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投资测算未揭示有效担保和到期负债。你准备怎么向对方说明情况？\n依据：投资方案、担保合同与现金流。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，回头问问是否真的解决",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "国企投资监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投资测算未揭示有效担保和到期负债。你准备怎么向对方说明情况？\n依据：投资方案、担保合同与现金流。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，回头问问是否真的解决",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省属企业投资风险评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：投资测算未揭示有效担保和到期负债。你准备怎么向对方说明情况？\n依据：投资方案、担保合同与现金流。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，回头问问是否真的解决",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央企业投资风险监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：投资测算未揭示有效担保和到期负债。你准备怎么向对方说明情况？\n依据：投资方案、担保合同与现金流。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，回头问问是否真的解决",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "投资方案、担保合同与现金流",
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
    "text": "区分经营收益与承担义务，按出资人程序复核风险，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "fsr.F4.1.3",
  "title": "国企投资监督：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：投资测算未揭示有效担保和到期负债。工作卡在这里，等你拿主意。\n依据：投资方案、担保合同与现金流。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "国企投资监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投资测算未揭示有效担保和到期负债。工作卡在这里，等你拿主意。\n依据：投资方案、担保合同与现金流。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，把双方分歧说清楚",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "国企投资监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投资测算未揭示有效担保和到期负债。工作卡在这里，等你拿主意。\n依据：投资方案、担保合同与现金流。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，把双方分歧说清楚",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省属企业投资风险评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投资测算未揭示有效担保和到期负债。工作卡在这里，等你拿主意。\n依据：投资方案、担保合同与现金流。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，把双方分歧说清楚",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央企业投资风险监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投资测算未揭示有效担保和到期负债。工作卡在这里，等你拿主意。\n依据：投资方案、担保合同与现金流。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，把双方分歧说清楚",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "投资方案、担保合同与现金流",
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
    "text": "区分经营收益与承担义务，按出资人程序复核风险，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "fsr.F4.1.4",
  "title": "国企投资监督：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：投资测算未揭示有效担保和到期负债。这周还得说明情况，你准备怎么办？\n依据：投资方案、担保合同与现金流。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "国企投资监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投资测算未揭示有效担保和到期负债。这周还得说明情况，你准备怎么办？\n依据：投资方案、担保合同与现金流。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，如实说明还没弄清的地方",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "国企投资监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投资测算未揭示有效担保和到期负债。这周还得说明情况，你准备怎么办？\n依据：投资方案、担保合同与现金流。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，如实说明还没弄清的地方",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省属企业投资风险评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投资测算未揭示有效担保和到期负债。这周还得说明情况，你准备怎么办？\n依据：投资方案、担保合同与现金流。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，如实说明还没弄清的地方",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央企业投资风险监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投资测算未揭示有效担保和到期负债。这周还得说明情况，你准备怎么办？\n依据：投资方案、担保合同与现金流。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，如实说明还没弄清的地方",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "投资方案、担保合同与现金流",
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
    "text": "区分经营收益与承担义务，按出资人程序复核风险，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "fsr.F4.1.5",
  "title": "国企投资监督：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：投资测算未揭示有效担保和到期负债。有人建议先算完成、以后再补，你会怎么选？\n依据：投资方案、担保合同与现金流。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "国企投资监督：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：投资测算未揭示有效担保和到期负债。有人建议先算完成、以后再补，你会怎么选？\n依据：投资方案、担保合同与现金流。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，没做完就继续处理",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "国企投资监督：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：投资测算未揭示有效担保和到期负债。有人建议先算完成、以后再补，你会怎么选？\n依据：投资方案、担保合同与现金流。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，没做完就继续处理",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省属企业投资风险评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：投资测算未揭示有效担保和到期负债。有人建议先算完成、以后再补，你会怎么选？\n依据：投资方案、担保合同与现金流。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，没做完就继续处理",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "投资方案、担保合同与现金流",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央企业投资风险监督：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：投资测算未揭示有效担保和到期负债。有人建议先算完成、以后再补，你会怎么选？\n依据：投资方案、担保合同与现金流。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分经营收益与承担义务，按出资人程序复核风险，没做完就继续处理",
     "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "投资方案、担保合同与现金流",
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
    "text": "区分经营收益与承担义务，按出资人程序复核风险，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验大额且能函证的义务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "power.F4.2.0",
  "title": "备用电源服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：备用方案没有测试持续供电时间。这周就要答复，你准备怎么办？\n依据：负荷清单、试机记录与燃料保障。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "备用电源服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：备用方案没有测试持续供电时间。这周就要答复，你准备怎么办？\n依据：负荷清单、试机记录与燃料保障。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "备用电源服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：备用方案没有测试持续供电时间。这周就要答复，你准备怎么办？\n依据：负荷清单、试机记录与燃料保障。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市重要负荷保障：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：备用方案没有测试持续供电时间。这周就要答复，你准备怎么办？\n依据：负荷清单、试机记录与燃料保障。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省重要负荷支援机制：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：备用方案没有测试持续供电时间。这周就要答复，你准备怎么办？\n依据：负荷清单、试机记录与燃料保障。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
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
    "text": "核实持续能力和切换条件，明确责任与替代资源",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "power.F4.2.1",
  "title": "备用电源服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：备用方案没有测试持续供电时间。人手只够做一部分，你打算怎么安排？\n依据：负荷清单、试机记录与燃料保障。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "备用电源服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：备用方案没有测试持续供电时间。人手只够做一部分，你打算怎么安排？\n依据：负荷清单、试机记录与燃料保障。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，再安排剩下的工作",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "备用电源服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：备用方案没有测试持续供电时间。人手只够做一部分，你打算怎么安排？\n依据：负荷清单、试机记录与燃料保障。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，再安排剩下的工作",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市重要负荷保障：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：备用方案没有测试持续供电时间。人手只够做一部分，你打算怎么安排？\n依据：负荷清单、试机记录与燃料保障。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，再安排剩下的工作",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省重要负荷支援机制：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：备用方案没有测试持续供电时间。人手只够做一部分，你打算怎么安排？\n依据：负荷清单、试机记录与燃料保障。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，再安排剩下的工作",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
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
    "text": "核实持续能力和切换条件，明确责任与替代资源，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "power.F4.2.3",
  "title": "备用电源服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：备用方案没有测试持续供电时间。工作卡在这里，等你拿主意。\n依据：负荷清单、试机记录与燃料保障。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "备用电源服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：备用方案没有测试持续供电时间。工作卡在这里，等你拿主意。\n依据：负荷清单、试机记录与燃料保障。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，把双方分歧说清楚",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "备用电源服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：备用方案没有测试持续供电时间。工作卡在这里，等你拿主意。\n依据：负荷清单、试机记录与燃料保障。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，把双方分歧说清楚",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "跨市重要负荷保障：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：备用方案没有测试持续供电时间。工作卡在这里，等你拿主意。\n依据：负荷清单、试机记录与燃料保障。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，把双方分歧说清楚",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省重要负荷支援机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：备用方案没有测试持续供电时间。工作卡在这里，等你拿主意。\n依据：负荷清单、试机记录与燃料保障。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，把双方分歧说清楚",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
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
    "text": "核实持续能力和切换条件，明确责任与替代资源，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "power.F4.2.4",
  "title": "备用电源服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：备用方案没有测试持续供电时间。这周还得说明情况，你准备怎么办？\n依据：负荷清单、试机记录与燃料保障。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "备用电源服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：备用方案没有测试持续供电时间。这周还得说明情况，你准备怎么办？\n依据：负荷清单、试机记录与燃料保障。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，如实说明还没弄清的地方",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "备用电源服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：备用方案没有测试持续供电时间。这周还得说明情况，你准备怎么办？\n依据：负荷清单、试机记录与燃料保障。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，如实说明还没弄清的地方",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "跨市重要负荷保障：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：备用方案没有测试持续供电时间。这周还得说明情况，你准备怎么办？\n依据：负荷清单、试机记录与燃料保障。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，如实说明还没弄清的地方",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省重要负荷支援机制：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：备用方案没有测试持续供电时间。这周还得说明情况，你准备怎么办？\n依据：负荷清单、试机记录与燃料保障。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，如实说明还没弄清的地方",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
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
    "text": "核实持续能力和切换条件，明确责任与替代资源，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "power.F4.2.5",
  "title": "备用电源服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：备用方案没有测试持续供电时间。有人建议先算完成、以后再补，你会怎么选？\n依据：负荷清单、试机记录与燃料保障。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "备用电源服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：备用方案没有测试持续供电时间。有人建议先算完成、以后再补，你会怎么选？\n依据：负荷清单、试机记录与燃料保障。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，没做完就继续处理",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "备用电源服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：备用方案没有测试持续供电时间。有人建议先算完成、以后再补，你会怎么选？\n依据：负荷清单、试机记录与燃料保障。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，没做完就继续处理",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "跨市重要负荷保障：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：备用方案没有测试持续供电时间。有人建议先算完成、以后再补，你会怎么选？\n依据：负荷清单、试机记录与燃料保障。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，没做完就继续处理",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省重要负荷支援机制：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：备用方案没有测试持续供电时间。有人建议先算完成、以后再补，你会怎么选？\n依据：负荷清单、试机记录与燃料保障。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，没做完就继续处理",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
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
    "text": "核实持续能力和切换条件，明确责任与替代资源，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "transport.F4.2.0",
  "title": "公交服务安排：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：线路优化只计算节约成本，必要服务空白未评估。这周就要答复，你准备怎么办？\n依据：客流数据、班次与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公交服务安排：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：线路优化只计算节约成本，必要服务空白未评估。这周就要答复，你准备怎么办？\n依据：客流数据、班次与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公交服务安排：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：线路优化只计算节约成本，必要服务空白未评估。这周就要答复，你准备怎么办？\n依据：客流数据、班次与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市公共交通协同：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：线路优化只计算节约成本，必要服务空白未评估。这周就要答复，你准备怎么办？\n依据：客流数据、班次与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公共交通服务政策评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：线路优化只计算节约成本，必要服务空白未评估。这周就要答复，你准备怎么办？\n依据：客流数据、班次与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "客流数据、班次与服务承诺",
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
    "text": "分开成本和覆盖效果，依法协调必要替代服务",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "transport.F4.2.1",
  "title": "公交服务安排：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：线路优化只计算节约成本，必要服务空白未评估。人手只够做一部分，你打算怎么安排？\n依据：客流数据、班次与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公交服务安排：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线路优化只计算节约成本，必要服务空白未评估。人手只够做一部分，你打算怎么安排？\n依据：客流数据、班次与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，再安排剩下的工作",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公交服务安排：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线路优化只计算节约成本，必要服务空白未评估。人手只够做一部分，你打算怎么安排？\n依据：客流数据、班次与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，再安排剩下的工作",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市公共交通协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线路优化只计算节约成本，必要服务空白未评估。人手只够做一部分，你打算怎么安排？\n依据：客流数据、班次与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，再安排剩下的工作",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公共交通服务政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线路优化只计算节约成本，必要服务空白未评估。人手只够做一部分，你打算怎么安排？\n依据：客流数据、班次与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，再安排剩下的工作",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "客流数据、班次与服务承诺",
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
    "text": "分开成本和覆盖效果，依法协调必要替代服务，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "transport.F4.2.2",
  "title": "公交服务安排：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：线路优化只计算节约成本，必要服务空白未评估。你准备怎么向对方说明情况？\n依据：客流数据、班次与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "公交服务安排：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：线路优化只计算节约成本，必要服务空白未评估。你准备怎么向对方说明情况？\n依据：客流数据、班次与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，回头问问是否真的解决",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "公交服务安排：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：线路优化只计算节约成本，必要服务空白未评估。你准备怎么向对方说明情况？\n依据：客流数据、班次与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，回头问问是否真的解决",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市公共交通协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：线路优化只计算节约成本，必要服务空白未评估。你准备怎么向对方说明情况？\n依据：客流数据、班次与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，回头问问是否真的解决",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国公共交通服务政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：线路优化只计算节约成本，必要服务空白未评估。你准备怎么向对方说明情况？\n依据：客流数据、班次与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，回头问问是否真的解决",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "客流数据、班次与服务承诺",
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
  "cluster": "transport",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开成本和覆盖效果，依法协调必要替代服务，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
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
   "line": "transport",
   "index": 2,
   "kind": 2,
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
  "id": "transport.F4.2.3",
  "title": "公交服务安排：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：线路优化只计算节约成本，必要服务空白未评估。工作卡在这里，等你拿主意。\n依据：客流数据、班次与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "公交服务安排：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线路优化只计算节约成本，必要服务空白未评估。工作卡在这里，等你拿主意。\n依据：客流数据、班次与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，把双方分歧说清楚",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "公交服务安排：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线路优化只计算节约成本，必要服务空白未评估。工作卡在这里，等你拿主意。\n依据：客流数据、班次与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，把双方分歧说清楚",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "跨市公共交通协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线路优化只计算节约成本，必要服务空白未评估。工作卡在这里，等你拿主意。\n依据：客流数据、班次与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，把双方分歧说清楚",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国公共交通服务政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线路优化只计算节约成本，必要服务空白未评估。工作卡在这里，等你拿主意。\n依据：客流数据、班次与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，把双方分歧说清楚",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "客流数据、班次与服务承诺",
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
    "text": "分开成本和覆盖效果，依法协调必要替代服务，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "transport.F4.2.4",
  "title": "公交服务安排：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：线路优化只计算节约成本，必要服务空白未评估。这周还得说明情况，你准备怎么办？\n依据：客流数据、班次与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "公交服务安排：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线路优化只计算节约成本，必要服务空白未评估。这周还得说明情况，你准备怎么办？\n依据：客流数据、班次与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，如实说明还没弄清的地方",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "公交服务安排：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线路优化只计算节约成本，必要服务空白未评估。这周还得说明情况，你准备怎么办？\n依据：客流数据、班次与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，如实说明还没弄清的地方",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "跨市公共交通协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线路优化只计算节约成本，必要服务空白未评估。这周还得说明情况，你准备怎么办？\n依据：客流数据、班次与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，如实说明还没弄清的地方",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国公共交通服务政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线路优化只计算节约成本，必要服务空白未评估。这周还得说明情况，你准备怎么办？\n依据：客流数据、班次与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，如实说明还没弄清的地方",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "客流数据、班次与服务承诺",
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
    "text": "分开成本和覆盖效果，依法协调必要替代服务，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "transport.F4.2.5",
  "title": "公交服务安排：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：线路优化只计算节约成本，必要服务空白未评估。有人建议先算完成、以后再补，你会怎么选？\n依据：客流数据、班次与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "公交服务安排：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：线路优化只计算节约成本，必要服务空白未评估。有人建议先算完成、以后再补，你会怎么选？\n依据：客流数据、班次与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，没做完就继续处理",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "公交服务安排：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：线路优化只计算节约成本，必要服务空白未评估。有人建议先算完成、以后再补，你会怎么选？\n依据：客流数据、班次与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，没做完就继续处理",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "跨市公共交通协同：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：线路优化只计算节约成本，必要服务空白未评估。有人建议先算完成、以后再补，你会怎么选？\n依据：客流数据、班次与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，没做完就继续处理",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "客流数据、班次与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国公共交通服务政策评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：线路优化只计算节约成本，必要服务空白未评估。有人建议先算完成、以后再补，你会怎么选？\n依据：客流数据、班次与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开成本和覆盖效果，依法协调必要替代服务，没做完就继续处理",
     "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "客流数据、班次与服务承诺",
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
    "text": "分开成本和覆盖效果，依法协调必要替代服务，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已核实的高需求时段；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "agri.F4.1.0",
  "title": "农业补助核验：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：面积申报没有区分承包与实际经营，重复计入受益规模。这周就要答复，你准备怎么办？\n依据：经营凭证、面积底图与补助规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "农业补助核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：面积申报没有区分承包与实际经营，重复计入受益规模。这周就要答复，你准备怎么办？\n依据：经营凭证、面积底图与补助规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "农业补助核验：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：面积申报没有区分承包与实际经营，重复计入受益规模。这周就要答复，你准备怎么办？\n依据：经营凭证、面积底图与补助规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域农业扶持政策评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：面积申报没有区分承包与实际经营，重复计入受益规模。这周就要答复，你准备怎么办？\n依据：经营凭证、面积底图与补助规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国农业扶持政策衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：面积申报没有区分承包与实际经营，重复计入受益规模。这周就要答复，你准备怎么办？\n依据：经营凭证、面积底图与补助规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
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
    "text": "按政策核实实际经营与可叠加条件，依法处理重复申报",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "agri.F4.1.1",
  "title": "农业补助核验：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：面积申报没有区分承包与实际经营，重复计入受益规模。人手只够做一部分，你打算怎么安排？\n依据：经营凭证、面积底图与补助规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "农业补助核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：面积申报没有区分承包与实际经营，重复计入受益规模。人手只够做一部分，你打算怎么安排？\n依据：经营凭证、面积底图与补助规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，再安排剩下的工作",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "农业补助核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：面积申报没有区分承包与实际经营，重复计入受益规模。人手只够做一部分，你打算怎么安排？\n依据：经营凭证、面积底图与补助规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，再安排剩下的工作",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域农业扶持政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：面积申报没有区分承包与实际经营，重复计入受益规模。人手只够做一部分，你打算怎么安排？\n依据：经营凭证、面积底图与补助规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，再安排剩下的工作",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国农业扶持政策衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：面积申报没有区分承包与实际经营，重复计入受益规模。人手只够做一部分，你打算怎么安排？\n依据：经营凭证、面积底图与补助规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，再安排剩下的工作",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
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
    "text": "按政策核实实际经营与可叠加条件，依法处理重复申报，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "agri.F4.1.2",
  "title": "农业补助核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：面积申报没有区分承包与实际经营，重复计入受益规模。你准备怎么向对方说明情况？\n依据：经营凭证、面积底图与补助规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "农业补助核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：面积申报没有区分承包与实际经营，重复计入受益规模。你准备怎么向对方说明情况？\n依据：经营凭证、面积底图与补助规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，回头问问是否真的解决",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "农业补助核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：面积申报没有区分承包与实际经营，重复计入受益规模。你准备怎么向对方说明情况？\n依据：经营凭证、面积底图与补助规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，回头问问是否真的解决",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域农业扶持政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：面积申报没有区分承包与实际经营，重复计入受益规模。你准备怎么向对方说明情况？\n依据：经营凭证、面积底图与补助规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，回头问问是否真的解决",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国农业扶持政策衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：面积申报没有区分承包与实际经营，重复计入受益规模。你准备怎么向对方说明情况？\n依据：经营凭证、面积底图与补助规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，回头问问是否真的解决",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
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
    "text": "按政策核实实际经营与可叠加条件，依法处理重复申报，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "agri.F4.1.3",
  "title": "农业补助核验：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：面积申报没有区分承包与实际经营，重复计入受益规模。工作卡在这里，等你拿主意。\n依据：经营凭证、面积底图与补助规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "农业补助核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：面积申报没有区分承包与实际经营，重复计入受益规模。工作卡在这里，等你拿主意。\n依据：经营凭证、面积底图与补助规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，把双方分歧说清楚",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "农业补助核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：面积申报没有区分承包与实际经营，重复计入受益规模。工作卡在这里，等你拿主意。\n依据：经营凭证、面积底图与补助规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，把双方分歧说清楚",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域农业扶持政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：面积申报没有区分承包与实际经营，重复计入受益规模。工作卡在这里，等你拿主意。\n依据：经营凭证、面积底图与补助规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，把双方分歧说清楚",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国农业扶持政策衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：面积申报没有区分承包与实际经营，重复计入受益规模。工作卡在这里，等你拿主意。\n依据：经营凭证、面积底图与补助规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，把双方分歧说清楚",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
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
    "text": "按政策核实实际经营与可叠加条件，依法处理重复申报，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "agri.F4.1.4",
  "title": "农业补助核验：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：面积申报没有区分承包与实际经营，重复计入受益规模。这周还得说明情况，你准备怎么办？\n依据：经营凭证、面积底图与补助规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "农业补助核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：面积申报没有区分承包与实际经营，重复计入受益规模。这周还得说明情况，你准备怎么办？\n依据：经营凭证、面积底图与补助规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，如实说明还没弄清的地方",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "农业补助核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：面积申报没有区分承包与实际经营，重复计入受益规模。这周还得说明情况，你准备怎么办？\n依据：经营凭证、面积底图与补助规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，如实说明还没弄清的地方",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域农业扶持政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：面积申报没有区分承包与实际经营，重复计入受益规模。这周还得说明情况，你准备怎么办？\n依据：经营凭证、面积底图与补助规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，如实说明还没弄清的地方",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国农业扶持政策衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：面积申报没有区分承包与实际经营，重复计入受益规模。这周还得说明情况，你准备怎么办？\n依据：经营凭证、面积底图与补助规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，如实说明还没弄清的地方",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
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
    "text": "按政策核实实际经营与可叠加条件，依法处理重复申报，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "agri.F4.1.5",
  "title": "农业补助核验：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：面积申报没有区分承包与实际经营，重复计入受益规模。有人建议先算完成、以后再补，你会怎么选？\n依据：经营凭证、面积底图与补助规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "农业补助核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：面积申报没有区分承包与实际经营，重复计入受益规模。有人建议先算完成、以后再补，你会怎么选？\n依据：经营凭证、面积底图与补助规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，没做完就继续处理",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "农业补助核验：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：面积申报没有区分承包与实际经营，重复计入受益规模。有人建议先算完成、以后再补，你会怎么选？\n依据：经营凭证、面积底图与补助规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，没做完就继续处理",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域农业扶持政策评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：面积申报没有区分承包与实际经营，重复计入受益规模。有人建议先算完成、以后再补，你会怎么选？\n依据：经营凭证、面积底图与补助规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，没做完就继续处理",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国农业扶持政策衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：面积申报没有区分承包与实际经营，重复计入受益规模。有人建议先算完成、以后再补，你会怎么选？\n依据：经营凭证、面积底图与补助规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按政策核实实际经营与可叠加条件，依法处理重复申报，没做完就继续处理",
     "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "经营凭证、面积底图与补助规则",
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
    "text": "按政策核实实际经营与可叠加条件，依法处理重复申报，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核定凭证与面积一致的部分；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "agri.F4.2.0",
  "title": "种业项目评估：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：成果统计把试验批次当成已验证品种，适用条件未列明。这周就要答复，你准备怎么办？\n依据：试验记录、品种条件与推广效果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "种业项目评估：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：成果统计把试验批次当成已验证品种，适用条件未列明。这周就要答复，你准备怎么办？\n依据：试验记录、品种条件与推广效果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "种业项目评估：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：成果统计把试验批次当成已验证品种，适用条件未列明。这周就要答复，你准备怎么办？\n依据：试验记录、品种条件与推广效果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级种业发展计划：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：成果统计把试验批次当成已验证品种，适用条件未列明。这周就要答复，你准备怎么办？\n依据：试验记录、品种条件与推广效果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家种质资源与种业政策评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：成果统计把试验批次当成已验证品种，适用条件未列明。这周就要答复，你准备怎么办？\n依据：试验记录、品种条件与推广效果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "试验记录、品种条件与推广效果",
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
    "text": "区分试验和验证成果，按规则提出推广建议",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "agri.F4.2.1",
  "title": "种业项目评估：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：成果统计把试验批次当成已验证品种，适用条件未列明。人手只够做一部分，你打算怎么安排？\n依据：试验记录、品种条件与推广效果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "种业项目评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：成果统计把试验批次当成已验证品种，适用条件未列明。人手只够做一部分，你打算怎么安排？\n依据：试验记录、品种条件与推广效果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，再安排剩下的工作",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "种业项目评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：成果统计把试验批次当成已验证品种，适用条件未列明。人手只够做一部分，你打算怎么安排？\n依据：试验记录、品种条件与推广效果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，再安排剩下的工作",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级种业发展计划：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：成果统计把试验批次当成已验证品种，适用条件未列明。人手只够做一部分，你打算怎么安排？\n依据：试验记录、品种条件与推广效果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，再安排剩下的工作",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家种质资源与种业政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：成果统计把试验批次当成已验证品种，适用条件未列明。人手只够做一部分，你打算怎么安排？\n依据：试验记录、品种条件与推广效果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，再安排剩下的工作",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "试验记录、品种条件与推广效果",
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
    "text": "区分试验和验证成果，按规则提出推广建议，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "agri.F4.2.2",
  "title": "种业项目评估：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：成果统计把试验批次当成已验证品种，适用条件未列明。你准备怎么向对方说明情况？\n依据：试验记录、品种条件与推广效果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "种业项目评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：成果统计把试验批次当成已验证品种，适用条件未列明。你准备怎么向对方说明情况？\n依据：试验记录、品种条件与推广效果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，回头问问是否真的解决",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "种业项目评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：成果统计把试验批次当成已验证品种，适用条件未列明。你准备怎么向对方说明情况？\n依据：试验记录、品种条件与推广效果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，回头问问是否真的解决",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级种业发展计划：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：成果统计把试验批次当成已验证品种，适用条件未列明。你准备怎么向对方说明情况？\n依据：试验记录、品种条件与推广效果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，回头问问是否真的解决",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家种质资源与种业政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：成果统计把试验批次当成已验证品种，适用条件未列明。你准备怎么向对方说明情况？\n依据：试验记录、品种条件与推广效果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，回头问问是否真的解决",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "试验记录、品种条件与推广效果",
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
    "text": "区分试验和验证成果，按规则提出推广建议，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "agri.F4.2.3",
  "title": "种业项目评估：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：成果统计把试验批次当成已验证品种，适用条件未列明。工作卡在这里，等你拿主意。\n依据：试验记录、品种条件与推广效果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "种业项目评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：成果统计把试验批次当成已验证品种，适用条件未列明。工作卡在这里，等你拿主意。\n依据：试验记录、品种条件与推广效果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，把双方分歧说清楚",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "种业项目评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：成果统计把试验批次当成已验证品种，适用条件未列明。工作卡在这里，等你拿主意。\n依据：试验记录、品种条件与推广效果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，把双方分歧说清楚",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级种业发展计划：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：成果统计把试验批次当成已验证品种，适用条件未列明。工作卡在这里，等你拿主意。\n依据：试验记录、品种条件与推广效果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，把双方分歧说清楚",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "国家种质资源与种业政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：成果统计把试验批次当成已验证品种，适用条件未列明。工作卡在这里，等你拿主意。\n依据：试验记录、品种条件与推广效果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，把双方分歧说清楚",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "试验记录、品种条件与推广效果",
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
    "text": "区分试验和验证成果，按规则提出推广建议，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "agri.F4.2.4",
  "title": "种业项目评估：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：成果统计把试验批次当成已验证品种，适用条件未列明。这周还得说明情况，你准备怎么办？\n依据：试验记录、品种条件与推广效果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "种业项目评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：成果统计把试验批次当成已验证品种，适用条件未列明。这周还得说明情况，你准备怎么办？\n依据：试验记录、品种条件与推广效果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，如实说明还没弄清的地方",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "种业项目评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：成果统计把试验批次当成已验证品种，适用条件未列明。这周还得说明情况，你准备怎么办？\n依据：试验记录、品种条件与推广效果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，如实说明还没弄清的地方",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级种业发展计划：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：成果统计把试验批次当成已验证品种，适用条件未列明。这周还得说明情况，你准备怎么办？\n依据：试验记录、品种条件与推广效果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，如实说明还没弄清的地方",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "国家种质资源与种业政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：成果统计把试验批次当成已验证品种，适用条件未列明。这周还得说明情况，你准备怎么办？\n依据：试验记录、品种条件与推广效果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，如实说明还没弄清的地方",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "试验记录、品种条件与推广效果",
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
    "text": "区分试验和验证成果，按规则提出推广建议，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "agri.F4.2.5",
  "title": "种业项目评估：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：成果统计把试验批次当成已验证品种，适用条件未列明。有人建议先算完成、以后再补，你会怎么选？\n依据：试验记录、品种条件与推广效果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "种业项目评估：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：成果统计把试验批次当成已验证品种，适用条件未列明。有人建议先算完成、以后再补，你会怎么选？\n依据：试验记录、品种条件与推广效果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，没做完就继续处理",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "种业项目评估：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：成果统计把试验批次当成已验证品种，适用条件未列明。有人建议先算完成、以后再补，你会怎么选？\n依据：试验记录、品种条件与推广效果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，没做完就继续处理",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级种业发展计划：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：成果统计把试验批次当成已验证品种，适用条件未列明。有人建议先算完成、以后再补，你会怎么选？\n依据：试验记录、品种条件与推广效果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，没做完就继续处理",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "试验记录、品种条件与推广效果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "国家种质资源与种业政策评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：成果统计把试验批次当成已验证品种，适用条件未列明。有人建议先算完成、以后再补，你会怎么选？\n依据：试验记录、品种条件与推广效果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分试验和验证成果，按规则提出推广建议，没做完就继续处理",
     "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "试验记录、品种条件与推广效果",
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
    "text": "区分试验和验证成果，按规则提出推广建议，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价试验与条件完整的成果；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "agri.F4.5.0",
  "title": "农村产权服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：权利记录变更未保留当事人确认和历史依据。这周就要答复，你准备怎么办？\n依据：权利来源、变更资料与确认记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "农村产权服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：权利记录变更未保留当事人确认和历史依据。这周就要答复，你准备怎么办？\n依据：权利来源、变更资料与确认记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "农村产权服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：权利记录变更未保留当事人确认和历史依据。这周就要答复，你准备怎么办？\n依据：权利来源、变更资料与确认记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省农村产权制度评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：权利记录变更未保留当事人确认和历史依据。这周就要答复，你准备怎么办？\n依据：权利来源、变更资料与确认记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国农村产权政策衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：权利记录变更未保留当事人确认和历史依据。这周就要答复，你准备怎么办？\n依据：权利来源、变更资料与确认记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权利来源、变更资料与确认记录",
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
    "text": "按法律与政策核实变更，保护异议和救济渠道",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "agri.F4.5.1",
  "title": "农村产权服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：权利记录变更未保留当事人确认和历史依据。人手只够做一部分，你打算怎么安排？\n依据：权利来源、变更资料与确认记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "农村产权服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：权利记录变更未保留当事人确认和历史依据。人手只够做一部分，你打算怎么安排？\n依据：权利来源、变更资料与确认记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，再安排剩下的工作",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "农村产权服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：权利记录变更未保留当事人确认和历史依据。人手只够做一部分，你打算怎么安排？\n依据：权利来源、变更资料与确认记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，再安排剩下的工作",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省农村产权制度评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：权利记录变更未保留当事人确认和历史依据。人手只够做一部分，你打算怎么安排？\n依据：权利来源、变更资料与确认记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，再安排剩下的工作",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国农村产权政策衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：权利记录变更未保留当事人确认和历史依据。人手只够做一部分，你打算怎么安排？\n依据：权利来源、变更资料与确认记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，再安排剩下的工作",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权利来源、变更资料与确认记录",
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
    "text": "按法律与政策核实变更，保护异议和救济渠道，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "agri.F4.5.2",
  "title": "农村产权服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：权利记录变更未保留当事人确认和历史依据。你准备怎么向对方说明情况？\n依据：权利来源、变更资料与确认记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "农村产权服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：权利记录变更未保留当事人确认和历史依据。你准备怎么向对方说明情况？\n依据：权利来源、变更资料与确认记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，回头问问是否真的解决",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "农村产权服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：权利记录变更未保留当事人确认和历史依据。你准备怎么向对方说明情况？\n依据：权利来源、变更资料与确认记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，回头问问是否真的解决",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省农村产权制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：权利记录变更未保留当事人确认和历史依据。你准备怎么向对方说明情况？\n依据：权利来源、变更资料与确认记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，回头问问是否真的解决",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国农村产权政策衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：权利记录变更未保留当事人确认和历史依据。你准备怎么向对方说明情况？\n依据：权利来源、变更资料与确认记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，回头问问是否真的解决",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权利来源、变更资料与确认记录",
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
    "text": "按法律与政策核实变更，保护异议和救济渠道，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "agri.F4.5.3",
  "title": "农村产权服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：权利记录变更未保留当事人确认和历史依据。工作卡在这里，等你拿主意。\n依据：权利来源、变更资料与确认记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "农村产权服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：权利记录变更未保留当事人确认和历史依据。工作卡在这里，等你拿主意。\n依据：权利来源、变更资料与确认记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，把双方分歧说清楚",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "农村产权服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：权利记录变更未保留当事人确认和历史依据。工作卡在这里，等你拿主意。\n依据：权利来源、变更资料与确认记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，把双方分歧说清楚",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省农村产权制度评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：权利记录变更未保留当事人确认和历史依据。工作卡在这里，等你拿主意。\n依据：权利来源、变更资料与确认记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，把双方分歧说清楚",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国农村产权政策衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：权利记录变更未保留当事人确认和历史依据。工作卡在这里，等你拿主意。\n依据：权利来源、变更资料与确认记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，把双方分歧说清楚",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权利来源、变更资料与确认记录",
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
    "text": "按法律与政策核实变更，保护异议和救济渠道，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "agri.F4.5.4",
  "title": "农村产权服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：权利记录变更未保留当事人确认和历史依据。这周还得说明情况，你准备怎么办？\n依据：权利来源、变更资料与确认记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "农村产权服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：权利记录变更未保留当事人确认和历史依据。这周还得说明情况，你准备怎么办？\n依据：权利来源、变更资料与确认记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，如实说明还没弄清的地方",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "农村产权服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：权利记录变更未保留当事人确认和历史依据。这周还得说明情况，你准备怎么办？\n依据：权利来源、变更资料与确认记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，如实说明还没弄清的地方",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省农村产权制度评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：权利记录变更未保留当事人确认和历史依据。这周还得说明情况，你准备怎么办？\n依据：权利来源、变更资料与确认记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，如实说明还没弄清的地方",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国农村产权政策衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：权利记录变更未保留当事人确认和历史依据。这周还得说明情况，你准备怎么办？\n依据：权利来源、变更资料与确认记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，如实说明还没弄清的地方",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权利来源、变更资料与确认记录",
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
    "text": "按法律与政策核实变更，保护异议和救济渠道，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "agri.F4.5.5",
  "title": "农村产权服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：权利记录变更未保留当事人确认和历史依据。有人建议先算完成、以后再补，你会怎么选？\n依据：权利来源、变更资料与确认记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "农村产权服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：权利记录变更未保留当事人确认和历史依据。有人建议先算完成、以后再补，你会怎么选？\n依据：权利来源、变更资料与确认记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，没做完就继续处理",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "农村产权服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：权利记录变更未保留当事人确认和历史依据。有人建议先算完成、以后再补，你会怎么选？\n依据：权利来源、变更资料与确认记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，没做完就继续处理",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省农村产权制度评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：权利记录变更未保留当事人确认和历史依据。有人建议先算完成、以后再补，你会怎么选？\n依据：权利来源、变更资料与确认记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，没做完就继续处理",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权利来源、变更资料与确认记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国农村产权政策衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：权利记录变更未保留当事人确认和历史依据。有人建议先算完成、以后再补，你会怎么选？\n依据：权利来源、变更资料与确认记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法律与政策核实变更，保护异议和救济渠道，没做完就继续处理",
     "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权利来源、变更资料与确认记录",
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
    "text": "按法律与政策核实变更，保护异议和救济渠道，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "tech.F4.1.0",
  "title": "中小企业服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：覆盖统计重复计入同一企业，服务效果缺乏证明。这周就要答复，你准备怎么办？\n依据：企业代码、服务合同与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "中小企业服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：覆盖统计重复计入同一企业，服务效果缺乏证明。这周就要答复，你准备怎么办？\n依据：企业代码、服务合同与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "中小企业服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：覆盖统计重复计入同一企业，服务效果缺乏证明。这周就要答复，你准备怎么办？\n依据：企业代码、服务合同与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省中小企业政策评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：覆盖统计重复计入同一企业，服务效果缺乏证明。这周就要答复，你准备怎么办？\n依据：企业代码、服务合同与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国中小企业服务制度：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：覆盖统计重复计入同一企业，服务效果缺乏证明。这周就要答复，你准备怎么办？\n依据：企业代码、服务合同与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "企业代码、服务合同与反馈",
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
    "text": "分开户数和服务次数，核实实际服务与共性障碍",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "tech.F4.1.1",
  "title": "中小企业服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：覆盖统计重复计入同一企业，服务效果缺乏证明。人手只够做一部分，你打算怎么安排？\n依据：企业代码、服务合同与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "中小企业服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：覆盖统计重复计入同一企业，服务效果缺乏证明。人手只够做一部分，你打算怎么安排？\n依据：企业代码、服务合同与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，再安排剩下的工作",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "中小企业服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：覆盖统计重复计入同一企业，服务效果缺乏证明。人手只够做一部分，你打算怎么安排？\n依据：企业代码、服务合同与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，再安排剩下的工作",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省中小企业政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：覆盖统计重复计入同一企业，服务效果缺乏证明。人手只够做一部分，你打算怎么安排？\n依据：企业代码、服务合同与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，再安排剩下的工作",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国中小企业服务制度：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：覆盖统计重复计入同一企业，服务效果缺乏证明。人手只够做一部分，你打算怎么安排？\n依据：企业代码、服务合同与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，再安排剩下的工作",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "企业代码、服务合同与反馈",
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
    "text": "分开户数和服务次数，核实实际服务与共性障碍，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "tech.F4.1.2",
  "title": "中小企业服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：覆盖统计重复计入同一企业，服务效果缺乏证明。你准备怎么向对方说明情况？\n依据：企业代码、服务合同与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "中小企业服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：覆盖统计重复计入同一企业，服务效果缺乏证明。你准备怎么向对方说明情况？\n依据：企业代码、服务合同与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，回头问问是否真的解决",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "中小企业服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：覆盖统计重复计入同一企业，服务效果缺乏证明。你准备怎么向对方说明情况？\n依据：企业代码、服务合同与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，回头问问是否真的解决",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省中小企业政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：覆盖统计重复计入同一企业，服务效果缺乏证明。你准备怎么向对方说明情况？\n依据：企业代码、服务合同与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，回头问问是否真的解决",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国中小企业服务制度：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：覆盖统计重复计入同一企业，服务效果缺乏证明。你准备怎么向对方说明情况？\n依据：企业代码、服务合同与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，回头问问是否真的解决",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "企业代码、服务合同与反馈",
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
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开户数和服务次数，核实实际服务与共性障碍，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "tech.F4.1.3",
  "title": "中小企业服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：覆盖统计重复计入同一企业，服务效果缺乏证明。工作卡在这里，等你拿主意。\n依据：企业代码、服务合同与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "中小企业服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：覆盖统计重复计入同一企业，服务效果缺乏证明。工作卡在这里，等你拿主意。\n依据：企业代码、服务合同与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，把双方分歧说清楚",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "中小企业服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：覆盖统计重复计入同一企业，服务效果缺乏证明。工作卡在这里，等你拿主意。\n依据：企业代码、服务合同与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，把双方分歧说清楚",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省中小企业政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：覆盖统计重复计入同一企业，服务效果缺乏证明。工作卡在这里，等你拿主意。\n依据：企业代码、服务合同与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，把双方分歧说清楚",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国中小企业服务制度：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：覆盖统计重复计入同一企业，服务效果缺乏证明。工作卡在这里，等你拿主意。\n依据：企业代码、服务合同与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，把双方分歧说清楚",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "企业代码、服务合同与反馈",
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
    "text": "分开户数和服务次数，核实实际服务与共性障碍，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "tech.F4.1.4",
  "title": "中小企业服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：覆盖统计重复计入同一企业，服务效果缺乏证明。这周还得说明情况，你准备怎么办？\n依据：企业代码、服务合同与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "中小企业服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：覆盖统计重复计入同一企业，服务效果缺乏证明。这周还得说明情况，你准备怎么办？\n依据：企业代码、服务合同与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，如实说明还没弄清的地方",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "中小企业服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：覆盖统计重复计入同一企业，服务效果缺乏证明。这周还得说明情况，你准备怎么办？\n依据：企业代码、服务合同与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，如实说明还没弄清的地方",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省中小企业政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：覆盖统计重复计入同一企业，服务效果缺乏证明。这周还得说明情况，你准备怎么办？\n依据：企业代码、服务合同与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，如实说明还没弄清的地方",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国中小企业服务制度：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：覆盖统计重复计入同一企业，服务效果缺乏证明。这周还得说明情况，你准备怎么办？\n依据：企业代码、服务合同与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，如实说明还没弄清的地方",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "企业代码、服务合同与反馈",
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
    "text": "分开户数和服务次数，核实实际服务与共性障碍，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "tech.F4.1.5",
  "title": "中小企业服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：覆盖统计重复计入同一企业，服务效果缺乏证明。有人建议先算完成、以后再补，你会怎么选？\n依据：企业代码、服务合同与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "中小企业服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：覆盖统计重复计入同一企业，服务效果缺乏证明。有人建议先算完成、以后再补，你会怎么选？\n依据：企业代码、服务合同与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，没做完就继续处理",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "中小企业服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：覆盖统计重复计入同一企业，服务效果缺乏证明。有人建议先算完成、以后再补，你会怎么选？\n依据：企业代码、服务合同与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，没做完就继续处理",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省中小企业政策评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：覆盖统计重复计入同一企业，服务效果缺乏证明。有人建议先算完成、以后再补，你会怎么选？\n依据：企业代码、服务合同与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，没做完就继续处理",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "企业代码、服务合同与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国中小企业服务制度：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：覆盖统计重复计入同一企业，服务效果缺乏证明。有人建议先算完成、以后再补，你会怎么选？\n依据：企业代码、服务合同与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开户数和服务次数，核实实际服务与共性障碍，没做完就继续处理",
     "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "企业代码、服务合同与反馈",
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
    "text": "分开户数和服务次数，核实实际服务与共性障碍，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核代码与结果完整的服务；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "tech.F4.5.0",
  "title": "知识产权服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：服务统计把咨询数当成有效转化数。这周就要答复，你准备怎么办？\n依据：咨询记录、许可合同与转化证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "知识产权服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：服务统计把咨询数当成有效转化数。这周就要答复，你准备怎么办？\n依据：咨询记录、许可合同与转化证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "知识产权服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：服务统计把咨询数当成有效转化数。这周就要答复，你准备怎么办？\n依据：咨询记录、许可合同与转化证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域知识产权服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：服务统计把咨询数当成有效转化数。这周就要答复，你准备怎么办？\n依据：咨询记录、许可合同与转化证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国知识产权服务政策衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：服务统计把咨询数当成有效转化数。这周就要答复，你准备怎么办？\n依据：咨询记录、许可合同与转化证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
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
    "text": "分别核验咨询与转化成果，保持权利人的合法选择",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "tech.F4.5.1",
  "title": "知识产权服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：服务统计把咨询数当成有效转化数。人手只够做一部分，你打算怎么安排？\n依据：咨询记录、许可合同与转化证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "知识产权服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务统计把咨询数当成有效转化数。人手只够做一部分，你打算怎么安排？\n依据：咨询记录、许可合同与转化证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，再安排剩下的工作",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "知识产权服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务统计把咨询数当成有效转化数。人手只够做一部分，你打算怎么安排？\n依据：咨询记录、许可合同与转化证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，再安排剩下的工作",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域知识产权服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务统计把咨询数当成有效转化数。人手只够做一部分，你打算怎么安排？\n依据：咨询记录、许可合同与转化证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，再安排剩下的工作",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国知识产权服务政策衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务统计把咨询数当成有效转化数。人手只够做一部分，你打算怎么安排？\n依据：咨询记录、许可合同与转化证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，再安排剩下的工作",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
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
    "text": "分别核验咨询与转化成果，保持权利人的合法选择，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "tech.F4.5.2",
  "title": "知识产权服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务统计把咨询数当成有效转化数。你准备怎么向对方说明情况？\n依据：咨询记录、许可合同与转化证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "知识产权服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务统计把咨询数当成有效转化数。你准备怎么向对方说明情况？\n依据：咨询记录、许可合同与转化证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，回头问问是否真的解决",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "知识产权服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务统计把咨询数当成有效转化数。你准备怎么向对方说明情况？\n依据：咨询记录、许可合同与转化证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，回头问问是否真的解决",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域知识产权服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务统计把咨询数当成有效转化数。你准备怎么向对方说明情况？\n依据：咨询记录、许可合同与转化证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，回头问问是否真的解决",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国知识产权服务政策衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务统计把咨询数当成有效转化数。你准备怎么向对方说明情况？\n依据：咨询记录、许可合同与转化证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，回头问问是否真的解决",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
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
  "cluster": "tech",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别核验咨询与转化成果，保持权利人的合法选择，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "tech.F4.5.3",
  "title": "知识产权服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：服务统计把咨询数当成有效转化数。工作卡在这里，等你拿主意。\n依据：咨询记录、许可合同与转化证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "知识产权服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务统计把咨询数当成有效转化数。工作卡在这里，等你拿主意。\n依据：咨询记录、许可合同与转化证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，把双方分歧说清楚",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "知识产权服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务统计把咨询数当成有效转化数。工作卡在这里，等你拿主意。\n依据：咨询记录、许可合同与转化证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，把双方分歧说清楚",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域知识产权服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务统计把咨询数当成有效转化数。工作卡在这里，等你拿主意。\n依据：咨询记录、许可合同与转化证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，把双方分歧说清楚",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国知识产权服务政策衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务统计把咨询数当成有效转化数。工作卡在这里，等你拿主意。\n依据：咨询记录、许可合同与转化证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，把双方分歧说清楚",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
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
    "text": "分别核验咨询与转化成果，保持权利人的合法选择，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "tech.F4.5.4",
  "title": "知识产权服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：服务统计把咨询数当成有效转化数。这周还得说明情况，你准备怎么办？\n依据：咨询记录、许可合同与转化证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "知识产权服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务统计把咨询数当成有效转化数。这周还得说明情况，你准备怎么办？\n依据：咨询记录、许可合同与转化证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，如实说明还没弄清的地方",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "知识产权服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务统计把咨询数当成有效转化数。这周还得说明情况，你准备怎么办？\n依据：咨询记录、许可合同与转化证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，如实说明还没弄清的地方",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域知识产权服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务统计把咨询数当成有效转化数。这周还得说明情况，你准备怎么办？\n依据：咨询记录、许可合同与转化证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，如实说明还没弄清的地方",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国知识产权服务政策衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务统计把咨询数当成有效转化数。这周还得说明情况，你准备怎么办？\n依据：咨询记录、许可合同与转化证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，如实说明还没弄清的地方",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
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
    "text": "分别核验咨询与转化成果，保持权利人的合法选择，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "tech.F4.5.5",
  "title": "知识产权服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：服务统计把咨询数当成有效转化数。有人建议先算完成、以后再补，你会怎么选？\n依据：咨询记录、许可合同与转化证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "知识产权服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：服务统计把咨询数当成有效转化数。有人建议先算完成、以后再补，你会怎么选？\n依据：咨询记录、许可合同与转化证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，没做完就继续处理",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "知识产权服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：服务统计把咨询数当成有效转化数。有人建议先算完成、以后再补，你会怎么选？\n依据：咨询记录、许可合同与转化证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，没做完就继续处理",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域知识产权服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：服务统计把咨询数当成有效转化数。有人建议先算完成、以后再补，你会怎么选？\n依据：咨询记录、许可合同与转化证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，没做完就继续处理",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国知识产权服务政策衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：服务统计把咨询数当成有效转化数。有人建议先算完成、以后再补，你会怎么选？\n依据：咨询记录、许可合同与转化证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核验咨询与转化成果，保持权利人的合法选择，没做完就继续处理",
     "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "咨询记录、许可合同与转化证明",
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
    "text": "分别核验咨询与转化成果，保持权利人的合法选择，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有明确合同与成果的项目；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "govOffice.F4.3.0",
  "title": "公务用房管理：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：借用和空置状态混记，配置方案未核实实际占用。这周就要答复，你准备怎么办？\n依据：权属资料、借用协议与占用清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公务用房管理：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：借用和空置状态混记，配置方案未核实实际占用。这周就要答复，你准备怎么办？\n依据：权属资料、借用协议与占用清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公务用房管理：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：借用和空置状态混记，配置方案未核实实际占用。这周就要答复，你准备怎么办？\n依据：权属资料、借用协议与占用清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关用房统筹：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：借用和空置状态混记，配置方案未核实实际占用。这周就要答复，你准备怎么办？\n依据：权属资料、借用协议与占用清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关用房配置评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：借用和空置状态混记，配置方案未核实实际占用。这周就要答复，你准备怎么办？\n依据：权属资料、借用协议与占用清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "权属资料、借用协议与占用清单",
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
    "text": "按标准核实可用空间与使用责任，不凭账面状态调配",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "govOffice.F4.3.1",
  "title": "公务用房管理：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：借用和空置状态混记，配置方案未核实实际占用。人手只够做一部分，你打算怎么安排？\n依据：权属资料、借用协议与占用清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公务用房管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：借用和空置状态混记，配置方案未核实实际占用。人手只够做一部分，你打算怎么安排？\n依据：权属资料、借用协议与占用清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，再安排剩下的工作",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公务用房管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：借用和空置状态混记，配置方案未核实实际占用。人手只够做一部分，你打算怎么安排？\n依据：权属资料、借用协议与占用清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，再安排剩下的工作",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关用房统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：借用和空置状态混记，配置方案未核实实际占用。人手只够做一部分，你打算怎么安排？\n依据：权属资料、借用协议与占用清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，再安排剩下的工作",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关用房配置评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：借用和空置状态混记，配置方案未核实实际占用。人手只够做一部分，你打算怎么安排？\n依据：权属资料、借用协议与占用清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，再安排剩下的工作",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "权属资料、借用协议与占用清单",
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
    "text": "按标准核实可用空间与使用责任，不凭账面状态调配，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "govOffice.F4.3.2",
  "title": "公务用房管理：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：借用和空置状态混记，配置方案未核实实际占用。你准备怎么向对方说明情况？\n依据：权属资料、借用协议与占用清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "公务用房管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：借用和空置状态混记，配置方案未核实实际占用。你准备怎么向对方说明情况？\n依据：权属资料、借用协议与占用清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，回头问问是否真的解决",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "公务用房管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：借用和空置状态混记，配置方案未核实实际占用。你准备怎么向对方说明情况？\n依据：权属资料、借用协议与占用清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，回头问问是否真的解决",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关用房统筹：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：借用和空置状态混记，配置方案未核实实际占用。你准备怎么向对方说明情况？\n依据：权属资料、借用协议与占用清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，回头问问是否真的解决",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关用房配置评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：借用和空置状态混记，配置方案未核实实际占用。你准备怎么向对方说明情况？\n依据：权属资料、借用协议与占用清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，回头问问是否真的解决",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权属资料、借用协议与占用清单",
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
    "text": "按标准核实可用空间与使用责任，不凭账面状态调配，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 2,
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
  "id": "govOffice.F4.3.3",
  "title": "公务用房管理：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：借用和空置状态混记，配置方案未核实实际占用。工作卡在这里，等你拿主意。\n依据：权属资料、借用协议与占用清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "公务用房管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：借用和空置状态混记，配置方案未核实实际占用。工作卡在这里，等你拿主意。\n依据：权属资料、借用协议与占用清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，把双方分歧说清楚",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "公务用房管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：借用和空置状态混记，配置方案未核实实际占用。工作卡在这里，等你拿主意。\n依据：权属资料、借用协议与占用清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，把双方分歧说清楚",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级机关用房统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：借用和空置状态混记，配置方案未核实实际占用。工作卡在这里，等你拿主意。\n依据：权属资料、借用协议与占用清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，把双方分歧说清楚",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关用房配置评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：借用和空置状态混记，配置方案未核实实际占用。工作卡在这里，等你拿主意。\n依据：权属资料、借用协议与占用清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，把双方分歧说清楚",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "权属资料、借用协议与占用清单",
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
    "text": "按标准核实可用空间与使用责任，不凭账面状态调配，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "govOffice.F4.3.4",
  "title": "公务用房管理：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：借用和空置状态混记，配置方案未核实实际占用。这周还得说明情况，你准备怎么办？\n依据：权属资料、借用协议与占用清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "公务用房管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：借用和空置状态混记，配置方案未核实实际占用。这周还得说明情况，你准备怎么办？\n依据：权属资料、借用协议与占用清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，如实说明还没弄清的地方",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "公务用房管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：借用和空置状态混记，配置方案未核实实际占用。这周还得说明情况，你准备怎么办？\n依据：权属资料、借用协议与占用清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，如实说明还没弄清的地方",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级机关用房统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：借用和空置状态混记，配置方案未核实实际占用。这周还得说明情况，你准备怎么办？\n依据：权属资料、借用协议与占用清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，如实说明还没弄清的地方",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关用房配置评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：借用和空置状态混记，配置方案未核实实际占用。这周还得说明情况，你准备怎么办？\n依据：权属资料、借用协议与占用清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，如实说明还没弄清的地方",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "权属资料、借用协议与占用清单",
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
    "text": "按标准核实可用空间与使用责任，不凭账面状态调配，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "govOffice.F4.3.5",
  "title": "公务用房管理：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：借用和空置状态混记，配置方案未核实实际占用。有人建议先算完成、以后再补，你会怎么选？\n依据：权属资料、借用协议与占用清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "公务用房管理：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：借用和空置状态混记，配置方案未核实实际占用。有人建议先算完成、以后再补，你会怎么选？\n依据：权属资料、借用协议与占用清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，没做完就继续处理",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "公务用房管理：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：借用和空置状态混记，配置方案未核实实际占用。有人建议先算完成、以后再补，你会怎么选？\n依据：权属资料、借用协议与占用清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，没做完就继续处理",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级机关用房统筹：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：借用和空置状态混记，配置方案未核实实际占用。有人建议先算完成、以后再补，你会怎么选？\n依据：权属资料、借用协议与占用清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，没做完就继续处理",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权属资料、借用协议与占用清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关用房配置评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：借用和空置状态混记，配置方案未核实实际占用。有人建议先算完成、以后再补，你会怎么选？\n依据：权属资料、借用协议与占用清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按标准核实可用空间与使用责任，不凭账面状态调配，没做完就继续处理",
     "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "权属资料、借用协议与占用清单",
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
    "text": "按标准核实可用空间与使用责任，不凭账面状态调配，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先配置权属和可用状态明确的空间；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "org.F4.3.0",
  "title": "人才项目评估：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：资格评估仅引用头衔，没有验证岗位与实际成果。这周就要答复，你准备怎么办？\n依据：申报材料、岗位需求与成果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "人才项目评估：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：资格评估仅引用头衔，没有验证岗位与实际成果。这周就要答复，你准备怎么办？\n依据：申报材料、岗位需求与成果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "人才项目评估：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：资格评估仅引用头衔，没有验证岗位与实际成果。这周就要答复，你准备怎么办？\n依据：申报材料、岗位需求与成果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级人才政策评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：资格评估仅引用头衔，没有验证岗位与实际成果。这周就要答复，你准备怎么办？\n依据：申报材料、岗位需求与成果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国人才服务政策衔接：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：资格评估仅引用头衔，没有验证岗位与实际成果。这周就要答复，你准备怎么办？\n依据：申报材料、岗位需求与成果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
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
    "text": "按政策核实实际贡献与适用条件，保留公平评价程序",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "org.F4.3.1",
  "title": "人才项目评估：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：资格评估仅引用头衔，没有验证岗位与实际成果。人手只够做一部分，你打算怎么安排？\n依据：申报材料、岗位需求与成果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "人才项目评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：资格评估仅引用头衔，没有验证岗位与实际成果。人手只够做一部分，你打算怎么安排？\n依据：申报材料、岗位需求与成果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，再安排剩下的工作",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "人才项目评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：资格评估仅引用头衔，没有验证岗位与实际成果。人手只够做一部分，你打算怎么安排？\n依据：申报材料、岗位需求与成果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，再安排剩下的工作",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级人才政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：资格评估仅引用头衔，没有验证岗位与实际成果。人手只够做一部分，你打算怎么安排？\n依据：申报材料、岗位需求与成果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，再安排剩下的工作",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国人才服务政策衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：资格评估仅引用头衔，没有验证岗位与实际成果。人手只够做一部分，你打算怎么安排？\n依据：申报材料、岗位需求与成果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，再安排剩下的工作",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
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
    "text": "按政策核实实际贡献与适用条件，保留公平评价程序，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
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
  "id": "org.F4.3.2",
  "title": "人才项目评估：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：资格评估仅引用头衔，没有验证岗位与实际成果。你准备怎么向对方说明情况？\n依据：申报材料、岗位需求与成果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "人才项目评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：资格评估仅引用头衔，没有验证岗位与实际成果。你准备怎么向对方说明情况？\n依据：申报材料、岗位需求与成果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，回头问问是否真的解决",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "人才项目评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：资格评估仅引用头衔，没有验证岗位与实际成果。你准备怎么向对方说明情况？\n依据：申报材料、岗位需求与成果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，回头问问是否真的解决",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级人才政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：资格评估仅引用头衔，没有验证岗位与实际成果。你准备怎么向对方说明情况？\n依据：申报材料、岗位需求与成果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，回头问问是否真的解决",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国人才服务政策衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：资格评估仅引用头衔，没有验证岗位与实际成果。你准备怎么向对方说明情况？\n依据：申报材料、岗位需求与成果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，回头问问是否真的解决",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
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
    "text": "按政策核实实际贡献与适用条件，保留公平评价程序，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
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
   "line": "org",
   "index": 3,
   "kind": 2,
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
  "id": "org.F4.3.3",
  "title": "人才项目评估：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：资格评估仅引用头衔，没有验证岗位与实际成果。工作卡在这里，等你拿主意。\n依据：申报材料、岗位需求与成果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "人才项目评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：资格评估仅引用头衔，没有验证岗位与实际成果。工作卡在这里，等你拿主意。\n依据：申报材料、岗位需求与成果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，把双方分歧说清楚",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "人才项目评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：资格评估仅引用头衔，没有验证岗位与实际成果。工作卡在这里，等你拿主意。\n依据：申报材料、岗位需求与成果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，把双方分歧说清楚",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级人才政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：资格评估仅引用头衔，没有验证岗位与实际成果。工作卡在这里，等你拿主意。\n依据：申报材料、岗位需求与成果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，把双方分歧说清楚",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国人才服务政策衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：资格评估仅引用头衔，没有验证岗位与实际成果。工作卡在这里，等你拿主意。\n依据：申报材料、岗位需求与成果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，把双方分歧说清楚",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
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
    "text": "按政策核实实际贡献与适用条件，保留公平评价程序，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "org.F4.3.4",
  "title": "人才项目评估：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：资格评估仅引用头衔，没有验证岗位与实际成果。这周还得说明情况，你准备怎么办？\n依据：申报材料、岗位需求与成果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "人才项目评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资格评估仅引用头衔，没有验证岗位与实际成果。这周还得说明情况，你准备怎么办？\n依据：申报材料、岗位需求与成果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，如实说明还没弄清的地方",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "人才项目评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资格评估仅引用头衔，没有验证岗位与实际成果。这周还得说明情况，你准备怎么办？\n依据：申报材料、岗位需求与成果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，如实说明还没弄清的地方",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级人才政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资格评估仅引用头衔，没有验证岗位与实际成果。这周还得说明情况，你准备怎么办？\n依据：申报材料、岗位需求与成果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，如实说明还没弄清的地方",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国人才服务政策衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：资格评估仅引用头衔，没有验证岗位与实际成果。这周还得说明情况，你准备怎么办？\n依据：申报材料、岗位需求与成果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，如实说明还没弄清的地方",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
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
    "text": "按政策核实实际贡献与适用条件，保留公平评价程序，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 4,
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
  "id": "org.F4.3.5",
  "title": "人才项目评估：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：资格评估仅引用头衔，没有验证岗位与实际成果。有人建议先算完成、以后再补，你会怎么选？\n依据：申报材料、岗位需求与成果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "人才项目评估：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：资格评估仅引用头衔，没有验证岗位与实际成果。有人建议先算完成、以后再补，你会怎么选？\n依据：申报材料、岗位需求与成果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，没做完就继续处理",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "人才项目评估：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：资格评估仅引用头衔，没有验证岗位与实际成果。有人建议先算完成、以后再补，你会怎么选？\n依据：申报材料、岗位需求与成果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，没做完就继续处理",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级人才政策评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：资格评估仅引用头衔，没有验证岗位与实际成果。有人建议先算完成、以后再补，你会怎么选？\n依据：申报材料、岗位需求与成果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，没做完就继续处理",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国人才服务政策衔接：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：资格评估仅引用头衔，没有验证岗位与实际成果。有人建议先算完成、以后再补，你会怎么选？\n依据：申报材料、岗位需求与成果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按政策核实实际贡献与适用条件，保留公平评价程序，没做完就继续处理",
     "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "申报材料、岗位需求与成果证明",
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
    "text": "按政策核实实际贡献与适用条件，保留公平评价程序，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验岗位和成果完整的申请；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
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
  "id": "org.F4.4.0",
  "title": "老干部待遇服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：移交记录未明确待遇接续和服务责任。这周就要答复，你准备怎么办？\n依据：待遇依据、移交凭证与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "老干部待遇服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：移交记录未明确待遇接续和服务责任。这周就要答复，你准备怎么办？\n依据：待遇依据、移交凭证与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "老干部待遇服务：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：移交记录未明确待遇接续和服务责任。这周就要答复，你准备怎么办？\n依据：待遇依据、移交凭证与服务反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级老干部服务监督：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：移交记录未明确待遇接续和服务责任。这周就要答复，你准备怎么办？\n依据：待遇依据、移交凭证与服务反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央老干部服务政策评估：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：移交记录未明确待遇接续和服务责任。这周就要答复，你准备怎么办？\n依据：待遇依据、移交凭证与服务反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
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
    "text": "核清接续责任与期间，按规定维持必要服务",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "org.F4.4.1",
  "title": "老干部待遇服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：移交记录未明确待遇接续和服务责任。人手只够做一部分，你打算怎么安排？\n依据：待遇依据、移交凭证与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "老干部待遇服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交记录未明确待遇接续和服务责任。人手只够做一部分，你打算怎么安排？\n依据：待遇依据、移交凭证与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，再安排剩下的工作",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "老干部待遇服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交记录未明确待遇接续和服务责任。人手只够做一部分，你打算怎么安排？\n依据：待遇依据、移交凭证与服务反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，再安排剩下的工作",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级老干部服务监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交记录未明确待遇接续和服务责任。人手只够做一部分，你打算怎么安排？\n依据：待遇依据、移交凭证与服务反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，再安排剩下的工作",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央老干部服务政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：移交记录未明确待遇接续和服务责任。人手只够做一部分，你打算怎么安排？\n依据：待遇依据、移交凭证与服务反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，再安排剩下的工作",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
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
    "text": "核清接续责任与期间，按规定维持必要服务，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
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
  "id": "org.F4.4.2",
  "title": "老干部待遇服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移交记录未明确待遇接续和服务责任。你准备怎么向对方说明情况？\n依据：待遇依据、移交凭证与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "老干部待遇服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移交记录未明确待遇接续和服务责任。你准备怎么向对方说明情况？\n依据：待遇依据、移交凭证与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，回头问问是否真的解决",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "老干部待遇服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移交记录未明确待遇接续和服务责任。你准备怎么向对方说明情况？\n依据：待遇依据、移交凭证与服务反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，回头问问是否真的解决",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级老干部服务监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：移交记录未明确待遇接续和服务责任。你准备怎么向对方说明情况？\n依据：待遇依据、移交凭证与服务反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，回头问问是否真的解决",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央老干部服务政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：移交记录未明确待遇接续和服务责任。你准备怎么向对方说明情况？\n依据：待遇依据、移交凭证与服务反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，回头问问是否真的解决",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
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
    "text": "核清接续责任与期间，按规定维持必要服务，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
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
   "line": "org",
   "index": 4,
   "kind": 2,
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
  "id": "org.F4.4.3",
  "title": "老干部待遇服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：移交记录未明确待遇接续和服务责任。工作卡在这里，等你拿主意。\n依据：待遇依据、移交凭证与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "老干部待遇服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交记录未明确待遇接续和服务责任。工作卡在这里，等你拿主意。\n依据：待遇依据、移交凭证与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，把双方分歧说清楚",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "老干部待遇服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交记录未明确待遇接续和服务责任。工作卡在这里，等你拿主意。\n依据：待遇依据、移交凭证与服务反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，把双方分歧说清楚",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级老干部服务监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交记录未明确待遇接续和服务责任。工作卡在这里，等你拿主意。\n依据：待遇依据、移交凭证与服务反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，把双方分歧说清楚",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央老干部服务政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：移交记录未明确待遇接续和服务责任。工作卡在这里，等你拿主意。\n依据：待遇依据、移交凭证与服务反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，把双方分歧说清楚",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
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
    "text": "核清接续责任与期间，按规定维持必要服务，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "org.F4.4.4",
  "title": "老干部待遇服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：移交记录未明确待遇接续和服务责任。这周还得说明情况，你准备怎么办？\n依据：待遇依据、移交凭证与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "老干部待遇服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交记录未明确待遇接续和服务责任。这周还得说明情况，你准备怎么办？\n依据：待遇依据、移交凭证与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，如实说明还没弄清的地方",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "老干部待遇服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交记录未明确待遇接续和服务责任。这周还得说明情况，你准备怎么办？\n依据：待遇依据、移交凭证与服务反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，如实说明还没弄清的地方",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级老干部服务监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交记录未明确待遇接续和服务责任。这周还得说明情况，你准备怎么办？\n依据：待遇依据、移交凭证与服务反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，如实说明还没弄清的地方",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央老干部服务政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：移交记录未明确待遇接续和服务责任。这周还得说明情况，你准备怎么办？\n依据：待遇依据、移交凭证与服务反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，如实说明还没弄清的地方",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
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
    "text": "核清接续责任与期间，按规定维持必要服务，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 4,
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
  "id": "org.F4.4.5",
  "title": "老干部待遇服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：移交记录未明确待遇接续和服务责任。有人建议先算完成、以后再补，你会怎么选？\n依据：待遇依据、移交凭证与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "老干部待遇服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：移交记录未明确待遇接续和服务责任。有人建议先算完成、以后再补，你会怎么选？\n依据：待遇依据、移交凭证与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，没做完就继续处理",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "老干部待遇服务：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：移交记录未明确待遇接续和服务责任。有人建议先算完成、以后再补，你会怎么选？\n依据：待遇依据、移交凭证与服务反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，没做完就继续处理",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级老干部服务监督：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：移交记录未明确待遇接续和服务责任。有人建议先算完成、以后再补，你会怎么选？\n依据：待遇依据、移交凭证与服务反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，没做完就继续处理",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央老干部服务政策评估：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：移交记录未明确待遇接续和服务责任。有人建议先算完成、以后再补，你会怎么选？\n依据：待遇依据、移交凭证与服务反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清接续责任与期间，按规定维持必要服务，没做完就继续处理",
     "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "待遇依据、移交凭证与服务反馈",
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
    "text": "核清接续责任与期间，按规定维持必要服务，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接续资料和责任无争议的服务；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "org",
  "ownerLine": "org",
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
  "id": "prop.F4.2.0",
  "title": "文艺扶持评估：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：成果申报只有预告，没有证明作品完成和服务效果。这周就要答复，你准备怎么办？\n依据：扶持条件、作品资料与展演记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "文艺扶持评估：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：成果申报只有预告，没有证明作品完成和服务效果。这周就要答复，你准备怎么办？\n依据：扶持条件、作品资料与展演记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "文艺扶持评估：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：成果申报只有预告，没有证明作品完成和服务效果。这周就要答复，你准备怎么办？\n依据：扶持条件、作品资料与展演记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级文艺扶持计划：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：成果申报只有预告，没有证明作品完成和服务效果。这周就要答复，你准备怎么办？\n依据：扶持条件、作品资料与展演记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家文艺扶持项目标准：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：成果申报只有预告，没有证明作品完成和服务效果。这周就要答复，你准备怎么办？\n依据：扶持条件、作品资料与展演记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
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
    "text": "分开计划和已完成成果，按规则核实扶持条件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 0,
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
  "id": "prop.F4.2.1",
  "title": "文艺扶持评估：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：成果申报只有预告，没有证明作品完成和服务效果。人手只够做一部分，你打算怎么安排？\n依据：扶持条件、作品资料与展演记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "文艺扶持评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：成果申报只有预告，没有证明作品完成和服务效果。人手只够做一部分，你打算怎么安排？\n依据：扶持条件、作品资料与展演记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，再安排剩下的工作",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "文艺扶持评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：成果申报只有预告，没有证明作品完成和服务效果。人手只够做一部分，你打算怎么安排？\n依据：扶持条件、作品资料与展演记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，再安排剩下的工作",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级文艺扶持计划：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：成果申报只有预告，没有证明作品完成和服务效果。人手只够做一部分，你打算怎么安排？\n依据：扶持条件、作品资料与展演记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，再安排剩下的工作",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "国家文艺扶持项目标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：成果申报只有预告，没有证明作品完成和服务效果。人手只够做一部分，你打算怎么安排？\n依据：扶持条件、作品资料与展演记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，再安排剩下的工作",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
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
    "text": "分开计划和已完成成果，按规则核实扶持条件，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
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
  "id": "prop.F4.2.3",
  "title": "文艺扶持评估：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：成果申报只有预告，没有证明作品完成和服务效果。工作卡在这里，等你拿主意。\n依据：扶持条件、作品资料与展演记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "文艺扶持评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：成果申报只有预告，没有证明作品完成和服务效果。工作卡在这里，等你拿主意。\n依据：扶持条件、作品资料与展演记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，把双方分歧说清楚",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "文艺扶持评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：成果申报只有预告，没有证明作品完成和服务效果。工作卡在这里，等你拿主意。\n依据：扶持条件、作品资料与展演记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，把双方分歧说清楚",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级文艺扶持计划：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：成果申报只有预告，没有证明作品完成和服务效果。工作卡在这里，等你拿主意。\n依据：扶持条件、作品资料与展演记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，把双方分歧说清楚",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "国家文艺扶持项目标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：成果申报只有预告，没有证明作品完成和服务效果。工作卡在这里，等你拿主意。\n依据：扶持条件、作品资料与展演记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，把双方分歧说清楚",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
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
    "text": "分开计划和已完成成果，按规则核实扶持条件，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "prop.F4.2.4",
  "title": "文艺扶持评估：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：成果申报只有预告，没有证明作品完成和服务效果。这周还得说明情况，你准备怎么办？\n依据：扶持条件、作品资料与展演记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "文艺扶持评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：成果申报只有预告，没有证明作品完成和服务效果。这周还得说明情况，你准备怎么办？\n依据：扶持条件、作品资料与展演记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，如实说明还没弄清的地方",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "文艺扶持评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：成果申报只有预告，没有证明作品完成和服务效果。这周还得说明情况，你准备怎么办？\n依据：扶持条件、作品资料与展演记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，如实说明还没弄清的地方",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级文艺扶持计划：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：成果申报只有预告，没有证明作品完成和服务效果。这周还得说明情况，你准备怎么办？\n依据：扶持条件、作品资料与展演记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，如实说明还没弄清的地方",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "国家文艺扶持项目标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：成果申报只有预告，没有证明作品完成和服务效果。这周还得说明情况，你准备怎么办？\n依据：扶持条件、作品资料与展演记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，如实说明还没弄清的地方",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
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
    "text": "分开计划和已完成成果，按规则核实扶持条件，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "prop.F4.2.5",
  "title": "文艺扶持评估：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：成果申报只有预告，没有证明作品完成和服务效果。有人建议先算完成、以后再补，你会怎么选？\n依据：扶持条件、作品资料与展演记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "文艺扶持评估：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：成果申报只有预告，没有证明作品完成和服务效果。有人建议先算完成、以后再补，你会怎么选？\n依据：扶持条件、作品资料与展演记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，没做完就继续处理",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "文艺扶持评估：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：成果申报只有预告，没有证明作品完成和服务效果。有人建议先算完成、以后再补，你会怎么选？\n依据：扶持条件、作品资料与展演记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，没做完就继续处理",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级文艺扶持计划：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：成果申报只有预告，没有证明作品完成和服务效果。有人建议先算完成、以后再补，你会怎么选？\n依据：扶持条件、作品资料与展演记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，没做完就继续处理",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "国家文艺扶持项目标准：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：成果申报只有预告，没有证明作品完成和服务效果。有人建议先算完成、以后再补，你会怎么选？\n依据：扶持条件、作品资料与展演记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，没做完就继续处理",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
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
    "text": "分开计划和已完成成果，按规则核实扶持条件，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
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
  "id": "prop.F4.5.0",
  "title": "文明创建评估：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：材料把设置标志算成服务改善，群众体验没有核实。这周就要答复，你准备怎么办？\n依据：服务标准、使用记录与公众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "文明创建评估：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：材料把设置标志算成服务改善，群众体验没有核实。这周就要答复，你准备怎么办？\n依据：服务标准、使用记录与公众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "文明创建评估：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：材料把设置标志算成服务改善，群众体验没有核实。这周就要答复，你准备怎么办？\n依据：服务标准、使用记录与公众反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省公共文明服务评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：材料把设置标志算成服务改善，群众体验没有核实。这周就要答复，你准备怎么办？\n依据：服务标准、使用记录与公众反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国文明服务评价标准：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：材料把设置标志算成服务改善，群众体验没有核实。这周就要答复，你准备怎么办？\n依据：服务标准、使用记录与公众反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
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
    "text": "评价真实服务效果，不以展示材料替代使用条件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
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
   "index": 5,
   "kind": 0,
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
  "id": "prop.F4.5.1",
  "title": "文明创建评估：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：材料把设置标志算成服务改善，群众体验没有核实。人手只够做一部分，你打算怎么安排？\n依据：服务标准、使用记录与公众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "文明创建评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：材料把设置标志算成服务改善，群众体验没有核实。人手只够做一部分，你打算怎么安排？\n依据：服务标准、使用记录与公众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，再安排剩下的工作",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "文明创建评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：材料把设置标志算成服务改善，群众体验没有核实。人手只够做一部分，你打算怎么安排？\n依据：服务标准、使用记录与公众反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，再安排剩下的工作",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省公共文明服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：材料把设置标志算成服务改善，群众体验没有核实。人手只够做一部分，你打算怎么安排？\n依据：服务标准、使用记录与公众反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，再安排剩下的工作",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国文明服务评价标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：材料把设置标志算成服务改善，群众体验没有核实。人手只够做一部分，你打算怎么安排？\n依据：服务标准、使用记录与公众反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，再安排剩下的工作",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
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
    "text": "评价真实服务效果，不以展示材料替代使用条件，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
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
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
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
  "id": "prop.F4.5.3",
  "title": "文明创建评估：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：材料把设置标志算成服务改善，群众体验没有核实。工作卡在这里，等你拿主意。\n依据：服务标准、使用记录与公众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "文明创建评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：材料把设置标志算成服务改善，群众体验没有核实。工作卡在这里，等你拿主意。\n依据：服务标准、使用记录与公众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，把双方分歧说清楚",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "文明创建评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：材料把设置标志算成服务改善，群众体验没有核实。工作卡在这里，等你拿主意。\n依据：服务标准、使用记录与公众反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，把双方分歧说清楚",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省公共文明服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：材料把设置标志算成服务改善，群众体验没有核实。工作卡在这里，等你拿主意。\n依据：服务标准、使用记录与公众反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，把双方分歧说清楚",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国文明服务评价标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：材料把设置标志算成服务改善，群众体验没有核实。工作卡在这里，等你拿主意。\n依据：服务标准、使用记录与公众反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，把双方分歧说清楚",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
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
    "text": "评价真实服务效果，不以展示材料替代使用条件，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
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
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "prop.F4.5.4",
  "title": "文明创建评估：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：材料把设置标志算成服务改善，群众体验没有核实。这周还得说明情况，你准备怎么办？\n依据：服务标准、使用记录与公众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "文明创建评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：材料把设置标志算成服务改善，群众体验没有核实。这周还得说明情况，你准备怎么办？\n依据：服务标准、使用记录与公众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，如实说明还没弄清的地方",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "文明创建评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：材料把设置标志算成服务改善，群众体验没有核实。这周还得说明情况，你准备怎么办？\n依据：服务标准、使用记录与公众反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，如实说明还没弄清的地方",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省公共文明服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：材料把设置标志算成服务改善，群众体验没有核实。这周还得说明情况，你准备怎么办？\n依据：服务标准、使用记录与公众反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，如实说明还没弄清的地方",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国文明服务评价标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：材料把设置标志算成服务改善，群众体验没有核实。这周还得说明情况，你准备怎么办？\n依据：服务标准、使用记录与公众反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，如实说明还没弄清的地方",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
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
    "text": "评价真实服务效果，不以展示材料替代使用条件，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "prop.F4.5.5",
  "title": "文明创建评估：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：材料把设置标志算成服务改善，群众体验没有核实。有人建议先算完成、以后再补，你会怎么选？\n依据：服务标准、使用记录与公众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "文明创建评估：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：材料把设置标志算成服务改善，群众体验没有核实。有人建议先算完成、以后再补，你会怎么选？\n依据：服务标准、使用记录与公众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，没做完就继续处理",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "文明创建评估：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：材料把设置标志算成服务改善，群众体验没有核实。有人建议先算完成、以后再补，你会怎么选？\n依据：服务标准、使用记录与公众反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，没做完就继续处理",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省公共文明服务评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：材料把设置标志算成服务改善，群众体验没有核实。有人建议先算完成、以后再补，你会怎么选？\n依据：服务标准、使用记录与公众反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，没做完就继续处理",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国文明服务评价标准：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：材料把设置标志算成服务改善，群众体验没有核实。有人建议先算完成、以后再补，你会怎么选？\n依据：服务标准、使用记录与公众反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，没做完就继续处理",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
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
    "text": "评价真实服务效果，不以展示材料替代使用条件，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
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
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "prop",
  "ownerLine": "prop",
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
  "id": "united.F4.0.0",
  "title": "民族团结服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：服务项目没有核实实际覆盖，重复活动被算作新增受益。这周就要答复，你准备怎么办？\n依据：服务方案、参与记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "民族团结服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：服务项目没有核实实际覆盖，重复活动被算作新增受益。这周就要答复，你准备怎么办？\n依据：服务方案、参与记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民族团结服务：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：服务项目没有核实实际覆盖，重复活动被算作新增受益。这周就要答复，你准备怎么办？\n依据：服务方案、参与记录与受益反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域民族事务服务评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：服务项目没有核实实际覆盖，重复活动被算作新增受益。这周就要答复，你准备怎么办？\n依据：服务方案、参与记录与受益反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国民族事务政策协调：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：服务项目没有核实实际覆盖，重复活动被算作新增受益。这周就要答复，你准备怎么办？\n依据：服务方案、参与记录与受益反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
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
    "text": "核实覆盖与效果，按职责衔接权益保障和服务",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  ]
 },
 {
  "id": "united.F4.0.1",
  "title": "民族团结服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。人手只够做一部分，你打算怎么安排？\n依据：服务方案、参与记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "民族团结服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。人手只够做一部分，你打算怎么安排？\n依据：服务方案、参与记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，再安排剩下的工作",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民族团结服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。人手只够做一部分，你打算怎么安排？\n依据：服务方案、参与记录与受益反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，再安排剩下的工作",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域民族事务服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。人手只够做一部分，你打算怎么安排？\n依据：服务方案、参与记录与受益反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，再安排剩下的工作",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国民族事务政策协调：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。人手只够做一部分，你打算怎么安排？\n依据：服务方案、参与记录与受益反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，再安排剩下的工作",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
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
    "text": "核实覆盖与效果，按职责衔接权益保障和服务，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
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
  "id": "united.F4.0.2",
  "title": "民族团结服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。你准备怎么向对方说明情况？\n依据：服务方案、参与记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "民族团结服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。你准备怎么向对方说明情况？\n依据：服务方案、参与记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，回头问问是否真的解决",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "民族团结服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。你准备怎么向对方说明情况？\n依据：服务方案、参与记录与受益反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，回头问问是否真的解决",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域民族事务服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。你准备怎么向对方说明情况？\n依据：服务方案、参与记录与受益反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，回头问问是否真的解决",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国民族事务政策协调：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。你准备怎么向对方说明情况？\n依据：服务方案、参与记录与受益反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，回头问问是否真的解决",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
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
    "text": "核实覆盖与效果，按职责衔接权益保障和服务，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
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
   "line": "united",
   "index": 0,
   "kind": 2,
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
  ]
 },
 {
  "id": "united.F4.0.3",
  "title": "民族团结服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：服务项目没有核实实际覆盖，重复活动被算作新增受益。工作卡在这里，等你拿主意。\n依据：服务方案、参与记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "民族团结服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务项目没有核实实际覆盖，重复活动被算作新增受益。工作卡在这里，等你拿主意。\n依据：服务方案、参与记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，把双方分歧说清楚",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "民族团结服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务项目没有核实实际覆盖，重复活动被算作新增受益。工作卡在这里，等你拿主意。\n依据：服务方案、参与记录与受益反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，把双方分歧说清楚",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域民族事务服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务项目没有核实实际覆盖，重复活动被算作新增受益。工作卡在这里，等你拿主意。\n依据：服务方案、参与记录与受益反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，把双方分歧说清楚",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国民族事务政策协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：服务项目没有核实实际覆盖，重复活动被算作新增受益。工作卡在这里，等你拿主意。\n依据：服务方案、参与记录与受益反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，把双方分歧说清楚",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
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
    "text": "核实覆盖与效果，按职责衔接权益保障和服务，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "united.F4.0.4",
  "title": "民族团结服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：服务项目没有核实实际覆盖，重复活动被算作新增受益。这周还得说明情况，你准备怎么办？\n依据：服务方案、参与记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "民族团结服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务项目没有核实实际覆盖，重复活动被算作新增受益。这周还得说明情况，你准备怎么办？\n依据：服务方案、参与记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，如实说明还没弄清的地方",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "民族团结服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务项目没有核实实际覆盖，重复活动被算作新增受益。这周还得说明情况，你准备怎么办？\n依据：服务方案、参与记录与受益反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，如实说明还没弄清的地方",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域民族事务服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务项目没有核实实际覆盖，重复活动被算作新增受益。这周还得说明情况，你准备怎么办？\n依据：服务方案、参与记录与受益反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，如实说明还没弄清的地方",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国民族事务政策协调：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：服务项目没有核实实际覆盖，重复活动被算作新增受益。这周还得说明情况，你准备怎么办？\n依据：服务方案、参与记录与受益反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，如实说明还没弄清的地方",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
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
    "text": "核实覆盖与效果，按职责衔接权益保障和服务，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 4,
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
  ]
 },
 {
  "id": "united.F4.0.5",
  "title": "民族团结服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。有人建议先算完成、以后再补，你会怎么选？\n依据：服务方案、参与记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "民族团结服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。有人建议先算完成、以后再补，你会怎么选？\n依据：服务方案、参与记录与受益反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，没做完就继续处理",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "民族团结服务：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。有人建议先算完成、以后再补，你会怎么选？\n依据：服务方案、参与记录与受益反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，没做完就继续处理",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域民族事务服务评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。有人建议先算完成、以后再补，你会怎么选？\n依据：服务方案、参与记录与受益反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，没做完就继续处理",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国民族事务政策协调：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：服务项目没有核实实际覆盖，重复活动被算作新增受益。有人建议先算完成、以后再补，你会怎么选？\n依据：服务方案、参与记录与受益反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实覆盖与效果，按职责衔接权益保障和服务，没做完就继续处理",
     "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务方案、参与记录与受益反馈",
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
    "text": "核实覆盖与效果，按职责衔接权益保障和服务，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录与反馈完整的服务；剩下的约好谁来做、什么时候做",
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
   "index": 0,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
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
  "id": "united.F4.2.0",
  "title": "各界人士联络：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：意见摘要遗漏了关键不同意见，记录未获核对。这周就要答复，你准备怎么办？\n依据：原始意见、摘要版本与核对记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "各界人士联络：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：意见摘要遗漏了关键不同意见，记录未获核对。这周就要答复，你准备怎么办？\n依据：原始意见、摘要版本与核对记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "各界人士联络：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：意见摘要遗漏了关键不同意见，记录未获核对。这周就要答复，你准备怎么办？\n依据：原始意见、摘要版本与核对记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级各界人士服务：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：意见摘要遗漏了关键不同意见，记录未获核对。这周就要答复，你准备怎么办？\n依据：原始意见、摘要版本与核对记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国各界人士政策协商：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：意见摘要遗漏了关键不同意见，记录未获核对。这周就要答复，你准备怎么办？\n依据：原始意见、摘要版本与核对记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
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
    "text": "如实呈现各方意见，保留不同意见与回应责任",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  ]
 },
 {
  "id": "united.F4.2.1",
  "title": "各界人士联络：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：意见摘要遗漏了关键不同意见，记录未获核对。人手只够做一部分，你打算怎么安排？\n依据：原始意见、摘要版本与核对记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "各界人士联络：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：意见摘要遗漏了关键不同意见，记录未获核对。人手只够做一部分，你打算怎么安排？\n依据：原始意见、摘要版本与核对记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，再安排剩下的工作",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "各界人士联络：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：意见摘要遗漏了关键不同意见，记录未获核对。人手只够做一部分，你打算怎么安排？\n依据：原始意见、摘要版本与核对记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，再安排剩下的工作",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级各界人士服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：意见摘要遗漏了关键不同意见，记录未获核对。人手只够做一部分，你打算怎么安排？\n依据：原始意见、摘要版本与核对记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，再安排剩下的工作",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国各界人士政策协商：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：意见摘要遗漏了关键不同意见，记录未获核对。人手只够做一部分，你打算怎么安排？\n依据：原始意见、摘要版本与核对记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，再安排剩下的工作",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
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
    "text": "如实呈现各方意见，保留不同意见与回应责任，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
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
  "id": "united.F4.2.3",
  "title": "各界人士联络：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：意见摘要遗漏了关键不同意见，记录未获核对。工作卡在这里，等你拿主意。\n依据：原始意见、摘要版本与核对记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "各界人士联络：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：意见摘要遗漏了关键不同意见，记录未获核对。工作卡在这里，等你拿主意。\n依据：原始意见、摘要版本与核对记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，把双方分歧说清楚",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "各界人士联络：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：意见摘要遗漏了关键不同意见，记录未获核对。工作卡在这里，等你拿主意。\n依据：原始意见、摘要版本与核对记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，把双方分歧说清楚",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级各界人士服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：意见摘要遗漏了关键不同意见，记录未获核对。工作卡在这里，等你拿主意。\n依据：原始意见、摘要版本与核对记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，把双方分歧说清楚",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国各界人士政策协商：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：意见摘要遗漏了关键不同意见，记录未获核对。工作卡在这里，等你拿主意。\n依据：原始意见、摘要版本与核对记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，把双方分歧说清楚",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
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
    "text": "如实呈现各方意见，保留不同意见与回应责任，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "united.F4.2.4",
  "title": "各界人士联络：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：意见摘要遗漏了关键不同意见，记录未获核对。这周还得说明情况，你准备怎么办？\n依据：原始意见、摘要版本与核对记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "各界人士联络：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：意见摘要遗漏了关键不同意见，记录未获核对。这周还得说明情况，你准备怎么办？\n依据：原始意见、摘要版本与核对记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，如实说明还没弄清的地方",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "各界人士联络：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：意见摘要遗漏了关键不同意见，记录未获核对。这周还得说明情况，你准备怎么办？\n依据：原始意见、摘要版本与核对记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，如实说明还没弄清的地方",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级各界人士服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：意见摘要遗漏了关键不同意见，记录未获核对。这周还得说明情况，你准备怎么办？\n依据：原始意见、摘要版本与核对记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，如实说明还没弄清的地方",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国各界人士政策协商：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：意见摘要遗漏了关键不同意见，记录未获核对。这周还得说明情况，你准备怎么办？\n依据：原始意见、摘要版本与核对记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，如实说明还没弄清的地方",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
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
    "text": "如实呈现各方意见，保留不同意见与回应责任，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 4,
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
  ]
 },
 {
  "id": "united.F4.2.5",
  "title": "各界人士联络：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：意见摘要遗漏了关键不同意见，记录未获核对。有人建议先算完成、以后再补，你会怎么选？\n依据：原始意见、摘要版本与核对记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "各界人士联络：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：意见摘要遗漏了关键不同意见，记录未获核对。有人建议先算完成、以后再补，你会怎么选？\n依据：原始意见、摘要版本与核对记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，没做完就继续处理",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "各界人士联络：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：意见摘要遗漏了关键不同意见，记录未获核对。有人建议先算完成、以后再补，你会怎么选？\n依据：原始意见、摘要版本与核对记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，没做完就继续处理",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级各界人士服务：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：意见摘要遗漏了关键不同意见，记录未获核对。有人建议先算完成、以后再补，你会怎么选？\n依据：原始意见、摘要版本与核对记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，没做完就继续处理",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国各界人士政策协商：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：意见摘要遗漏了关键不同意见，记录未获核对。有人建议先算完成、以后再补，你会怎么选？\n依据：原始意见、摘要版本与核对记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，没做完就继续处理",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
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
    "text": "如实呈现各方意见，保留不同意见与回应责任，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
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
  "id": "united.F4.3.0",
  "title": "民营经济联络：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：联络意见把政策诉求直接写成已获承诺。这周就要答复，你准备怎么办？\n依据：企业反馈、政策依据与协商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "民营经济联络：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：联络意见把政策诉求直接写成已获承诺。这周就要答复，你准备怎么办？\n依据：企业反馈、政策依据与协商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民营经济联络：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：联络意见把政策诉求直接写成已获承诺。这周就要答复，你准备怎么办？\n依据：企业反馈、政策依据与协商记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省民营经济政策协商：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：联络意见把政策诉求直接写成已获承诺。这周就要答复，你准备怎么办？\n依据：企业反馈、政策依据与协商记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国民营经济服务政策评估：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：联络意见把政策诉求直接写成已获承诺。这周就要答复，你准备怎么办？\n依据：企业反馈、政策依据与协商记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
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
    "text": "分开诉求和有效政策，专业决定交主管机关依法办理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  ]
 },
 {
  "id": "united.F4.3.1",
  "title": "民营经济联络：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：联络意见把政策诉求直接写成已获承诺。人手只够做一部分，你打算怎么安排？\n依据：企业反馈、政策依据与协商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "民营经济联络：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：联络意见把政策诉求直接写成已获承诺。人手只够做一部分，你打算怎么安排？\n依据：企业反馈、政策依据与协商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，再安排剩下的工作",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民营经济联络：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：联络意见把政策诉求直接写成已获承诺。人手只够做一部分，你打算怎么安排？\n依据：企业反馈、政策依据与协商记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，再安排剩下的工作",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省民营经济政策协商：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：联络意见把政策诉求直接写成已获承诺。人手只够做一部分，你打算怎么安排？\n依据：企业反馈、政策依据与协商记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，再安排剩下的工作",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国民营经济服务政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：联络意见把政策诉求直接写成已获承诺。人手只够做一部分，你打算怎么安排？\n依据：企业反馈、政策依据与协商记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，再安排剩下的工作",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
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
    "text": "分开诉求和有效政策，专业决定交主管机关依法办理，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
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
  "id": "united.F4.3.3",
  "title": "民营经济联络：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：联络意见把政策诉求直接写成已获承诺。工作卡在这里，等你拿主意。\n依据：企业反馈、政策依据与协商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "民营经济联络：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：联络意见把政策诉求直接写成已获承诺。工作卡在这里，等你拿主意。\n依据：企业反馈、政策依据与协商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，把双方分歧说清楚",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "民营经济联络：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：联络意见把政策诉求直接写成已获承诺。工作卡在这里，等你拿主意。\n依据：企业反馈、政策依据与协商记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，把双方分歧说清楚",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省民营经济政策协商：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：联络意见把政策诉求直接写成已获承诺。工作卡在这里，等你拿主意。\n依据：企业反馈、政策依据与协商记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，把双方分歧说清楚",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国民营经济服务政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：联络意见把政策诉求直接写成已获承诺。工作卡在这里，等你拿主意。\n依据：企业反馈、政策依据与协商记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，把双方分歧说清楚",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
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
    "text": "分开诉求和有效政策，专业决定交主管机关依法办理，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "united.F4.3.4",
  "title": "民营经济联络：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：联络意见把政策诉求直接写成已获承诺。这周还得说明情况，你准备怎么办？\n依据：企业反馈、政策依据与协商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "民营经济联络：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：联络意见把政策诉求直接写成已获承诺。这周还得说明情况，你准备怎么办？\n依据：企业反馈、政策依据与协商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，如实说明还没弄清的地方",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "民营经济联络：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：联络意见把政策诉求直接写成已获承诺。这周还得说明情况，你准备怎么办？\n依据：企业反馈、政策依据与协商记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，如实说明还没弄清的地方",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省民营经济政策协商：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：联络意见把政策诉求直接写成已获承诺。这周还得说明情况，你准备怎么办？\n依据：企业反馈、政策依据与协商记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，如实说明还没弄清的地方",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国民营经济服务政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：联络意见把政策诉求直接写成已获承诺。这周还得说明情况，你准备怎么办？\n依据：企业反馈、政策依据与协商记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，如实说明还没弄清的地方",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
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
    "text": "分开诉求和有效政策，专业决定交主管机关依法办理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 4,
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
  ]
 },
 {
  "id": "united.F4.3.5",
  "title": "民营经济联络：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：联络意见把政策诉求直接写成已获承诺。有人建议先算完成、以后再补，你会怎么选？\n依据：企业反馈、政策依据与协商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "民营经济联络：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：联络意见把政策诉求直接写成已获承诺。有人建议先算完成、以后再补，你会怎么选？\n依据：企业反馈、政策依据与协商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，没做完就继续处理",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "民营经济联络：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：联络意见把政策诉求直接写成已获承诺。有人建议先算完成、以后再补，你会怎么选？\n依据：企业反馈、政策依据与协商记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，没做完就继续处理",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省民营经济政策协商：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：联络意见把政策诉求直接写成已获承诺。有人建议先算完成、以后再补，你会怎么选？\n依据：企业反馈、政策依据与协商记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，没做完就继续处理",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国民营经济服务政策评估：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：联络意见把政策诉求直接写成已获承诺。有人建议先算完成、以后再补，你会怎么选？\n依据：企业反馈、政策依据与协商记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，没做完就继续处理",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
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
    "text": "分开诉求和有效政策，专业决定交主管机关依法办理，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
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
  "id": "united.F4.4.0",
  "title": "新社会阶层服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：联系覆盖数包含过期信息，实际服务渠道未验证。这周就要答复，你准备怎么办？\n依据：联络名册、有效渠道与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "新社会阶层服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：联系覆盖数包含过期信息，实际服务渠道未验证。这周就要答复，你准备怎么办？\n依据：联络名册、有效渠道与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "新社会阶层服务：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：联系覆盖数包含过期信息，实际服务渠道未验证。这周就要答复，你准备怎么办？\n依据：联络名册、有效渠道与服务反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域新阶层服务评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：联系覆盖数包含过期信息，实际服务渠道未验证。这周就要答复，你准备怎么办？\n依据：联络名册、有效渠道与服务反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国新阶层联络机制：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：联系覆盖数包含过期信息，实际服务渠道未验证。这周就要答复，你准备怎么办？\n依据：联络名册、有效渠道与服务反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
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
    "text": "核实有效联系和服务效果，依法保护个人信息",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  ]
 },
 {
  "id": "united.F4.4.1",
  "title": "新社会阶层服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：联系覆盖数包含过期信息，实际服务渠道未验证。人手只够做一部分，你打算怎么安排？\n依据：联络名册、有效渠道与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "新社会阶层服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：联系覆盖数包含过期信息，实际服务渠道未验证。人手只够做一部分，你打算怎么安排？\n依据：联络名册、有效渠道与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，再安排剩下的工作",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "新社会阶层服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：联系覆盖数包含过期信息，实际服务渠道未验证。人手只够做一部分，你打算怎么安排？\n依据：联络名册、有效渠道与服务反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，再安排剩下的工作",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域新阶层服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：联系覆盖数包含过期信息，实际服务渠道未验证。人手只够做一部分，你打算怎么安排？\n依据：联络名册、有效渠道与服务反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，再安排剩下的工作",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国新阶层联络机制：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：联系覆盖数包含过期信息，实际服务渠道未验证。人手只够做一部分，你打算怎么安排？\n依据：联络名册、有效渠道与服务反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，再安排剩下的工作",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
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
    "text": "核实有效联系和服务效果，依法保护个人信息，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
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
  "id": "united.F4.4.3",
  "title": "新社会阶层服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：联系覆盖数包含过期信息，实际服务渠道未验证。工作卡在这里，等你拿主意。\n依据：联络名册、有效渠道与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "新社会阶层服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：联系覆盖数包含过期信息，实际服务渠道未验证。工作卡在这里，等你拿主意。\n依据：联络名册、有效渠道与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，把双方分歧说清楚",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "新社会阶层服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：联系覆盖数包含过期信息，实际服务渠道未验证。工作卡在这里，等你拿主意。\n依据：联络名册、有效渠道与服务反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，把双方分歧说清楚",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域新阶层服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：联系覆盖数包含过期信息，实际服务渠道未验证。工作卡在这里，等你拿主意。\n依据：联络名册、有效渠道与服务反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，把双方分歧说清楚",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国新阶层联络机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：联系覆盖数包含过期信息，实际服务渠道未验证。工作卡在这里，等你拿主意。\n依据：联络名册、有效渠道与服务反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，把双方分歧说清楚",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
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
    "text": "核实有效联系和服务效果，依法保护个人信息，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "united.F4.4.4",
  "title": "新社会阶层服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：联系覆盖数包含过期信息，实际服务渠道未验证。这周还得说明情况，你准备怎么办？\n依据：联络名册、有效渠道与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "新社会阶层服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：联系覆盖数包含过期信息，实际服务渠道未验证。这周还得说明情况，你准备怎么办？\n依据：联络名册、有效渠道与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，如实说明还没弄清的地方",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "新社会阶层服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：联系覆盖数包含过期信息，实际服务渠道未验证。这周还得说明情况，你准备怎么办？\n依据：联络名册、有效渠道与服务反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，如实说明还没弄清的地方",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域新阶层服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：联系覆盖数包含过期信息，实际服务渠道未验证。这周还得说明情况，你准备怎么办？\n依据：联络名册、有效渠道与服务反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，如实说明还没弄清的地方",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国新阶层联络机制：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：联系覆盖数包含过期信息，实际服务渠道未验证。这周还得说明情况，你准备怎么办？\n依据：联络名册、有效渠道与服务反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，如实说明还没弄清的地方",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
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
    "text": "核实有效联系和服务效果，依法保护个人信息，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 4,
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
  ]
 },
 {
  "id": "united.F4.4.5",
  "title": "新社会阶层服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：联系覆盖数包含过期信息，实际服务渠道未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：联络名册、有效渠道与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "新社会阶层服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：联系覆盖数包含过期信息，实际服务渠道未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：联络名册、有效渠道与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，没做完就继续处理",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "新社会阶层服务：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：联系覆盖数包含过期信息，实际服务渠道未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：联络名册、有效渠道与服务反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，没做完就继续处理",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域新阶层服务评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：联系覆盖数包含过期信息，实际服务渠道未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：联络名册、有效渠道与服务反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，没做完就继续处理",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国新阶层联络机制：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：联系覆盖数包含过期信息，实际服务渠道未验证。有人建议先算完成、以后再补，你会怎么选？\n依据：联络名册、有效渠道与服务反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，没做完就继续处理",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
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
    "text": "核实有效联系和服务效果，依法保护个人信息，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "united",
  "ownerLine": "united",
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
  "id": "policy.F4.0.0",
  "title": "政策调研样本：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：样本只覆盖响应最快的单位，结论未说明代表性。这周就要答复，你准备怎么办？\n依据：样本设计、访谈记录与覆盖范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政策调研样本：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：样本只覆盖响应最快的单位，结论未说明代表性。这周就要答复，你准备怎么办？\n依据：样本设计、访谈记录与覆盖范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政策调研样本：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：样本只覆盖响应最快的单位，结论未说明代表性。这周就要答复，你准备怎么办？\n依据：样本设计、访谈记录与覆盖范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级政策调研评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：样本只覆盖响应最快的单位，结论未说明代表性。这周就要答复，你准备怎么办？\n依据：样本设计、访谈记录与覆盖范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国政策调研方法评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：样本只覆盖响应最快的单位，结论未说明代表性。这周就要答复，你准备怎么办？\n依据：样本设计、访谈记录与覆盖范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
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
    "text": "补核遗漏类型，清楚标明结论适用范围",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 0,
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  "id": "policy.F4.0.1",
  "title": "政策调研样本：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：样本只覆盖响应最快的单位，结论未说明代表性。人手只够做一部分，你打算怎么安排？\n依据：样本设计、访谈记录与覆盖范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政策调研样本：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：样本只覆盖响应最快的单位，结论未说明代表性。人手只够做一部分，你打算怎么安排？\n依据：样本设计、访谈记录与覆盖范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，再安排剩下的工作",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政策调研样本：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：样本只覆盖响应最快的单位，结论未说明代表性。人手只够做一部分，你打算怎么安排？\n依据：样本设计、访谈记录与覆盖范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，再安排剩下的工作",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级政策调研评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：样本只覆盖响应最快的单位，结论未说明代表性。人手只够做一部分，你打算怎么安排？\n依据：样本设计、访谈记录与覆盖范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，再安排剩下的工作",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国政策调研方法评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：样本只覆盖响应最快的单位，结论未说明代表性。人手只够做一部分，你打算怎么安排？\n依据：样本设计、访谈记录与覆盖范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，再安排剩下的工作",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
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
    "text": "补核遗漏类型，清楚标明结论适用范围，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 0,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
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
  "id": "policy.F4.0.2",
  "title": "政策调研样本：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：样本只覆盖响应最快的单位，结论未说明代表性。你准备怎么向对方说明情况？\n依据：样本设计、访谈记录与覆盖范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "政策调研样本：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：样本只覆盖响应最快的单位，结论未说明代表性。你准备怎么向对方说明情况？\n依据：样本设计、访谈记录与覆盖范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，回头问问是否真的解决",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "政策调研样本：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：样本只覆盖响应最快的单位，结论未说明代表性。你准备怎么向对方说明情况？\n依据：样本设计、访谈记录与覆盖范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，回头问问是否真的解决",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级政策调研评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：样本只覆盖响应最快的单位，结论未说明代表性。你准备怎么向对方说明情况？\n依据：样本设计、访谈记录与覆盖范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，回头问问是否真的解决",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国政策调研方法评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：样本只覆盖响应最快的单位，结论未说明代表性。你准备怎么向对方说明情况？\n依据：样本设计、访谈记录与覆盖范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，回头问问是否真的解决",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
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
    "text": "补核遗漏类型，清楚标明结论适用范围，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 0,
   "kind": 2,
   "internal": false
  },
  "slots": {},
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
  "id": "policy.F4.0.3",
  "title": "政策调研样本：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：样本只覆盖响应最快的单位，结论未说明代表性。工作卡在这里，等你拿主意。\n依据：样本设计、访谈记录与覆盖范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "政策调研样本：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：样本只覆盖响应最快的单位，结论未说明代表性。工作卡在这里，等你拿主意。\n依据：样本设计、访谈记录与覆盖范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，把双方分歧说清楚",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "政策调研样本：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：样本只覆盖响应最快的单位，结论未说明代表性。工作卡在这里，等你拿主意。\n依据：样本设计、访谈记录与覆盖范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，把双方分歧说清楚",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级政策调研评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：样本只覆盖响应最快的单位，结论未说明代表性。工作卡在这里，等你拿主意。\n依据：样本设计、访谈记录与覆盖范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，把双方分歧说清楚",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国政策调研方法评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：样本只覆盖响应最快的单位，结论未说明代表性。工作卡在这里，等你拿主意。\n依据：样本设计、访谈记录与覆盖范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，把双方分歧说清楚",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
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
    "text": "补核遗漏类型，清楚标明结论适用范围，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 0,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "policy.F4.0.4",
  "title": "政策调研样本：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：样本只覆盖响应最快的单位，结论未说明代表性。这周还得说明情况，你准备怎么办？\n依据：样本设计、访谈记录与覆盖范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "政策调研样本：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：样本只覆盖响应最快的单位，结论未说明代表性。这周还得说明情况，你准备怎么办？\n依据：样本设计、访谈记录与覆盖范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，如实说明还没弄清的地方",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "政策调研样本：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：样本只覆盖响应最快的单位，结论未说明代表性。这周还得说明情况，你准备怎么办？\n依据：样本设计、访谈记录与覆盖范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，如实说明还没弄清的地方",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级政策调研评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：样本只覆盖响应最快的单位，结论未说明代表性。这周还得说明情况，你准备怎么办？\n依据：样本设计、访谈记录与覆盖范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，如实说明还没弄清的地方",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国政策调研方法评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：样本只覆盖响应最快的单位，结论未说明代表性。这周还得说明情况，你准备怎么办？\n依据：样本设计、访谈记录与覆盖范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，如实说明还没弄清的地方",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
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
    "text": "补核遗漏类型，清楚标明结论适用范围，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 0,
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  "id": "policy.F4.0.5",
  "title": "政策调研样本：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：样本只覆盖响应最快的单位，结论未说明代表性。有人建议先算完成、以后再补，你会怎么选？\n依据：样本设计、访谈记录与覆盖范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "政策调研样本：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：样本只覆盖响应最快的单位，结论未说明代表性。有人建议先算完成、以后再补，你会怎么选？\n依据：样本设计、访谈记录与覆盖范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，没做完就继续处理",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "政策调研样本：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：样本只覆盖响应最快的单位，结论未说明代表性。有人建议先算完成、以后再补，你会怎么选？\n依据：样本设计、访谈记录与覆盖范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，没做完就继续处理",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级政策调研评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：样本只覆盖响应最快的单位，结论未说明代表性。有人建议先算完成、以后再补，你会怎么选？\n依据：样本设计、访谈记录与覆盖范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，没做完就继续处理",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国政策调研方法评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：样本只覆盖响应最快的单位，结论未说明代表性。有人建议先算完成、以后再补，你会怎么选？\n依据：样本设计、访谈记录与覆盖范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补核遗漏类型，清楚标明结论适用范围，没做完就继续处理",
     "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "样本设计、访谈记录与覆盖范围",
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
    "text": "补核遗漏类型，清楚标明结论适用范围，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分析证据完整且可比较的样本；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 0,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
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
  "id": "policy.F4.1.0",
  "title": "政策成本测算：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：测算仅列建设投入，没有计入持续运营责任。这周就要答复，你准备怎么办？\n依据：成本模型、责任清单与实际支出。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政策成本测算：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：测算仅列建设投入，没有计入持续运营责任。这周就要答复，你准备怎么办？\n依据：成本模型、责任清单与实际支出。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政策成本测算：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：测算仅列建设投入，没有计入持续运营责任。这周就要答复，你准备怎么办？\n依据：成本模型、责任清单与实际支出。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域重大政策评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：测算仅列建设投入，没有计入持续运营责任。这周就要答复，你准备怎么办？\n依据：成本模型、责任清单与实际支出。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国重大政策成本评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：测算仅列建设投入，没有计入持续运营责任。这周就要答复，你准备怎么办？\n依据：成本模型、责任清单与实际支出。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "成本模型、责任清单与实际支出",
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
    "text": "分开一次性和长期成本，提出可持续方案建议",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 1,
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  "id": "policy.F4.1.1",
  "title": "政策成本测算：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：测算仅列建设投入，没有计入持续运营责任。人手只够做一部分，你打算怎么安排？\n依据：成本模型、责任清单与实际支出。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政策成本测算：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：测算仅列建设投入，没有计入持续运营责任。人手只够做一部分，你打算怎么安排？\n依据：成本模型、责任清单与实际支出。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，再安排剩下的工作",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政策成本测算：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：测算仅列建设投入，没有计入持续运营责任。人手只够做一部分，你打算怎么安排？\n依据：成本模型、责任清单与实际支出。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，再安排剩下的工作",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域重大政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：测算仅列建设投入，没有计入持续运营责任。人手只够做一部分，你打算怎么安排？\n依据：成本模型、责任清单与实际支出。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，再安排剩下的工作",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国重大政策成本评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：测算仅列建设投入，没有计入持续运营责任。人手只够做一部分，你打算怎么安排？\n依据：成本模型、责任清单与实际支出。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，再安排剩下的工作",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "成本模型、责任清单与实际支出",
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
    "text": "分开一次性和长期成本，提出可持续方案建议，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 1,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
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
  "id": "policy.F4.1.2",
  "title": "政策成本测算：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：测算仅列建设投入，没有计入持续运营责任。你准备怎么向对方说明情况？\n依据：成本模型、责任清单与实际支出。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "政策成本测算：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：测算仅列建设投入，没有计入持续运营责任。你准备怎么向对方说明情况？\n依据：成本模型、责任清单与实际支出。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，回头问问是否真的解决",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "政策成本测算：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：测算仅列建设投入，没有计入持续运营责任。你准备怎么向对方说明情况？\n依据：成本模型、责任清单与实际支出。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，回头问问是否真的解决",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域重大政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：测算仅列建设投入，没有计入持续运营责任。你准备怎么向对方说明情况？\n依据：成本模型、责任清单与实际支出。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，回头问问是否真的解决",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国重大政策成本评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：测算仅列建设投入，没有计入持续运营责任。你准备怎么向对方说明情况？\n依据：成本模型、责任清单与实际支出。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，回头问问是否真的解决",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "成本模型、责任清单与实际支出",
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
    "text": "分开一次性和长期成本，提出可持续方案建议，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 1,
   "kind": 2,
   "internal": false
  },
  "slots": {},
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
  "id": "policy.F4.1.3",
  "title": "政策成本测算：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：测算仅列建设投入，没有计入持续运营责任。工作卡在这里，等你拿主意。\n依据：成本模型、责任清单与实际支出。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "政策成本测算：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：测算仅列建设投入，没有计入持续运营责任。工作卡在这里，等你拿主意。\n依据：成本模型、责任清单与实际支出。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，把双方分歧说清楚",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "政策成本测算：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：测算仅列建设投入，没有计入持续运营责任。工作卡在这里，等你拿主意。\n依据：成本模型、责任清单与实际支出。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，把双方分歧说清楚",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域重大政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：测算仅列建设投入，没有计入持续运营责任。工作卡在这里，等你拿主意。\n依据：成本模型、责任清单与实际支出。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，把双方分歧说清楚",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国重大政策成本评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：测算仅列建设投入，没有计入持续运营责任。工作卡在这里，等你拿主意。\n依据：成本模型、责任清单与实际支出。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，把双方分歧说清楚",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "成本模型、责任清单与实际支出",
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
    "text": "分开一次性和长期成本，提出可持续方案建议，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 1,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "policy.F4.1.4",
  "title": "政策成本测算：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：测算仅列建设投入，没有计入持续运营责任。这周还得说明情况，你准备怎么办？\n依据：成本模型、责任清单与实际支出。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "政策成本测算：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：测算仅列建设投入，没有计入持续运营责任。这周还得说明情况，你准备怎么办？\n依据：成本模型、责任清单与实际支出。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，如实说明还没弄清的地方",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "政策成本测算：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：测算仅列建设投入，没有计入持续运营责任。这周还得说明情况，你准备怎么办？\n依据：成本模型、责任清单与实际支出。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，如实说明还没弄清的地方",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域重大政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：测算仅列建设投入，没有计入持续运营责任。这周还得说明情况，你准备怎么办？\n依据：成本模型、责任清单与实际支出。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，如实说明还没弄清的地方",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国重大政策成本评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：测算仅列建设投入，没有计入持续运营责任。这周还得说明情况，你准备怎么办？\n依据：成本模型、责任清单与实际支出。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，如实说明还没弄清的地方",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "成本模型、责任清单与实际支出",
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
    "text": "分开一次性和长期成本，提出可持续方案建议，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 1,
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  "id": "policy.F4.1.5",
  "title": "政策成本测算：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：测算仅列建设投入，没有计入持续运营责任。有人建议先算完成、以后再补，你会怎么选？\n依据：成本模型、责任清单与实际支出。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "政策成本测算：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：测算仅列建设投入，没有计入持续运营责任。有人建议先算完成、以后再补，你会怎么选？\n依据：成本模型、责任清单与实际支出。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，没做完就继续处理",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "政策成本测算：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：测算仅列建设投入，没有计入持续运营责任。有人建议先算完成、以后再补，你会怎么选？\n依据：成本模型、责任清单与实际支出。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，没做完就继续处理",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域重大政策评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：测算仅列建设投入，没有计入持续运营责任。有人建议先算完成、以后再补，你会怎么选？\n依据：成本模型、责任清单与实际支出。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，没做完就继续处理",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "成本模型、责任清单与实际支出",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国重大政策成本评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：测算仅列建设投入，没有计入持续运营责任。有人建议先算完成、以后再补，你会怎么选？\n依据：成本模型、责任清单与实际支出。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开一次性和长期成本，提出可持续方案建议，没做完就继续处理",
     "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "成本模型、责任清单与实际支出",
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
    "text": "分开一次性和长期成本，提出可持续方案建议，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先测算已有可靠依据的成本；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 1,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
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
  "id": "policy.F4.3.0",
  "title": "民意调研整理：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：摘要遗漏了不支持方案的意见。这周就要答复，你准备怎么办？\n依据：原始访谈、摘要版本与意见分类。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "民意调研整理：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：摘要遗漏了不支持方案的意见。这周就要答复，你准备怎么办？\n依据：原始访谈、摘要版本与意见分类。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民意调研整理：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：摘要遗漏了不支持方案的意见。这周就要答复，你准备怎么办？\n依据：原始访谈、摘要版本与意见分类。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省社会政策调研：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：摘要遗漏了不支持方案的意见。这周就要答复，你准备怎么办？\n依据：原始访谈、摘要版本与意见分类。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社会政策意见评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：摘要遗漏了不支持方案的意见。这周就要答复，你准备怎么办？\n依据：原始访谈、摘要版本与意见分类。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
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
    "text": "如实呈现不同意见，不以多数摘要掩盖真实争点",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 3,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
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
  "id": "policy.F4.3.1",
  "title": "民意调研整理：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：摘要遗漏了不支持方案的意见。人手只够做一部分，你打算怎么安排？\n依据：原始访谈、摘要版本与意见分类。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "民意调研整理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：摘要遗漏了不支持方案的意见。人手只够做一部分，你打算怎么安排？\n依据：原始访谈、摘要版本与意见分类。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，再安排剩下的工作",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民意调研整理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：摘要遗漏了不支持方案的意见。人手只够做一部分，你打算怎么安排？\n依据：原始访谈、摘要版本与意见分类。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，再安排剩下的工作",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省社会政策调研：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：摘要遗漏了不支持方案的意见。人手只够做一部分，你打算怎么安排？\n依据：原始访谈、摘要版本与意见分类。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，再安排剩下的工作",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国社会政策意见评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：摘要遗漏了不支持方案的意见。人手只够做一部分，你打算怎么安排？\n依据：原始访谈、摘要版本与意见分类。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，再安排剩下的工作",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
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
    "text": "如实呈现不同意见，不以多数摘要掩盖真实争点，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 3,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "line": "policy",
  "ownerLine": "policy",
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
  "id": "policy.F4.3.2",
  "title": "民意调研整理：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：摘要遗漏了不支持方案的意见。你准备怎么向对方说明情况？\n依据：原始访谈、摘要版本与意见分类。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "民意调研整理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：摘要遗漏了不支持方案的意见。你准备怎么向对方说明情况？\n依据：原始访谈、摘要版本与意见分类。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，回头问问是否真的解决",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "民意调研整理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：摘要遗漏了不支持方案的意见。你准备怎么向对方说明情况？\n依据：原始访谈、摘要版本与意见分类。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，回头问问是否真的解决",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省社会政策调研：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：摘要遗漏了不支持方案的意见。你准备怎么向对方说明情况？\n依据：原始访谈、摘要版本与意见分类。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，回头问问是否真的解决",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国社会政策意见评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：摘要遗漏了不支持方案的意见。你准备怎么向对方说明情况？\n依据：原始访谈、摘要版本与意见分类。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，回头问问是否真的解决",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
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
    "text": "如实呈现不同意见，不以多数摘要掩盖真实争点，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 3,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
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
  "id": "policy.F4.3.3",
  "title": "民意调研整理：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：摘要遗漏了不支持方案的意见。工作卡在这里，等你拿主意。\n依据：原始访谈、摘要版本与意见分类。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "民意调研整理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：摘要遗漏了不支持方案的意见。工作卡在这里，等你拿主意。\n依据：原始访谈、摘要版本与意见分类。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，把双方分歧说清楚",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "民意调研整理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：摘要遗漏了不支持方案的意见。工作卡在这里，等你拿主意。\n依据：原始访谈、摘要版本与意见分类。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，把双方分歧说清楚",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省社会政策调研：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：摘要遗漏了不支持方案的意见。工作卡在这里，等你拿主意。\n依据：原始访谈、摘要版本与意见分类。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，把双方分歧说清楚",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国社会政策意见评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：摘要遗漏了不支持方案的意见。工作卡在这里，等你拿主意。\n依据：原始访谈、摘要版本与意见分类。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，把双方分歧说清楚",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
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
    "text": "如实呈现不同意见，不以多数摘要掩盖真实争点，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 3,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "office",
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "policy.F4.3.4",
  "title": "民意调研整理：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：摘要遗漏了不支持方案的意见。这周还得说明情况，你准备怎么办？\n依据：原始访谈、摘要版本与意见分类。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "民意调研整理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：摘要遗漏了不支持方案的意见。这周还得说明情况，你准备怎么办？\n依据：原始访谈、摘要版本与意见分类。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，如实说明还没弄清的地方",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "民意调研整理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：摘要遗漏了不支持方案的意见。这周还得说明情况，你准备怎么办？\n依据：原始访谈、摘要版本与意见分类。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，如实说明还没弄清的地方",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省社会政策调研：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：摘要遗漏了不支持方案的意见。这周还得说明情况，你准备怎么办？\n依据：原始访谈、摘要版本与意见分类。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，如实说明还没弄清的地方",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国社会政策意见评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：摘要遗漏了不支持方案的意见。这周还得说明情况，你准备怎么办？\n依据：原始访谈、摘要版本与意见分类。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，如实说明还没弄清的地方",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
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
    "text": "如实呈现不同意见，不以多数摘要掩盖真实争点，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 3,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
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
  "id": "policy.F4.3.5",
  "title": "民意调研整理：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：摘要遗漏了不支持方案的意见。有人建议先算完成、以后再补，你会怎么选？\n依据：原始访谈、摘要版本与意见分类。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "民意调研整理：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：摘要遗漏了不支持方案的意见。有人建议先算完成、以后再补，你会怎么选？\n依据：原始访谈、摘要版本与意见分类。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，没做完就继续处理",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "民意调研整理：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：摘要遗漏了不支持方案的意见。有人建议先算完成、以后再补，你会怎么选？\n依据：原始访谈、摘要版本与意见分类。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，没做完就继续处理",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省社会政策调研：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：摘要遗漏了不支持方案的意见。有人建议先算完成、以后再补，你会怎么选？\n依据：原始访谈、摘要版本与意见分类。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，没做完就继续处理",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国社会政策意见评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：摘要遗漏了不支持方案的意见。有人建议先算完成、以后再补，你会怎么选？\n依据：原始访谈、摘要版本与意见分类。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现不同意见，不以多数摘要掩盖真实争点，没做完就继续处理",
     "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "原始访谈、摘要版本与意见分类",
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
    "text": "如实呈现不同意见，不以多数摘要掩盖真实争点，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理来源和分类明确的意见；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 3,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "line": "policy",
  "ownerLine": "policy",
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
  "id": "policy.F4.4.0",
  "title": "政策试点评估：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：试点基础条件不同，比较报告直接排出优劣。这周就要答复，你准备怎么办？\n依据：试点条件、实施数据与比较规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政策试点评估：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：试点基础条件不同，比较报告直接排出优劣。这周就要答复，你准备怎么办？\n依据：试点条件、实施数据与比较规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政策试点评估：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：试点基础条件不同，比较报告直接排出优劣。这周就要答复，你准备怎么办？\n依据：试点条件、实施数据与比较规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市政策试点比较：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：试点基础条件不同，比较报告直接排出优劣。这周就要答复，你准备怎么办？\n依据：试点条件、实施数据与比较规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省政策试点评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：试点基础条件不同，比较报告直接排出优劣。这周就要答复，你准备怎么办？\n依据：试点条件、实施数据与比较规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "试点条件、实施数据与比较规则",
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
    "text": "按可比条件评价，不以单一排名替代政策建议",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 4,
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  "id": "policy.F4.4.1",
  "title": "政策试点评估：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：试点基础条件不同，比较报告直接排出优劣。人手只够做一部分，你打算怎么安排？\n依据：试点条件、实施数据与比较规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政策试点评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：试点基础条件不同，比较报告直接排出优劣。人手只够做一部分，你打算怎么安排？\n依据：试点条件、实施数据与比较规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，再安排剩下的工作",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政策试点评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：试点基础条件不同，比较报告直接排出优劣。人手只够做一部分，你打算怎么安排？\n依据：试点条件、实施数据与比较规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，再安排剩下的工作",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市政策试点比较：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：试点基础条件不同，比较报告直接排出优劣。人手只够做一部分，你打算怎么安排？\n依据：试点条件、实施数据与比较规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，再安排剩下的工作",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省政策试点评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：试点基础条件不同，比较报告直接排出优劣。人手只够做一部分，你打算怎么安排？\n依据：试点条件、实施数据与比较规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，再安排剩下的工作",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "试点条件、实施数据与比较规则",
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
    "text": "按可比条件评价，不以单一排名替代政策建议，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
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
  "id": "policy.F4.4.2",
  "title": "政策试点评估：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：试点基础条件不同，比较报告直接排出优劣。你准备怎么向对方说明情况？\n依据：试点条件、实施数据与比较规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "政策试点评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：试点基础条件不同，比较报告直接排出优劣。你准备怎么向对方说明情况？\n依据：试点条件、实施数据与比较规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，回头问问是否真的解决",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "政策试点评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：试点基础条件不同，比较报告直接排出优劣。你准备怎么向对方说明情况？\n依据：试点条件、实施数据与比较规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，回头问问是否真的解决",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市政策试点比较：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：试点基础条件不同，比较报告直接排出优劣。你准备怎么向对方说明情况？\n依据：试点条件、实施数据与比较规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，回头问问是否真的解决",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省政策试点评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：试点基础条件不同，比较报告直接排出优劣。你准备怎么向对方说明情况？\n依据：试点条件、实施数据与比较规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，回头问问是否真的解决",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "试点条件、实施数据与比较规则",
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
    "text": "按可比条件评价，不以单一排名替代政策建议，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 4,
   "kind": 2,
   "internal": false
  },
  "slots": {},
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
  "id": "policy.F4.4.3",
  "title": "政策试点评估：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：试点基础条件不同，比较报告直接排出优劣。工作卡在这里，等你拿主意。\n依据：试点条件、实施数据与比较规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "政策试点评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：试点基础条件不同，比较报告直接排出优劣。工作卡在这里，等你拿主意。\n依据：试点条件、实施数据与比较规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，把双方分歧说清楚",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "政策试点评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：试点基础条件不同，比较报告直接排出优劣。工作卡在这里，等你拿主意。\n依据：试点条件、实施数据与比较规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，把双方分歧说清楚",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "跨市政策试点比较：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：试点基础条件不同，比较报告直接排出优劣。工作卡在这里，等你拿主意。\n依据：试点条件、实施数据与比较规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，把双方分歧说清楚",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省政策试点评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：试点基础条件不同，比较报告直接排出优劣。工作卡在这里，等你拿主意。\n依据：试点条件、实施数据与比较规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，把双方分歧说清楚",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "试点条件、实施数据与比较规则",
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
    "text": "按可比条件评价，不以单一排名替代政策建议，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 4,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "policy.F4.4.4",
  "title": "政策试点评估：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：试点基础条件不同，比较报告直接排出优劣。这周还得说明情况，你准备怎么办？\n依据：试点条件、实施数据与比较规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "政策试点评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：试点基础条件不同，比较报告直接排出优劣。这周还得说明情况，你准备怎么办？\n依据：试点条件、实施数据与比较规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，如实说明还没弄清的地方",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "政策试点评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：试点基础条件不同，比较报告直接排出优劣。这周还得说明情况，你准备怎么办？\n依据：试点条件、实施数据与比较规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，如实说明还没弄清的地方",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "跨市政策试点比较：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：试点基础条件不同，比较报告直接排出优劣。这周还得说明情况，你准备怎么办？\n依据：试点条件、实施数据与比较规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，如实说明还没弄清的地方",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省政策试点评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：试点基础条件不同，比较报告直接排出优劣。这周还得说明情况，你准备怎么办？\n依据：试点条件、实施数据与比较规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，如实说明还没弄清的地方",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "试点条件、实施数据与比较规则",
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
    "text": "按可比条件评价，不以单一排名替代政策建议，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 4,
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  "id": "policy.F4.4.5",
  "title": "政策试点评估：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：试点基础条件不同，比较报告直接排出优劣。有人建议先算完成、以后再补，你会怎么选？\n依据：试点条件、实施数据与比较规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "政策试点评估：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：试点基础条件不同，比较报告直接排出优劣。有人建议先算完成、以后再补，你会怎么选？\n依据：试点条件、实施数据与比较规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，没做完就继续处理",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "政策试点评估：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：试点基础条件不同，比较报告直接排出优劣。有人建议先算完成、以后再补，你会怎么选？\n依据：试点条件、实施数据与比较规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，没做完就继续处理",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "跨市政策试点比较：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：试点基础条件不同，比较报告直接排出优劣。有人建议先算完成、以后再补，你会怎么选？\n依据：试点条件、实施数据与比较规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，没做完就继续处理",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "试点条件、实施数据与比较规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省政策试点评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：试点基础条件不同，比较报告直接排出优劣。有人建议先算完成、以后再补，你会怎么选？\n依据：试点条件、实施数据与比较规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按可比条件评价，不以单一排名替代政策建议，没做完就继续处理",
     "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "试点条件、实施数据与比较规则",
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
    "text": "按可比条件评价，不以单一排名替代政策建议，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先比较条件和数据可比的部分；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "policy",
  "ownerLine": "policy",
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
  "id": "policy.F4.5.0",
  "title": "政策文稿复核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：文稿将未批准设想写成确定安排。这周就要答复，你准备怎么办？\n依据：依据文件、文稿版本与审定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政策文稿复核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：文稿将未批准设想写成确定安排。这周就要答复，你准备怎么办？\n依据：依据文件、文稿版本与审定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政策文稿复核：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：文稿将未批准设想写成确定安排。这周就要答复，你准备怎么办？\n依据：依据文件、文稿版本与审定状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级政策文稿衔接：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：文稿将未批准设想写成确定安排。这周就要答复，你准备怎么办？\n依据：依据文件、文稿版本与审定状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央政策文稿论证：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：文稿将未批准设想写成确定安排。这周就要答复，你准备怎么办？\n依据：依据文件、文稿版本与审定状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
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
    "text": "分开现行政策和建议，按程序提交论证稿",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 5,
   "kind": 0,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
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
  "id": "policy.F4.5.1",
  "title": "政策文稿复核：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：文稿将未批准设想写成确定安排。人手只够做一部分，你打算怎么安排？\n依据：依据文件、文稿版本与审定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政策文稿复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：文稿将未批准设想写成确定安排。人手只够做一部分，你打算怎么安排？\n依据：依据文件、文稿版本与审定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，再安排剩下的工作",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政策文稿复核：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：文稿将未批准设想写成确定安排。人手只够做一部分，你打算怎么安排？\n依据：依据文件、文稿版本与审定状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，再安排剩下的工作",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级政策文稿衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：文稿将未批准设想写成确定安排。人手只够做一部分，你打算怎么安排？\n依据：依据文件、文稿版本与审定状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，再安排剩下的工作",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央政策文稿论证：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：文稿将未批准设想写成确定安排。人手只够做一部分，你打算怎么安排？\n依据：依据文件、文稿版本与审定状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，再安排剩下的工作",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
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
    "text": "分开现行政策和建议，按程序提交论证稿，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "line": "policy",
  "ownerLine": "policy",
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
  "id": "policy.F4.5.2",
  "title": "政策文稿复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：文稿将未批准设想写成确定安排。你准备怎么向对方说明情况？\n依据：依据文件、文稿版本与审定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "政策文稿复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：文稿将未批准设想写成确定安排。你准备怎么向对方说明情况？\n依据：依据文件、文稿版本与审定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，回头问问是否真的解决",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "政策文稿复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：文稿将未批准设想写成确定安排。你准备怎么向对方说明情况？\n依据：依据文件、文稿版本与审定状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，回头问问是否真的解决",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级政策文稿衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：文稿将未批准设想写成确定安排。你准备怎么向对方说明情况？\n依据：依据文件、文稿版本与审定状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，回头问问是否真的解决",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央政策文稿论证：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：文稿将未批准设想写成确定安排。你准备怎么向对方说明情况？\n依据：依据文件、文稿版本与审定状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，回头问问是否真的解决",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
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
    "text": "分开现行政策和建议，按程序提交论证稿，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 5,
   "kind": 2,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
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
  "id": "policy.F4.5.3",
  "title": "政策文稿复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：文稿将未批准设想写成确定安排。工作卡在这里，等你拿主意。\n依据：依据文件、文稿版本与审定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "政策文稿复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：文稿将未批准设想写成确定安排。工作卡在这里，等你拿主意。\n依据：依据文件、文稿版本与审定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，把双方分歧说清楚",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "政策文稿复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：文稿将未批准设想写成确定安排。工作卡在这里，等你拿主意。\n依据：依据文件、文稿版本与审定状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，把双方分歧说清楚",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级政策文稿衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：文稿将未批准设想写成确定安排。工作卡在这里，等你拿主意。\n依据：依据文件、文稿版本与审定状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，把双方分歧说清楚",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央政策文稿论证：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：文稿将未批准设想写成确定安排。工作卡在这里，等你拿主意。\n依据：依据文件、文稿版本与审定状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，把双方分歧说清楚",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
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
    "text": "分开现行政策和建议，按程序提交论证稿，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
  "foundationDaily": true,
  "achievement": "office",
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "policy.F4.5.4",
  "title": "政策文稿复核：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：文稿将未批准设想写成确定安排。这周还得说明情况，你准备怎么办？\n依据：依据文件、文稿版本与审定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "政策文稿复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：文稿将未批准设想写成确定安排。这周还得说明情况，你准备怎么办？\n依据：依据文件、文稿版本与审定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，如实说明还没弄清的地方",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "政策文稿复核：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：文稿将未批准设想写成确定安排。这周还得说明情况，你准备怎么办？\n依据：依据文件、文稿版本与审定状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，如实说明还没弄清的地方",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级政策文稿衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：文稿将未批准设想写成确定安排。这周还得说明情况，你准备怎么办？\n依据：依据文件、文稿版本与审定状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，如实说明还没弄清的地方",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央政策文稿论证：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：文稿将未批准设想写成确定安排。这周还得说明情况，你准备怎么办？\n依据：依据文件、文稿版本与审定状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，如实说明还没弄清的地方",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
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
    "text": "分开现行政策和建议，按程序提交论证稿，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 5,
   "kind": 4,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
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
  "id": "policy.F4.5.5",
  "title": "政策文稿复核：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：文稿将未批准设想写成确定安排。有人建议先算完成、以后再补，你会怎么选？\n依据：依据文件、文稿版本与审定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "政策文稿复核：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：文稿将未批准设想写成确定安排。有人建议先算完成、以后再补，你会怎么选？\n依据：依据文件、文稿版本与审定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，没做完就继续处理",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "政策文稿复核：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：文稿将未批准设想写成确定安排。有人建议先算完成、以后再补，你会怎么选？\n依据：依据文件、文稿版本与审定状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，没做完就继续处理",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级政策文稿衔接：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：文稿将未批准设想写成确定安排。有人建议先算完成、以后再补，你会怎么选？\n依据：依据文件、文稿版本与审定状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，没做完就继续处理",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央政策文稿论证：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：文稿将未批准设想写成确定安排。有人建议先算完成、以后再补，你会怎么选？\n依据：依据文件、文稿版本与审定状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开现行政策和建议，按程序提交论证稿，没做完就继续处理",
     "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "依据文件、文稿版本与审定状态",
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
    "text": "分开现行政策和建议，按程序提交论证稿，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认有效依据明确的内容；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "office",
  "line": "policy",
  "ownerLine": "policy",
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
  "id": "justice.F4.2.0",
  "title": "法律援助服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：受理完成被当成代理服务完成，交接责任未确认。这周就要答复，你准备怎么办？\n依据：受理条件、指派凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "法律援助服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：受理完成被当成代理服务完成，交接责任未确认。这周就要答复，你准备怎么办？\n依据：受理条件、指派凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "法律援助服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：受理完成被当成代理服务完成，交接责任未确认。这周就要答复，你准备怎么办？\n依据：受理条件、指派凭证与服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省公共法律服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：受理完成被当成代理服务完成，交接责任未确认。这周就要答复，你准备怎么办？\n依据：受理条件、指派凭证与服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国法律援助服务标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：受理完成被当成代理服务完成，交接责任未确认。这周就要答复，你准备怎么办？\n依据：受理条件、指派凭证与服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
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
    "text": "依法核实连续服务和接收责任，保护服务对象权益",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "justice.F4.2.1",
  "title": "法律援助服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：受理完成被当成代理服务完成，交接责任未确认。人手只够做一部分，你打算怎么安排？\n依据：受理条件、指派凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "法律援助服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：受理完成被当成代理服务完成，交接责任未确认。人手只够做一部分，你打算怎么安排？\n依据：受理条件、指派凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，再安排剩下的工作",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "法律援助服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：受理完成被当成代理服务完成，交接责任未确认。人手只够做一部分，你打算怎么安排？\n依据：受理条件、指派凭证与服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，再安排剩下的工作",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省公共法律服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：受理完成被当成代理服务完成，交接责任未确认。人手只够做一部分，你打算怎么安排？\n依据：受理条件、指派凭证与服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，再安排剩下的工作",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国法律援助服务标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：受理完成被当成代理服务完成，交接责任未确认。人手只够做一部分，你打算怎么安排？\n依据：受理条件、指派凭证与服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，再安排剩下的工作",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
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
    "text": "依法核实连续服务和接收责任，保护服务对象权益，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "justice.F4.2.3",
  "title": "法律援助服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：受理完成被当成代理服务完成，交接责任未确认。工作卡在这里，等你拿主意。\n依据：受理条件、指派凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "法律援助服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：受理完成被当成代理服务完成，交接责任未确认。工作卡在这里，等你拿主意。\n依据：受理条件、指派凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，把双方分歧说清楚",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "法律援助服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：受理完成被当成代理服务完成，交接责任未确认。工作卡在这里，等你拿主意。\n依据：受理条件、指派凭证与服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，把双方分歧说清楚",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省公共法律服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：受理完成被当成代理服务完成，交接责任未确认。工作卡在这里，等你拿主意。\n依据：受理条件、指派凭证与服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，把双方分歧说清楚",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国法律援助服务标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：受理完成被当成代理服务完成，交接责任未确认。工作卡在这里，等你拿主意。\n依据：受理条件、指派凭证与服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，把双方分歧说清楚",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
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
    "text": "依法核实连续服务和接收责任，保护服务对象权益，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "justice.F4.2.4",
  "title": "法律援助服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：受理完成被当成代理服务完成，交接责任未确认。这周还得说明情况，你准备怎么办？\n依据：受理条件、指派凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "法律援助服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：受理完成被当成代理服务完成，交接责任未确认。这周还得说明情况，你准备怎么办？\n依据：受理条件、指派凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，如实说明还没弄清的地方",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "法律援助服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：受理完成被当成代理服务完成，交接责任未确认。这周还得说明情况，你准备怎么办？\n依据：受理条件、指派凭证与服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，如实说明还没弄清的地方",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省公共法律服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：受理完成被当成代理服务完成，交接责任未确认。这周还得说明情况，你准备怎么办？\n依据：受理条件、指派凭证与服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，如实说明还没弄清的地方",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国法律援助服务标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：受理完成被当成代理服务完成，交接责任未确认。这周还得说明情况，你准备怎么办？\n依据：受理条件、指派凭证与服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，如实说明还没弄清的地方",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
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
    "text": "依法核实连续服务和接收责任，保护服务对象权益，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "justice.F4.2.5",
  "title": "法律援助服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：受理完成被当成代理服务完成，交接责任未确认。有人建议先算完成、以后再补，你会怎么选？\n依据：受理条件、指派凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "法律援助服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：受理完成被当成代理服务完成，交接责任未确认。有人建议先算完成、以后再补，你会怎么选？\n依据：受理条件、指派凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，没做完就继续处理",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "法律援助服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：受理完成被当成代理服务完成，交接责任未确认。有人建议先算完成、以后再补，你会怎么选？\n依据：受理条件、指派凭证与服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，没做完就继续处理",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省公共法律服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：受理完成被当成代理服务完成，交接责任未确认。有人建议先算完成、以后再补，你会怎么选？\n依据：受理条件、指派凭证与服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，没做完就继续处理",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国法律援助服务标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：受理完成被当成代理服务完成，交接责任未确认。有人建议先算完成、以后再补，你会怎么选？\n依据：受理条件、指派凭证与服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，没做完就继续处理",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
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
    "text": "依法核实连续服务和接收责任，保护服务对象权益，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "culture.F4.0.0",
  "title": "公共文化开放：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：开放时间没有扣除维护停用期，预约仍发失效时段。这周就要答复，你准备怎么办？\n依据：开放承诺、维护记录与预约反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公共文化开放：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：开放时间没有扣除维护停用期，预约仍发失效时段。这周就要答复，你准备怎么办？\n依据：开放承诺、维护记录与预约反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公共文化开放：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：开放时间没有扣除维护停用期，预约仍发失效时段。这周就要答复，你准备怎么办？\n依据：开放承诺、维护记录与预约反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省公共文化服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：开放时间没有扣除维护停用期，预约仍发失效时段。这周就要答复，你准备怎么办？\n依据：开放承诺、维护记录与预约反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公共文化服务标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：开放时间没有扣除维护停用期，预约仍发失效时段。这周就要答复，你准备怎么办？\n依据：开放承诺、维护记录与预约反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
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
    "text": "核实实际开放与替代服务，要求运营方更新渠道",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "culture.F4.0.1",
  "title": "公共文化开放：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：开放时间没有扣除维护停用期，预约仍发失效时段。人手只够做一部分，你打算怎么安排？\n依据：开放承诺、维护记录与预约反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "公共文化开放：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：开放时间没有扣除维护停用期，预约仍发失效时段。人手只够做一部分，你打算怎么安排？\n依据：开放承诺、维护记录与预约反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，再安排剩下的工作",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "公共文化开放：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：开放时间没有扣除维护停用期，预约仍发失效时段。人手只够做一部分，你打算怎么安排？\n依据：开放承诺、维护记录与预约反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，再安排剩下的工作",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省公共文化服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：开放时间没有扣除维护停用期，预约仍发失效时段。人手只够做一部分，你打算怎么安排？\n依据：开放承诺、维护记录与预约反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，再安排剩下的工作",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公共文化服务标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：开放时间没有扣除维护停用期，预约仍发失效时段。人手只够做一部分，你打算怎么安排？\n依据：开放承诺、维护记录与预约反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，再安排剩下的工作",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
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
    "text": "核实实际开放与替代服务，要求运营方更新渠道，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "culture.F4.0.3",
  "title": "公共文化开放：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：开放时间没有扣除维护停用期，预约仍发失效时段。工作卡在这里，等你拿主意。\n依据：开放承诺、维护记录与预约反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "公共文化开放：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：开放时间没有扣除维护停用期，预约仍发失效时段。工作卡在这里，等你拿主意。\n依据：开放承诺、维护记录与预约反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，把双方分歧说清楚",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "公共文化开放：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：开放时间没有扣除维护停用期，预约仍发失效时段。工作卡在这里，等你拿主意。\n依据：开放承诺、维护记录与预约反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，把双方分歧说清楚",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省公共文化服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：开放时间没有扣除维护停用期，预约仍发失效时段。工作卡在这里，等你拿主意。\n依据：开放承诺、维护记录与预约反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，把双方分歧说清楚",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国公共文化服务标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：开放时间没有扣除维护停用期，预约仍发失效时段。工作卡在这里，等你拿主意。\n依据：开放承诺、维护记录与预约反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，把双方分歧说清楚",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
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
    "text": "核实实际开放与替代服务，要求运营方更新渠道，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "culture.F4.0.4",
  "title": "公共文化开放：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：开放时间没有扣除维护停用期，预约仍发失效时段。这周还得说明情况，你准备怎么办？\n依据：开放承诺、维护记录与预约反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "公共文化开放：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：开放时间没有扣除维护停用期，预约仍发失效时段。这周还得说明情况，你准备怎么办？\n依据：开放承诺、维护记录与预约反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，如实说明还没弄清的地方",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "公共文化开放：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：开放时间没有扣除维护停用期，预约仍发失效时段。这周还得说明情况，你准备怎么办？\n依据：开放承诺、维护记录与预约反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，如实说明还没弄清的地方",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省公共文化服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：开放时间没有扣除维护停用期，预约仍发失效时段。这周还得说明情况，你准备怎么办？\n依据：开放承诺、维护记录与预约反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，如实说明还没弄清的地方",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国公共文化服务标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：开放时间没有扣除维护停用期，预约仍发失效时段。这周还得说明情况，你准备怎么办？\n依据：开放承诺、维护记录与预约反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，如实说明还没弄清的地方",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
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
    "text": "核实实际开放与替代服务，要求运营方更新渠道，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "culture.F4.0.5",
  "title": "公共文化开放：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：开放时间没有扣除维护停用期，预约仍发失效时段。有人建议先算完成、以后再补，你会怎么选？\n依据：开放承诺、维护记录与预约反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "公共文化开放：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：开放时间没有扣除维护停用期，预约仍发失效时段。有人建议先算完成、以后再补，你会怎么选？\n依据：开放承诺、维护记录与预约反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，没做完就继续处理",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "公共文化开放：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：开放时间没有扣除维护停用期，预约仍发失效时段。有人建议先算完成、以后再补，你会怎么选？\n依据：开放承诺、维护记录与预约反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，没做完就继续处理",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省公共文化服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：开放时间没有扣除维护停用期，预约仍发失效时段。有人建议先算完成、以后再补，你会怎么选？\n依据：开放承诺、维护记录与预约反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，没做完就继续处理",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国公共文化服务标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：开放时间没有扣除维护停用期，预约仍发失效时段。有人建议先算完成、以后再补，你会怎么选？\n依据：开放承诺、维护记录与预约反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，没做完就继续处理",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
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
    "text": "核实实际开放与替代服务，要求运营方更新渠道，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "culture.F4.3.0",
  "title": "非遗项目评估：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：活动人次被当作稳定传承人数。这周就要答复，你准备怎么办？\n依据：项目方案、培训记录与传承成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "非遗项目评估：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：活动人次被当作稳定传承人数。这周就要答复，你准备怎么办？\n依据：项目方案、培训记录与传承成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "非遗项目评估：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：活动人次被当作稳定传承人数。这周就要答复，你准备怎么办？\n依据：项目方案、培训记录与传承成果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级非遗传承计划：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：活动人次被当作稳定传承人数。这周就要答复，你准备怎么办？\n依据：项目方案、培训记录与传承成果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国非遗保护政策评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：活动人次被当作稳定传承人数。这周就要答复，你准备怎么办？\n依据：项目方案、培训记录与传承成果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "项目方案、培训记录与传承成果",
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
    "text": "分开活动和持续传承，按规则评价保护效果",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "culture.F4.3.1",
  "title": "非遗项目评估：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：活动人次被当作稳定传承人数。人手只够做一部分，你打算怎么安排？\n依据：项目方案、培训记录与传承成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "非遗项目评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：活动人次被当作稳定传承人数。人手只够做一部分，你打算怎么安排？\n依据：项目方案、培训记录与传承成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，再安排剩下的工作",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "非遗项目评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：活动人次被当作稳定传承人数。人手只够做一部分，你打算怎么安排？\n依据：项目方案、培训记录与传承成果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，再安排剩下的工作",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级非遗传承计划：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：活动人次被当作稳定传承人数。人手只够做一部分，你打算怎么安排？\n依据：项目方案、培训记录与传承成果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，再安排剩下的工作",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国非遗保护政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：活动人次被当作稳定传承人数。人手只够做一部分，你打算怎么安排？\n依据：项目方案、培训记录与传承成果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，再安排剩下的工作",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "项目方案、培训记录与传承成果",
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
    "text": "分开活动和持续传承，按规则评价保护效果，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "culture.F4.3.2",
  "title": "非遗项目评估：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：活动人次被当作稳定传承人数。你准备怎么向对方说明情况？\n依据：项目方案、培训记录与传承成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "非遗项目评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：活动人次被当作稳定传承人数。你准备怎么向对方说明情况？\n依据：项目方案、培训记录与传承成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，回头问问是否真的解决",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "非遗项目评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：活动人次被当作稳定传承人数。你准备怎么向对方说明情况？\n依据：项目方案、培训记录与传承成果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，回头问问是否真的解决",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级非遗传承计划：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：活动人次被当作稳定传承人数。你准备怎么向对方说明情况？\n依据：项目方案、培训记录与传承成果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，回头问问是否真的解决",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国非遗保护政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：活动人次被当作稳定传承人数。你准备怎么向对方说明情况？\n依据：项目方案、培训记录与传承成果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，回头问问是否真的解决",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "项目方案、培训记录与传承成果",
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
    "text": "分开活动和持续传承，按规则评价保护效果，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "culture.F4.3.3",
  "title": "非遗项目评估：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：活动人次被当作稳定传承人数。工作卡在这里，等你拿主意。\n依据：项目方案、培训记录与传承成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "非遗项目评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动人次被当作稳定传承人数。工作卡在这里，等你拿主意。\n依据：项目方案、培训记录与传承成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，把双方分歧说清楚",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "非遗项目评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动人次被当作稳定传承人数。工作卡在这里，等你拿主意。\n依据：项目方案、培训记录与传承成果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，把双方分歧说清楚",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级非遗传承计划：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动人次被当作稳定传承人数。工作卡在这里，等你拿主意。\n依据：项目方案、培训记录与传承成果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，把双方分歧说清楚",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国非遗保护政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：活动人次被当作稳定传承人数。工作卡在这里，等你拿主意。\n依据：项目方案、培训记录与传承成果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，把双方分歧说清楚",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "项目方案、培训记录与传承成果",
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
    "text": "分开活动和持续传承，按规则评价保护效果，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "culture.F4.3.4",
  "title": "非遗项目评估：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：活动人次被当作稳定传承人数。这周还得说明情况，你准备怎么办？\n依据：项目方案、培训记录与传承成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "非遗项目评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：活动人次被当作稳定传承人数。这周还得说明情况，你准备怎么办？\n依据：项目方案、培训记录与传承成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，如实说明还没弄清的地方",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "非遗项目评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：活动人次被当作稳定传承人数。这周还得说明情况，你准备怎么办？\n依据：项目方案、培训记录与传承成果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，如实说明还没弄清的地方",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级非遗传承计划：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：活动人次被当作稳定传承人数。这周还得说明情况，你准备怎么办？\n依据：项目方案、培训记录与传承成果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，如实说明还没弄清的地方",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国非遗保护政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：活动人次被当作稳定传承人数。这周还得说明情况，你准备怎么办？\n依据：项目方案、培训记录与传承成果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，如实说明还没弄清的地方",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "项目方案、培训记录与传承成果",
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
    "text": "分开活动和持续传承，按规则评价保护效果，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "culture.F4.3.5",
  "title": "非遗项目评估：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：活动人次被当作稳定传承人数。有人建议先算完成、以后再补，你会怎么选？\n依据：项目方案、培训记录与传承成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "非遗项目评估：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：活动人次被当作稳定传承人数。有人建议先算完成、以后再补，你会怎么选？\n依据：项目方案、培训记录与传承成果。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，没做完就继续处理",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "非遗项目评估：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：活动人次被当作稳定传承人数。有人建议先算完成、以后再补，你会怎么选？\n依据：项目方案、培训记录与传承成果。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，没做完就继续处理",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级非遗传承计划：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：活动人次被当作稳定传承人数。有人建议先算完成、以后再补，你会怎么选？\n依据：项目方案、培训记录与传承成果。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，没做完就继续处理",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "项目方案、培训记录与传承成果",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国非遗保护政策评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：活动人次被当作稳定传承人数。有人建议先算完成、以后再补，你会怎么选？\n依据：项目方案、培训记录与传承成果。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开活动和持续传承，按规则评价保护效果，没做完就继续处理",
     "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "项目方案、培训记录与传承成果",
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
    "text": "分开活动和持续传承，按规则评价保护效果，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录与成果完整的项目；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "npc.F4.2.0",
  "title": "代表建议办理：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：承办函只称已答复，没有验证实际解决情况。这周就要答复，你准备怎么办？\n依据：建议内容、答复记录与办理证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "代表建议办理：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：承办函只称已答复，没有验证实际解决情况。这周就要答复，你准备怎么办？\n依据：建议内容、答复记录与办理证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "代表建议办理：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：承办函只称已答复，没有验证实际解决情况。这周就要答复，你准备怎么办？\n依据：建议内容、答复记录与办理证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级代表建议监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：承办函只称已答复，没有验证实际解决情况。这周就要答复，你准备怎么办？\n依据：建议内容、答复记录与办理证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国代表建议办理评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：承办函只称已答复，没有验证实际解决情况。这周就要答复，你准备怎么办？\n依据：建议内容、答复记录与办理证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "建议内容、答复记录与办理证明",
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
    "text": "分别核实答复和解决，由承办机关依法履职",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "npc.F4.2.1",
  "title": "代表建议办理：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：承办函只称已答复，没有验证实际解决情况。人手只够做一部分，你打算怎么安排？\n依据：建议内容、答复记录与办理证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "代表建议办理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：承办函只称已答复，没有验证实际解决情况。人手只够做一部分，你打算怎么安排？\n依据：建议内容、答复记录与办理证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，再安排剩下的工作",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "代表建议办理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：承办函只称已答复，没有验证实际解决情况。人手只够做一部分，你打算怎么安排？\n依据：建议内容、答复记录与办理证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，再安排剩下的工作",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级代表建议监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：承办函只称已答复，没有验证实际解决情况。人手只够做一部分，你打算怎么安排？\n依据：建议内容、答复记录与办理证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，再安排剩下的工作",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国代表建议办理评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：承办函只称已答复，没有验证实际解决情况。人手只够做一部分，你打算怎么安排？\n依据：建议内容、答复记录与办理证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，再安排剩下的工作",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "建议内容、答复记录与办理证明",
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
    "text": "分别核实答复和解决，由承办机关依法履职，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "npc.F4.2.3",
  "title": "代表建议办理：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：承办函只称已答复，没有验证实际解决情况。工作卡在这里，等你拿主意。\n依据：建议内容、答复记录与办理证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "代表建议办理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：承办函只称已答复，没有验证实际解决情况。工作卡在这里，等你拿主意。\n依据：建议内容、答复记录与办理证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，把双方分歧说清楚",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "代表建议办理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：承办函只称已答复，没有验证实际解决情况。工作卡在这里，等你拿主意。\n依据：建议内容、答复记录与办理证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，把双方分歧说清楚",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级代表建议监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：承办函只称已答复，没有验证实际解决情况。工作卡在这里，等你拿主意。\n依据：建议内容、答复记录与办理证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，把双方分歧说清楚",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国代表建议办理评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：承办函只称已答复，没有验证实际解决情况。工作卡在这里，等你拿主意。\n依据：建议内容、答复记录与办理证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，把双方分歧说清楚",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "建议内容、答复记录与办理证明",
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
    "text": "分别核实答复和解决，由承办机关依法履职，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "npc.F4.2.4",
  "title": "代表建议办理：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：承办函只称已答复，没有验证实际解决情况。这周还得说明情况，你准备怎么办？\n依据：建议内容、答复记录与办理证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "代表建议办理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：承办函只称已答复，没有验证实际解决情况。这周还得说明情况，你准备怎么办？\n依据：建议内容、答复记录与办理证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，如实说明还没弄清的地方",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "代表建议办理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：承办函只称已答复，没有验证实际解决情况。这周还得说明情况，你准备怎么办？\n依据：建议内容、答复记录与办理证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，如实说明还没弄清的地方",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级代表建议监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：承办函只称已答复，没有验证实际解决情况。这周还得说明情况，你准备怎么办？\n依据：建议内容、答复记录与办理证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，如实说明还没弄清的地方",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国代表建议办理评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：承办函只称已答复，没有验证实际解决情况。这周还得说明情况，你准备怎么办？\n依据：建议内容、答复记录与办理证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，如实说明还没弄清的地方",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "建议内容、答复记录与办理证明",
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
    "text": "分别核实答复和解决，由承办机关依法履职，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "npc.F4.2.5",
  "title": "代表建议办理：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：承办函只称已答复，没有验证实际解决情况。有人建议先算完成、以后再补，你会怎么选？\n依据：建议内容、答复记录与办理证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "代表建议办理：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：承办函只称已答复，没有验证实际解决情况。有人建议先算完成、以后再补，你会怎么选？\n依据：建议内容、答复记录与办理证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，没做完就继续处理",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "代表建议办理：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：承办函只称已答复，没有验证实际解决情况。有人建议先算完成、以后再补，你会怎么选？\n依据：建议内容、答复记录与办理证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，没做完就继续处理",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级代表建议监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：承办函只称已答复，没有验证实际解决情况。有人建议先算完成、以后再补，你会怎么选？\n依据：建议内容、答复记录与办理证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，没做完就继续处理",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国代表建议办理评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：承办函只称已答复，没有验证实际解决情况。有人建议先算完成、以后再补，你会怎么选？\n依据：建议内容、答复记录与办理证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，没做完就继续处理",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "建议内容、答复记录与办理证明",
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
    "text": "分别核实答复和解决，由承办机关依法履职，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "party-lead.F4.2.0",
  "title": "决策落实监督：说法对不上",
  "body": "本镇承办机构与县级主管单位送来的两份资料对不上：部署数量被当成实际落实效果。这周就要答复，你准备怎么办？\n依据：决策清单、责任回报与效果证据。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "决策落实监督：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：部署数量被当成实际落实效果。这周就要答复，你准备怎么办？\n依据：决策清单、责任回报与效果证据。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "决策落实监督：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：部署数量被当成实际落实效果。这周就要答复，你准备怎么办？\n依据：决策清单、责任回报与效果证据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "决策落实监督：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：部署数量被当成实际落实效果。这周就要答复，你准备怎么办？\n依据：决策清单、责任回报与效果证据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级委员会决策评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：部署数量被当成实际落实效果。这周就要答复，你准备怎么办？\n依据：决策清单、责任回报与效果证据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央重大决策执行评估：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：部署数量被当成实际落实效果。这周就要答复，你准备怎么办？\n依据：决策清单、责任回报与效果证据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "决策清单、责任回报与效果证据",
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
    "text": "按真实效果评估落实，要求责任方依法纠正",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  "id": "party-lead.F4.2.1",
  "title": "决策落实监督：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：部署数量被当成实际落实效果。人手只够做一部分，你打算怎么安排？\n依据：决策清单、责任回报与效果证据。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "决策落实监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：部署数量被当成实际落实效果。人手只够做一部分，你打算怎么安排？\n依据：决策清单、责任回报与效果证据。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，再安排剩下的工作",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "决策落实监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：部署数量被当成实际落实效果。人手只够做一部分，你打算怎么安排？\n依据：决策清单、责任回报与效果证据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，再安排剩下的工作",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "决策落实监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：部署数量被当成实际落实效果。人手只够做一部分，你打算怎么安排？\n依据：决策清单、责任回报与效果证据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，再安排剩下的工作",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级委员会决策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：部署数量被当成实际落实效果。人手只够做一部分，你打算怎么安排？\n依据：决策清单、责任回报与效果证据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，再安排剩下的工作",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央重大决策执行评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：部署数量被当成实际落实效果。人手只够做一部分，你打算怎么安排？\n依据：决策清单、责任回报与效果证据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，再安排剩下的工作",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "决策清单、责任回报与效果证据",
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
    "text": "按真实效果评估落实，要求责任方依法纠正，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "party-lead",
  "ownerLine": "party-lead",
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
  "id": "party-lead.F4.2.3",
  "title": "决策落实监督：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：部署数量被当成实际落实效果。工作卡在这里，等你拿主意。\n依据：决策清单、责任回报与效果证据。\n边界：超出本镇职责，报县级主管机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "决策落实监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：部署数量被当成实际落实效果。工作卡在这里，等你拿主意。\n依据：决策清单、责任回报与效果证据。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，把双方分歧说清楚",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "决策落实监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：部署数量被当成实际落实效果。工作卡在这里，等你拿主意。\n依据：决策清单、责任回报与效果证据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，把双方分歧说清楚",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "决策落实监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：部署数量被当成实际落实效果。工作卡在这里，等你拿主意。\n依据：决策清单、责任回报与效果证据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，把双方分歧说清楚",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级委员会决策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：部署数量被当成实际落实效果。工作卡在这里，等你拿主意。\n依据：决策清单、责任回报与效果证据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，把双方分歧说清楚",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央重大决策执行评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：部署数量被当成实际落实效果。工作卡在这里，等你拿主意。\n依据：决策清单、责任回报与效果证据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，把双方分歧说清楚",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "决策清单、责任回报与效果证据",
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
    "text": "按真实效果评估落实，要求责任方依法纠正，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "party-lead.F4.2.4",
  "title": "决策落实监督：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：部署数量被当成实际落实效果。这周还得说明情况，你准备怎么办？\n依据：决策清单、责任回报与效果证据。\n边界：超出本镇职责，报县级主管机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "决策落实监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：部署数量被当成实际落实效果。这周还得说明情况，你准备怎么办？\n依据：决策清单、责任回报与效果证据。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，如实说明还没弄清的地方",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "决策落实监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：部署数量被当成实际落实效果。这周还得说明情况，你准备怎么办？\n依据：决策清单、责任回报与效果证据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，如实说明还没弄清的地方",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "决策落实监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：部署数量被当成实际落实效果。这周还得说明情况，你准备怎么办？\n依据：决策清单、责任回报与效果证据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，如实说明还没弄清的地方",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级委员会决策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：部署数量被当成实际落实效果。这周还得说明情况，你准备怎么办？\n依据：决策清单、责任回报与效果证据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，如实说明还没弄清的地方",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央重大决策执行评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：部署数量被当成实际落实效果。这周还得说明情况，你准备怎么办？\n依据：决策清单、责任回报与效果证据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，如实说明还没弄清的地方",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "决策清单、责任回报与效果证据",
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
    "text": "按真实效果评估落实，要求责任方依法纠正，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  "id": "party-lead.F4.2.5",
  "title": "决策落实监督：现在能算办完吗",
  "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：部署数量被当成实际落实效果。有人建议先算完成、以后再补，你会怎么选？\n依据：决策清单、责任回报与效果证据。\n边界：超出本镇职责，报县级主管机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "决策落实监督：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：部署数量被当成实际落实效果。有人建议先算完成、以后再补，你会怎么选？\n依据：决策清单、责任回报与效果证据。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，没做完就继续处理",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "决策落实监督：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：部署数量被当成实际落实效果。有人建议先算完成、以后再补，你会怎么选？\n依据：决策清单、责任回报与效果证据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，没做完就继续处理",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "决策落实监督：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：部署数量被当成实际落实效果。有人建议先算完成、以后再补，你会怎么选？\n依据：决策清单、责任回报与效果证据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，没做完就继续处理",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级委员会决策评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：部署数量被当成实际落实效果。有人建议先算完成、以后再补，你会怎么选？\n依据：决策清单、责任回报与效果证据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，没做完就继续处理",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央重大决策执行评估：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：部署数量被当成实际落实效果。有人建议先算完成、以后再补，你会怎么选？\n依据：决策清单、责任回报与效果证据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，没做完就继续处理",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "决策清单、责任回报与效果证据",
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
    "text": "按真实效果评估落实，要求责任方依法纠正，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "party-lead",
  "ownerLine": "party-lead",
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
  "id": "party-lead.F4.3.0",
  "title": "跨机关职责统筹：说法对不上",
  "body": "本镇承办机构与县级主管单位送来的两份资料对不上：协调纪要要求专业机关接受预设结论。这周就要答复，你准备怎么办？\n依据：法定职责、协调议题与原始意见。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "跨机关职责统筹：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：协调纪要要求专业机关接受预设结论。这周就要答复，你准备怎么办？\n依据：法定职责、协调议题与原始意见。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "跨机关职责统筹：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：协调纪要要求专业机关接受预设结论。这周就要答复，你准备怎么办？\n依据：法定职责、协调议题与原始意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "跨机关职责统筹：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：协调纪要要求专业机关接受预设结论。这周就要答复，你准备怎么办？\n依据：法定职责、协调议题与原始意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级跨机关协调：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：协调纪要要求专业机关接受预设结论。这周就要答复，你准备怎么办？\n依据：法定职责、协调议题与原始意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央跨部门政策协调：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：协调纪要要求专业机关接受预设结论。这周就要答复，你准备怎么办？\n依据：法定职责、协调议题与原始意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "法定职责、协调议题与原始意见",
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
    "text": "明确协调边界，不代替执法、司法和监察机关作具体结论",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  "id": "party-lead.F4.3.1",
  "title": "跨机关职责统筹：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：协调纪要要求专业机关接受预设结论。人手只够做一部分，你打算怎么安排？\n依据：法定职责、协调议题与原始意见。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "跨机关职责统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协调纪要要求专业机关接受预设结论。人手只够做一部分，你打算怎么安排？\n依据：法定职责、协调议题与原始意见。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，再安排剩下的工作",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "跨机关职责统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协调纪要要求专业机关接受预设结论。人手只够做一部分，你打算怎么安排？\n依据：法定职责、协调议题与原始意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，再安排剩下的工作",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "跨机关职责统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协调纪要要求专业机关接受预设结论。人手只够做一部分，你打算怎么安排？\n依据：法定职责、协调议题与原始意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，再安排剩下的工作",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级跨机关协调：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协调纪要要求专业机关接受预设结论。人手只够做一部分，你打算怎么安排？\n依据：法定职责、协调议题与原始意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，再安排剩下的工作",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央跨部门政策协调：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协调纪要要求专业机关接受预设结论。人手只够做一部分，你打算怎么安排？\n依据：法定职责、协调议题与原始意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，再安排剩下的工作",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "法定职责、协调议题与原始意见",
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
    "text": "明确协调边界，不代替执法、司法和监察机关作具体结论，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "party-lead",
  "ownerLine": "party-lead",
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
  "id": "party-lead.F4.3.3",
  "title": "跨机关职责统筹：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：协调纪要要求专业机关接受预设结论。工作卡在这里，等你拿主意。\n依据：法定职责、协调议题与原始意见。\n边界：超出本镇职责，报县级主管机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "跨机关职责统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协调纪要要求专业机关接受预设结论。工作卡在这里，等你拿主意。\n依据：法定职责、协调议题与原始意见。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，把双方分歧说清楚",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "跨机关职责统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协调纪要要求专业机关接受预设结论。工作卡在这里，等你拿主意。\n依据：法定职责、协调议题与原始意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，把双方分歧说清楚",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "跨机关职责统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协调纪要要求专业机关接受预设结论。工作卡在这里，等你拿主意。\n依据：法定职责、协调议题与原始意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，把双方分歧说清楚",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级跨机关协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协调纪要要求专业机关接受预设结论。工作卡在这里，等你拿主意。\n依据：法定职责、协调议题与原始意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，把双方分歧说清楚",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央跨部门政策协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协调纪要要求专业机关接受预设结论。工作卡在这里，等你拿主意。\n依据：法定职责、协调议题与原始意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，把双方分歧说清楚",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "法定职责、协调议题与原始意见",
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
    "text": "明确协调边界，不代替执法、司法和监察机关作具体结论，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "party-lead.F4.3.4",
  "title": "跨机关职责统筹：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：协调纪要要求专业机关接受预设结论。这周还得说明情况，你准备怎么办？\n依据：法定职责、协调议题与原始意见。\n边界：超出本镇职责，报县级主管机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "跨机关职责统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协调纪要要求专业机关接受预设结论。这周还得说明情况，你准备怎么办？\n依据：法定职责、协调议题与原始意见。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，如实说明还没弄清的地方",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "跨机关职责统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协调纪要要求专业机关接受预设结论。这周还得说明情况，你准备怎么办？\n依据：法定职责、协调议题与原始意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，如实说明还没弄清的地方",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "跨机关职责统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协调纪要要求专业机关接受预设结论。这周还得说明情况，你准备怎么办？\n依据：法定职责、协调议题与原始意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，如实说明还没弄清的地方",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级跨机关协调：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协调纪要要求专业机关接受预设结论。这周还得说明情况，你准备怎么办？\n依据：法定职责、协调议题与原始意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，如实说明还没弄清的地方",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央跨部门政策协调：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协调纪要要求专业机关接受预设结论。这周还得说明情况，你准备怎么办？\n依据：法定职责、协调议题与原始意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，如实说明还没弄清的地方",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "法定职责、协调议题与原始意见",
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
    "text": "明确协调边界，不代替执法、司法和监察机关作具体结论，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  "id": "party-lead.F4.3.5",
  "title": "跨机关职责统筹：现在能算办完吗",
  "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：协调纪要要求专业机关接受预设结论。有人建议先算完成、以后再补，你会怎么选？\n依据：法定职责、协调议题与原始意见。\n边界：超出本镇职责，报县级主管机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "跨机关职责统筹：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：协调纪要要求专业机关接受预设结论。有人建议先算完成、以后再补，你会怎么选？\n依据：法定职责、协调议题与原始意见。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，没做完就继续处理",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "跨机关职责统筹：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：协调纪要要求专业机关接受预设结论。有人建议先算完成、以后再补，你会怎么选？\n依据：法定职责、协调议题与原始意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，没做完就继续处理",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "跨机关职责统筹：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：协调纪要要求专业机关接受预设结论。有人建议先算完成、以后再补，你会怎么选？\n依据：法定职责、协调议题与原始意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，没做完就继续处理",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级跨机关协调：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：协调纪要要求专业机关接受预设结论。有人建议先算完成、以后再补，你会怎么选？\n依据：法定职责、协调议题与原始意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，没做完就继续处理",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央跨部门政策协调：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：协调纪要要求专业机关接受预设结论。有人建议先算完成、以后再补，你会怎么选？\n依据：法定职责、协调议题与原始意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，没做完就继续处理",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "法定职责、协调议题与原始意见",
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
    "text": "明确协调边界，不代替执法、司法和监察机关作具体结论，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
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
   "index": 3,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "party-lead",
  "ownerLine": "party-lead",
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
  "id": "party-lead.F4.4.0",
  "title": "民生政策评估：说法对不上",
  "body": "本镇承办机构与县级主管单位送来的两份资料对不上：报告只列投入，未验证不同群体的真实覆盖。这周就要答复，你准备怎么办？\n依据：政策依据、覆盖资料与群众反馈。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "民生政策评估：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：报告只列投入，未验证不同群体的真实覆盖。这周就要答复，你准备怎么办？\n依据：政策依据、覆盖资料与群众反馈。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "民生政策评估：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：报告只列投入，未验证不同群体的真实覆盖。这周就要答复，你准备怎么办？\n依据：政策依据、覆盖资料与群众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民生政策评估：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：报告只列投入，未验证不同群体的真实覆盖。这周就要答复，你准备怎么办？\n依据：政策依据、覆盖资料与群众反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级民生政策统筹：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：报告只列投入，未验证不同群体的真实覆盖。这周就要答复，你准备怎么办？\n依据：政策依据、覆盖资料与群众反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央民生政策协调：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：报告只列投入，未验证不同群体的真实覆盖。这周就要答复，你准备怎么办？\n依据：政策依据、覆盖资料与群众反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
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
    "text": "研究真实覆盖与资源约束，个案由有权机关依法办理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  "id": "party-lead.F4.4.1",
  "title": "民生政策评估：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：报告只列投入，未验证不同群体的真实覆盖。人手只够做一部分，你打算怎么安排？\n依据：政策依据、覆盖资料与群众反馈。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "民生政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：报告只列投入，未验证不同群体的真实覆盖。人手只够做一部分，你打算怎么安排？\n依据：政策依据、覆盖资料与群众反馈。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，再安排剩下的工作",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "民生政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：报告只列投入，未验证不同群体的真实覆盖。人手只够做一部分，你打算怎么安排？\n依据：政策依据、覆盖资料与群众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，再安排剩下的工作",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民生政策评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：报告只列投入，未验证不同群体的真实覆盖。人手只够做一部分，你打算怎么安排？\n依据：政策依据、覆盖资料与群众反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，再安排剩下的工作",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级民生政策统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：报告只列投入，未验证不同群体的真实覆盖。人手只够做一部分，你打算怎么安排？\n依据：政策依据、覆盖资料与群众反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，再安排剩下的工作",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央民生政策协调：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：报告只列投入，未验证不同群体的真实覆盖。人手只够做一部分，你打算怎么安排？\n依据：政策依据、覆盖资料与群众反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，再安排剩下的工作",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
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
    "text": "研究真实覆盖与资源约束，个案由有权机关依法办理，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "party-lead",
  "ownerLine": "party-lead",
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
  "id": "party-lead.F4.4.2",
  "title": "民生政策评估：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：报告只列投入，未验证不同群体的真实覆盖。你准备怎么向对方说明情况？\n依据：政策依据、覆盖资料与群众反馈。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "民生政策评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：报告只列投入，未验证不同群体的真实覆盖。你准备怎么向对方说明情况？\n依据：政策依据、覆盖资料与群众反馈。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，回头问问是否真的解决",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "民生政策评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：报告只列投入，未验证不同群体的真实覆盖。你准备怎么向对方说明情况？\n依据：政策依据、覆盖资料与群众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，回头问问是否真的解决",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "民生政策评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：报告只列投入，未验证不同群体的真实覆盖。你准备怎么向对方说明情况？\n依据：政策依据、覆盖资料与群众反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，回头问问是否真的解决",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级民生政策统筹：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：报告只列投入，未验证不同群体的真实覆盖。你准备怎么向对方说明情况？\n依据：政策依据、覆盖资料与群众反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，回头问问是否真的解决",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央民生政策协调：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：报告只列投入，未验证不同群体的真实覆盖。你准备怎么向对方说明情况？\n依据：政策依据、覆盖资料与群众反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，回头问问是否真的解决",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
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
    "text": "研究真实覆盖与资源约束，个案由有权机关依法办理，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 2,
   "internal": false
  },
  "slots": {},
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
  "id": "party-lead.F4.4.3",
  "title": "民生政策评估：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：报告只列投入，未验证不同群体的真实覆盖。工作卡在这里，等你拿主意。\n依据：政策依据、覆盖资料与群众反馈。\n边界：超出本镇职责，报县级主管机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "民生政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：报告只列投入，未验证不同群体的真实覆盖。工作卡在这里，等你拿主意。\n依据：政策依据、覆盖资料与群众反馈。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，把双方分歧说清楚",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "民生政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：报告只列投入，未验证不同群体的真实覆盖。工作卡在这里，等你拿主意。\n依据：政策依据、覆盖资料与群众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，把双方分歧说清楚",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "民生政策评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：报告只列投入，未验证不同群体的真实覆盖。工作卡在这里，等你拿主意。\n依据：政策依据、覆盖资料与群众反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，把双方分歧说清楚",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级民生政策统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：报告只列投入，未验证不同群体的真实覆盖。工作卡在这里，等你拿主意。\n依据：政策依据、覆盖资料与群众反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，把双方分歧说清楚",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央民生政策协调：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：报告只列投入，未验证不同群体的真实覆盖。工作卡在这里，等你拿主意。\n依据：政策依据、覆盖资料与群众反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，把双方分歧说清楚",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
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
    "text": "研究真实覆盖与资源约束，个案由有权机关依法办理，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "party-lead.F4.4.4",
  "title": "民生政策评估：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：报告只列投入，未验证不同群体的真实覆盖。这周还得说明情况，你准备怎么办？\n依据：政策依据、覆盖资料与群众反馈。\n边界：超出本镇职责，报县级主管机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "民生政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告只列投入，未验证不同群体的真实覆盖。这周还得说明情况，你准备怎么办？\n依据：政策依据、覆盖资料与群众反馈。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，如实说明还没弄清的地方",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "民生政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告只列投入，未验证不同群体的真实覆盖。这周还得说明情况，你准备怎么办？\n依据：政策依据、覆盖资料与群众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，如实说明还没弄清的地方",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "民生政策评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告只列投入，未验证不同群体的真实覆盖。这周还得说明情况，你准备怎么办？\n依据：政策依据、覆盖资料与群众反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，如实说明还没弄清的地方",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级民生政策统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告只列投入，未验证不同群体的真实覆盖。这周还得说明情况，你准备怎么办？\n依据：政策依据、覆盖资料与群众反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，如实说明还没弄清的地方",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央民生政策协调：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报告只列投入，未验证不同群体的真实覆盖。这周还得说明情况，你准备怎么办？\n依据：政策依据、覆盖资料与群众反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，如实说明还没弄清的地方",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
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
    "text": "研究真实覆盖与资源约束，个案由有权机关依法办理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  "id": "party-lead.F4.4.5",
  "title": "民生政策评估：现在能算办完吗",
  "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：报告只列投入，未验证不同群体的真实覆盖。有人建议先算完成、以后再补，你会怎么选？\n依据：政策依据、覆盖资料与群众反馈。\n边界：超出本镇职责，报县级主管机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "民生政策评估：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：报告只列投入，未验证不同群体的真实覆盖。有人建议先算完成、以后再补，你会怎么选？\n依据：政策依据、覆盖资料与群众反馈。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，没做完就继续处理",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "民生政策评估：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：报告只列投入，未验证不同群体的真实覆盖。有人建议先算完成、以后再补，你会怎么选？\n依据：政策依据、覆盖资料与群众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，没做完就继续处理",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "民生政策评估：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：报告只列投入，未验证不同群体的真实覆盖。有人建议先算完成、以后再补，你会怎么选？\n依据：政策依据、覆盖资料与群众反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，没做完就继续处理",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级民生政策统筹：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：报告只列投入，未验证不同群体的真实覆盖。有人建议先算完成、以后再补，你会怎么选？\n依据：政策依据、覆盖资料与群众反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，没做完就继续处理",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央民生政策协调：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：报告只列投入，未验证不同群体的真实覆盖。有人建议先算完成、以后再补，你会怎么选？\n依据：政策依据、覆盖资料与群众反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "研究真实覆盖与资源约束，个案由有权机关依法办理，没做完就继续处理",
     "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "政策依据、覆盖资料与群众反馈",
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
    "text": "研究真实覆盖与资源约束，个案由有权机关依法办理，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究依据与效果完整的部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "party-lead",
  "ownerLine": "party-lead",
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
  "id": "party-lead.F4.5.0",
  "title": "风险信息研判：说法对不上",
  "body": "本镇承办机构与县级主管单位送来的两份资料对不上：初步线索被写成确定风险，核实来源未说明。这周就要答复，你准备怎么办？\n依据：信息来源、专业评估与核实状态。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "风险信息研判：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：初步线索被写成确定风险，核实来源未说明。这周就要答复，你准备怎么办？\n依据：信息来源、专业评估与核实状态。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "风险信息研判：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：初步线索被写成确定风险，核实来源未说明。这周就要答复，你准备怎么办？\n依据：信息来源、专业评估与核实状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "风险信息研判：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：初步线索被写成确定风险，核实来源未说明。这周就要答复，你准备怎么办？\n依据：信息来源、专业评估与核实状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级重大风险会商：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：初步线索被写成确定风险，核实来源未说明。这周就要答复，你准备怎么办？\n依据：信息来源、专业评估与核实状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央重大风险研判：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：初步线索被写成确定风险，核实来源未说明。这周就要答复，你准备怎么办？\n依据：信息来源、专业评估与核实状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "信息来源、专业评估与核实状态",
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
    "text": "区分线索和事实，按职责组织研判与依法反馈",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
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
   "index": 5,
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  "id": "party-lead.F4.5.1",
  "title": "风险信息研判：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：初步线索被写成确定风险，核实来源未说明。人手只够做一部分，你打算怎么安排？\n依据：信息来源、专业评估与核实状态。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "风险信息研判：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：初步线索被写成确定风险，核实来源未说明。人手只够做一部分，你打算怎么安排？\n依据：信息来源、专业评估与核实状态。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，再安排剩下的工作",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "风险信息研判：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：初步线索被写成确定风险，核实来源未说明。人手只够做一部分，你打算怎么安排？\n依据：信息来源、专业评估与核实状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，再安排剩下的工作",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "风险信息研判：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：初步线索被写成确定风险，核实来源未说明。人手只够做一部分，你打算怎么安排？\n依据：信息来源、专业评估与核实状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，再安排剩下的工作",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级重大风险会商：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：初步线索被写成确定风险，核实来源未说明。人手只够做一部分，你打算怎么安排？\n依据：信息来源、专业评估与核实状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，再安排剩下的工作",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央重大风险研判：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：初步线索被写成确定风险，核实来源未说明。人手只够做一部分，你打算怎么安排？\n依据：信息来源、专业评估与核实状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，再安排剩下的工作",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "信息来源、专业评估与核实状态",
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
    "text": "区分线索和事实，按职责组织研判与依法反馈，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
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
   "index": 5,
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "party-lead",
  "ownerLine": "party-lead",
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
  "id": "party-lead.F4.5.3",
  "title": "风险信息研判：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：初步线索被写成确定风险，核实来源未说明。工作卡在这里，等你拿主意。\n依据：信息来源、专业评估与核实状态。\n边界：超出本镇职责，报县级主管机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "风险信息研判：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：初步线索被写成确定风险，核实来源未说明。工作卡在这里，等你拿主意。\n依据：信息来源、专业评估与核实状态。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，把双方分歧说清楚",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "风险信息研判：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：初步线索被写成确定风险，核实来源未说明。工作卡在这里，等你拿主意。\n依据：信息来源、专业评估与核实状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，把双方分歧说清楚",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "风险信息研判：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：初步线索被写成确定风险，核实来源未说明。工作卡在这里，等你拿主意。\n依据：信息来源、专业评估与核实状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，把双方分歧说清楚",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级重大风险会商：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：初步线索被写成确定风险，核实来源未说明。工作卡在这里，等你拿主意。\n依据：信息来源、专业评估与核实状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，把双方分歧说清楚",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央重大风险研判：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：初步线索被写成确定风险，核实来源未说明。工作卡在这里，等你拿主意。\n依据：信息来源、专业评估与核实状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，把双方分歧说清楚",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "信息来源、专业评估与核实状态",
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
    "text": "区分线索和事实，按职责组织研判与依法反馈，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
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
   "index": 5,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@party",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "party-lead.F4.5.4",
  "title": "风险信息研判：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：初步线索被写成确定风险，核实来源未说明。这周还得说明情况，你准备怎么办？\n依据：信息来源、专业评估与核实状态。\n边界：超出本镇职责，报县级主管机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "风险信息研判：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：初步线索被写成确定风险，核实来源未说明。这周还得说明情况，你准备怎么办？\n依据：信息来源、专业评估与核实状态。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，如实说明还没弄清的地方",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "风险信息研判：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：初步线索被写成确定风险，核实来源未说明。这周还得说明情况，你准备怎么办？\n依据：信息来源、专业评估与核实状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，如实说明还没弄清的地方",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "风险信息研判：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：初步线索被写成确定风险，核实来源未说明。这周还得说明情况，你准备怎么办？\n依据：信息来源、专业评估与核实状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，如实说明还没弄清的地方",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级重大风险会商：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：初步线索被写成确定风险，核实来源未说明。这周还得说明情况，你准备怎么办？\n依据：信息来源、专业评估与核实状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，如实说明还没弄清的地方",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央重大风险研判：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：初步线索被写成确定风险，核实来源未说明。这周还得说明情况，你准备怎么办？\n依据：信息来源、专业评估与核实状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，如实说明还没弄清的地方",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "信息来源、专业评估与核实状态",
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
    "text": "区分线索和事实，按职责组织研判与依法反馈，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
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
   "index": 5,
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  "id": "party-lead.F4.5.5",
  "title": "风险信息研判：现在能算办完吗",
  "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：初步线索被写成确定风险，核实来源未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：信息来源、专业评估与核实状态。\n边界：超出本镇职责，报县级主管机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "风险信息研判：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：初步线索被写成确定风险，核实来源未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：信息来源、专业评估与核实状态。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，没做完就继续处理",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "风险信息研判：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：初步线索被写成确定风险，核实来源未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：信息来源、专业评估与核实状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，没做完就继续处理",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "风险信息研判：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：初步线索被写成确定风险，核实来源未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：信息来源、专业评估与核实状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，没做完就继续处理",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级重大风险会商：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：初步线索被写成确定风险，核实来源未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：信息来源、专业评估与核实状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，没做完就继续处理",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央重大风险研判：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：初步线索被写成确定风险，核实来源未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：信息来源、专业评估与核实状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，没做完就继续处理",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "信息来源、专业评估与核实状态",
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
    "text": "区分线索和事实，按职责组织研判与依法反馈，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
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
   "index": 5,
   "kind": 5,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "party-lead",
  "ownerLine": "party-lead",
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
  "id": "dev.FN.macro-planning",
  "title": "中期规划目标评估：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：报送把跨地区共建的产能两次计入增量，拟用该增量调整下一阶段支持范围。这周还得说明情况，你准备怎么办？\n依据：规划指标定义、共建协议、分地区完成表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "中期规划目标评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报送把跨地区共建的产能两次计入增量，拟用该增量调整下一阶段支持范围。这周还得说明情况，你准备怎么办？\n依据：规划指标定义、共建协议、分地区完成表。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按归属统一核算增量，再对比不同改革方案的受益和负担，如实说明还没弄清的地方",
     "先发布不受归属争议影响的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "规划指标定义、共建协议、分地区完成表",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "中期规划目标评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报送把跨地区共建的产能两次计入增量，拟用该增量调整下一阶段支持范围。这周还得说明情况，你准备怎么办？\n依据：规划指标定义、共建协议、分地区完成表。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按归属统一核算增量，再对比不同改革方案的受益和负担，如实说明还没弄清的地方",
     "先发布不受归属争议影响的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "规划指标定义、共建协议、分地区完成表",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域区域协调指标评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报送把跨地区共建的产能两次计入增量，拟用该增量调整下一阶段支持范围。这周还得说明情况，你准备怎么办？\n依据：规划指标定义、共建协议、分地区完成表。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按归属统一核算增量，再对比不同改革方案的受益和负担，如实说明还没弄清的地方",
     "先发布不受归属争议影响的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "规划指标定义、共建协议、分地区完成表",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国规划中期评估与改革衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：报送把跨地区共建的产能两次计入增量，拟用该增量调整下一阶段支持范围。这周还得说明情况，你准备怎么办？\n依据：规划指标定义、共建协议、分地区完成表。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按归属统一核算增量，再对比不同改革方案的受益和负担，如实说明还没弄清的地方",
     "先发布不受归属争议影响的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "规划指标定义、共建协议、分地区完成表",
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
    "text": "按归属统一核算增量，再对比不同改革方案的受益和负担，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布不受归属争议影响的指标；剩下的约好谁来做、什么时候做",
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
   "functionKey": "dev.macro-planning",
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
  ]
 },
 {
  "id": "dev.FN.trade-circulation",
  "title": "生活物资流通节点：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：新方案撤并集散点后，生鲜转运时长超出商户原约定的运送时限。人手只够做一部分，你打算怎么安排？\n依据：配送时段表、站点服务记录、商户履约约定。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "生活物资流通节点：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：新方案撤并集散点后，生鲜转运时长超出商户原约定的运送时限。人手只够做一部分，你打算怎么安排？\n依据：配送时段表、站点服务记录、商户履约约定。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按实际到货时限重新划分服务范围，保留可负担的替代节点，再安排剩下的工作",
     "先维持受影响片区原有集散服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "配送时段表、站点服务记录、商户履约约定",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "生活物资流通节点：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：新方案撤并集散点后，生鲜转运时长超出商户原约定的运送时限。人手只够做一部分，你打算怎么安排？\n依据：配送时段表、站点服务记录、商户履约约定。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按实际到货时限重新划分服务范围，保留可负担的替代节点，再安排剩下的工作",
     "先维持受影响片区原有集散服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "配送时段表、站点服务记录、商户履约约定",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域生活物资流通网络：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：新方案撤并集散点后，生鲜转运时长超出商户原约定的运送时限。人手只够做一部分，你打算怎么安排？\n依据：配送时段表、站点服务记录、商户履约约定。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按实际到货时限重新划分服务范围，保留可负担的替代节点，再安排剩下的工作",
     "先维持受影响片区原有集散服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "配送时段表、站点服务记录、商户履约约定",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国流通网络与统一市场衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：新方案撤并集散点后，生鲜转运时长超出商户原约定的运送时限。人手只够做一部分，你打算怎么安排？\n依据：配送时段表、站点服务记录、商户履约约定。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按实际到货时限重新划分服务范围，保留可负担的替代节点，再安排剩下的工作",
     "先维持受影响片区原有集散服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "配送时段表、站点服务记录、商户履约约定",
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
    "text": "按实际到货时限重新划分服务范围，保留可负担的替代节点，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先维持受影响片区原有集散服务；剩下的约好谁来做、什么时候做",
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
   "functionKey": "dev.trade-circulation",
   "kind": 1,
   "internal": false
  },
  "slots": {},
  "portfolio": false,
  "foundationDaily": true,
  "achievement": "business",
  "line": "dev",
  "ownerLine": "dev",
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
  "id": "govOffice.FN.documents",
  "title": "政府请示及议程审核：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：一个待研究事项的会签附件混入已经签发的通知，承办方拟按已定方案开始执行。这周就要答复，你准备怎么办？\n依据：签发单、会签意见、会议议程和版本号。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政府请示及议程审核：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：一个待研究事项的会签附件混入已经签发的通知，承办方拟按已定方案开始执行。这周就要答复，你准备怎么办？\n依据：签发单、会签意见、会议议程和版本号。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分征求意见、集体研究与正式签发三阶段，按程序撤回错发材料",
     "先转交完成签发且不涉及争议的文件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "签发单、会签意见、会议议程和版本号",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政府请示及议程审核：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：一个待研究事项的会签附件混入已经签发的通知，承办方拟按已定方案开始执行。这周就要答复，你准备怎么办？\n依据：签发单、会签意见、会议议程和版本号。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分征求意见、集体研究与正式签发三阶段，按程序撤回错发材料",
     "先转交完成签发且不涉及争议的文件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "签发单、会签意见、会议议程和版本号",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级政府会签与公文审核：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：一个待研究事项的会签附件混入已经签发的通知，承办方拟按已定方案开始执行。这周就要答复，你准备怎么办？\n依据：签发单、会签意见、会议议程和版本号。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分征求意见、集体研究与正式签发三阶段，按程序撤回错发材料",
     "先转交完成签发且不涉及争议的文件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "签发单、会签意见、会议议程和版本号",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央政府会务与请示办理：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：一个待研究事项的会签附件混入已经签发的通知，承办方拟按已定方案开始执行。这周就要答复，你准备怎么办？\n依据：签发单、会签意见、会议议程和版本号。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分征求意见、集体研究与正式签发三阶段，按程序撤回错发材料",
     "先转交完成签发且不涉及争议的文件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "签发单、会签意见、会议议程和版本号",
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
    "text": "区分征求意见、集体研究与正式签发三阶段，按程序撤回错发材料",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先转交完成签发且不涉及争议的文件；剩下的约好谁来做、什么时候做",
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
   "functionKey": "govOffice.documents",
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
  "id": "mca.FN.community",
  "title": "社区居民议事服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：同一楼片的议事通知只发给物业，租住居民直到决议公布才得知方案。工作卡在这里，等你拿主意。\n依据：通知送达记录、居民意见、议事规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "社区居民议事服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一楼片的议事通知只发给物业，租住居民直到决议公布才得知方案。工作卡在这里，等你拿主意。\n依据：通知送达记录、居民意见、议事规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依照议事程序补听受影响居民意见，区分居民自治决定与行政事项，把双方分歧说清楚",
     "先恢复已确认受影响人群的意见提交渠道；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "通知送达记录、居民意见、议事规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "社区居民议事服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一楼片的议事通知只发给物业，租住居民直到决议公布才得知方案。工作卡在这里，等你拿主意。\n依据：通知送达记录、居民意见、议事规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依照议事程序补听受影响居民意见，区分居民自治决定与行政事项，把双方分歧说清楚",
     "先恢复已确认受影响人群的意见提交渠道；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "通知送达记录、居民意见、议事规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域基层社区治理制度复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一楼片的议事通知只发给物业，租住居民直到决议公布才得知方案。工作卡在这里，等你拿主意。\n依据：通知送达记录、居民意见、议事规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依照议事程序补听受影响居民意见，区分居民自治决定与行政事项，把双方分歧说清楚",
     "先恢复已确认受影响人群的意见提交渠道；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "通知送达记录、居民意见、议事规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国社区自治服务规范评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：同一楼片的议事通知只发给物业，租住居民直到决议公布才得知方案。工作卡在这里，等你拿主意。\n依据：通知送达记录、居民意见、议事规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依照议事程序补听受影响居民意见，区分居民自治决定与行政事项，把双方分歧说清楚",
     "先恢复已确认受影响人群的意见提交渠道；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "通知送达记录、居民意见、议事规则",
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
    "text": "依照议事程序补听受影响居民意见，区分居民自治决定与行政事项，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复已确认受影响人群的意见提交渠道；剩下的约好谁来做、什么时候做",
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
   "functionKey": "mca.community",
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
  "id": "mee.FN.solid-soil",
  "title": "建设地块土壤复核：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：原用途调查只覆盖地表，变更使用方案未回应地下水异常点。工作卡在这里，等你拿主意。\n依据：调查报告、采样边界、用途变更文件。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "建设地块土壤复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：原用途调查只覆盖地表，变更使用方案未回应地下水异常点。工作卡在这里，等你拿主意。\n依据：调查报告、采样边界、用途变更文件。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "组织补查异常区域，依法分类处理环境条件并衔接土地用途审查，把双方分歧说清楚",
     "先核验采样与历史用途资料齐全的范围；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "调查报告、采样边界、用途变更文件",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "建设地块土壤复核：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：原用途调查只覆盖地表，变更使用方案未回应地下水异常点。工作卡在这里，等你拿主意。\n依据：调查报告、采样边界、用途变更文件。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "组织补查异常区域，依法分类处理环境条件并衔接土地用途审查，把双方分歧说清楚",
     "先核验采样与历史用途资料齐全的范围；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "调查报告、采样边界、用途变更文件",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域土壤环境治理衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：原用途调查只覆盖地表，变更使用方案未回应地下水异常点。工作卡在这里，等你拿主意。\n依据：调查报告、采样边界、用途变更文件。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "组织补查异常区域，依法分类处理环境条件并衔接土地用途审查，把双方分歧说清楚",
     "先核验采样与历史用途资料齐全的范围；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "调查报告、采样边界、用途变更文件",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国土壤与地下水污染防治评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：原用途调查只覆盖地表，变更使用方案未回应地下水异常点。工作卡在这里，等你拿主意。\n依据：调查报告、采样边界、用途变更文件。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "组织补查异常区域，依法分类处理环境条件并衔接土地用途审查，把双方分歧说清楚",
     "先核验采样与历史用途资料齐全的范围；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "调查报告、采样边界、用途变更文件",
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
    "text": "组织补查异常区域，依法分类处理环境条件并衔接土地用途审查，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验采样与历史用途资料齐全的范围；剩下的约好谁来做、什么时候做",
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
   "functionKey": "mee.solid-soil",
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
  "id": "culture.FN.tourism-resources",
  "title": "旅游线路承载论证：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：新增线路的承载核算用景区总面积，实际开放时段和受保护区段未扣除。人手只够做一部分，你打算怎么安排？\n依据：资源调查图、实际开放记录、保护要求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "旅游线路承载论证：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：新增线路的承载核算用景区总面积，实际开放时段和受保护区段未扣除。人手只够做一部分，你打算怎么安排？\n依据：资源调查图、实际开放记录、保护要求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按开放和保护条件重算承载，超出权限的用地与保护事项依法送审，再安排剩下的工作",
     "先安排有独立通行能力且责任明确的线路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资源调查图、实际开放记录、保护要求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "旅游线路承载论证：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：新增线路的承载核算用景区总面积，实际开放时段和受保护区段未扣除。人手只够做一部分，你打算怎么安排？\n依据：资源调查图、实际开放记录、保护要求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按开放和保护条件重算承载，超出权限的用地与保护事项依法送审，再安排剩下的工作",
     "先安排有独立通行能力且责任明确的线路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资源调查图、实际开放记录、保护要求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域旅游资源利用评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：新增线路的承载核算用景区总面积，实际开放时段和受保护区段未扣除。人手只够做一部分，你打算怎么安排？\n依据：资源调查图、实际开放记录、保护要求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按开放和保护条件重算承载，超出权限的用地与保护事项依法送审，再安排剩下的工作",
     "先安排有独立通行能力且责任明确的线路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资源调查图、实际开放记录、保护要求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国旅游资源开发和保护衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：新增线路的承载核算用景区总面积，实际开放时段和受保护区段未扣除。人手只够做一部分，你打算怎么安排？\n依据：资源调查图、实际开放记录、保护要求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按开放和保护条件重算承载，超出权限的用地与保护事项依法送审，再安排剩下的工作",
     "先安排有独立通行能力且责任明确的线路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "资源调查图、实际开放记录、保护要求",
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
    "text": "按开放和保护条件重算承载，超出权限的用地与保护事项依法送审，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排有独立通行能力且责任明确的线路；剩下的约好谁来做、什么时候做",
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
   "functionKey": "culture.tourism-resources",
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
  "id": "polaff.FN.reform",
  "title": "政法服务流程改革调研：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：试行流程把两个机关的转介计成同一个结案指标，独立审查和实际纠错没有体现。这周还得说明情况，你准备怎么办？\n依据：试点方案、权责清单、办理统计与原始记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "政法服务流程改革调研：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：试行流程把两个机关的转介计成同一个结案指标，独立审查和实际纠错没有体现。这周还得说明情况，你准备怎么办？\n依据：试点方案、权责清单、办理统计与原始记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别核对各机关程序阶段和履职成效，只提出改革建议，不干预个案认定，如实说明还没弄清的地方",
     "先整理有完整办理节点和材料的流程；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "试点方案、权责清单、办理统计与原始记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "政法服务流程改革调研：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：试行流程把两个机关的转介计成同一个结案指标，独立审查和实际纠错没有体现。这周还得说明情况，你准备怎么办？\n依据：试点方案、权责清单、办理统计与原始记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别核对各机关程序阶段和履职成效，只提出改革建议，不干预个案认定，如实说明还没弄清的地方",
     "先整理有完整办理节点和材料的流程；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "试点方案、权责清单、办理统计与原始记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域政法程序改革评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：试行流程把两个机关的转介计成同一个结案指标，独立审查和实际纠错没有体现。这周还得说明情况，你准备怎么办？\n依据：试点方案、权责清单、办理统计与原始记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别核对各机关程序阶段和履职成效，只提出改革建议，不干预个案认定，如实说明还没弄清的地方",
     "先整理有完整办理节点和材料的流程；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "试点方案、权责清单、办理统计与原始记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国政法改革政策衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：试行流程把两个机关的转介计成同一个结案指标，独立审查和实际纠错没有体现。这周还得说明情况，你准备怎么办？\n依据：试点方案、权责清单、办理统计与原始记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别核对各机关程序阶段和履职成效，只提出改革建议，不干预个案认定，如实说明还没弄清的地方",
     "先整理有完整办理节点和材料的流程；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "试点方案、权责清单、办理统计与原始记录",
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
    "text": "分别核对各机关程序阶段和履职成效，只提出改革建议，不干预个案认定，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理有完整办理节点和材料的流程；剩下的约好谁来做、什么时候做",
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
   "functionKey": "polaff.reform",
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
  "id": "united.FN.policy-and-law",
  "title": "统战政策说明核对：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：各地宣传口径引用了旧规定，已公开材料没有解释新旧适用期间。这周还得说明情况，你准备怎么办？\n依据：有效政策、宣传稿版本、下级反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "统战政策说明核对：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各地宣传口径引用了旧规定，已公开材料没有解释新旧适用期间。这周还得说明情况，你准备怎么办？\n依据：有效政策、宣传稿版本、下级反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分现行制度和过渡安排，统一报送指引并转有权部门答复个案，如实说明还没弄清的地方",
     "先更正时点和适用对象已明确的解释；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效政策、宣传稿版本、下级反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "统战政策说明核对：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各地宣传口径引用了旧规定，已公开材料没有解释新旧适用期间。这周还得说明情况，你准备怎么办？\n依据：有效政策、宣传稿版本、下级反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分现行制度和过渡安排，统一报送指引并转有权部门答复个案，如实说明还没弄清的地方",
     "先更正时点和适用对象已明确的解释；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效政策、宣传稿版本、下级反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域统战规则执行指导：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各地宣传口径引用了旧规定，已公开材料没有解释新旧适用期间。这周还得说明情况，你准备怎么办？\n依据：有效政策、宣传稿版本、下级反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分现行制度和过渡安排，统一报送指引并转有权部门答复个案，如实说明还没弄清的地方",
     "先更正时点和适用对象已明确的解释；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效政策、宣传稿版本、下级反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国统战政策与法治工作评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：各地宣传口径引用了旧规定，已公开材料没有解释新旧适用期间。这周还得说明情况，你准备怎么办？\n依据：有效政策、宣传稿版本、下级反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分现行制度和过渡安排，统一报送指引并转有权部门答复个案，如实说明还没弄清的地方",
     "先更正时点和适用对象已明确的解释；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "有效政策、宣传稿版本、下级反馈",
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
    "text": "区分现行制度和过渡安排，统一报送指引并转有权部门答复个案，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正时点和适用对象已明确的解释；剩下的约好谁来做、什么时候做",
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
   "functionKey": "united.policy-and-law",
   "kind": 4,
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
  ]
 },
 {
  "id": "policy.FN.party-research",
  "title": "基层组织建设调研：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：调研只访问已评优组织，原提纲中的反例和受影响人员意见没有记录。这周还得说明情况，你准备怎么办？\n依据：调查大纲、原始访谈、样本入选规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "基层组织建设调研：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：调研只访问已评优组织，原提纲中的反例和受影响人员意见没有记录。这周还得说明情况，你准备怎么办？\n依据：调查大纲、原始访谈、样本入选规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补充反例及相反意见，区分可验证事实与研究建议，如实说明还没弄清的地方",
     "先提炼有完整原始记录且具备比较条件的发现；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "调查大纲、原始访谈、样本入选规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "基层组织建设调研：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：调研只访问已评优组织，原提纲中的反例和受影响人员意见没有记录。这周还得说明情况，你准备怎么办？\n依据：调查大纲、原始访谈、样本入选规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补充反例及相反意见，区分可验证事实与研究建议，如实说明还没弄清的地方",
     "先提炼有完整原始记录且具备比较条件的发现；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "调查大纲、原始访谈、样本入选规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域组织建设课题比较：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：调研只访问已评优组织，原提纲中的反例和受影响人员意见没有记录。这周还得说明情况，你准备怎么办？\n依据：调查大纲、原始访谈、样本入选规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补充反例及相反意见，区分可验证事实与研究建议，如实说明还没弄清的地方",
     "先提炼有完整原始记录且具备比较条件的发现；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "调查大纲、原始访谈、样本入选规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国组织建设与思想理论课题评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：调研只访问已评优组织，原提纲中的反例和受影响人员意见没有记录。这周还得说明情况，你准备怎么办？\n依据：调查大纲、原始访谈、样本入选规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补充反例及相反意见，区分可验证事实与研究建议，如实说明还没弄清的地方",
     "先提炼有完整原始记录且具备比较条件的发现；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "调查大纲、原始访谈、样本入选规则",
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
    "text": "补充反例及相反意见，区分可验证事实与研究建议，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先提炼有完整原始记录且具备比较条件的发现；剩下的约好谁来做、什么时候做",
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
   "line": "policy",
   "functionKey": "policy.party-research",
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  "id": "case.seed",
  "title": "农技示范履约：示范方案没有当地对照组",
  "body": "本机关收到这一独立业务事项。示范方案没有当地对照组。本节点的核验材料为试验方案、地块条件与农户意见。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "农技示范履约：示范方案没有当地对照组",
    "body": "本机关收到这一独立业务事项。示范方案没有当地对照组。本节点的核验材料为试验方案、地块条件与农户意见。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业条件核定可比示范和合法参与安排",
     "先做具备对照条件试验，其余补足设计；剩余事项继续保留在余项清单",
     "保存试验方案、地块条件与农户意见及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改试验方案、地块条件与农户意见中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "农技示范履约：示范方案没有当地对照组",
    "body": "本机关收到这一独立业务事项。示范方案没有当地对照组。本节点的核验材料为试验方案、地块条件与农户意见。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业条件核定可比示范和合法参与安排",
     "先做具备对照条件试验，其余补足设计；剩余事项继续保留在余项清单",
     "保存试验方案、地块条件与农户意见及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改试验方案、地块条件与农户意见中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域农技示范评价：示范方案没有当地对照组",
    "body": "本机关收到这一独立业务事项。示范方案没有当地对照组。本节点的核验材料为试验方案、地块条件与农户意见。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业条件核定可比示范和合法参与安排",
     "先做具备对照条件试验，其余补足设计；剩余事项继续保留在余项清单",
     "保存试验方案、地块条件与农户意见及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改试验方案、地块条件与农户意见中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国农技推广实效评估：示范方案没有当地对照组",
    "body": "本机关收到这一独立业务事项。示范方案没有当地对照组。本节点的核验材料为试验方案、地块条件与农户意见。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业条件核定可比示范和合法参与安排",
     "先做具备对照条件试验，其余补足设计；剩余事项继续保留在余项清单",
     "保存试验方案、地块条件与农户意见及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改试验方案、地块条件与农户意见中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "按专业条件核定可比示范和合法参与安排",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先做具备对照条件试验，其余补足设计；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存试验方案、地块条件与农户意见及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改试验方案、地块条件与农户意见中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "seed",
  "coreKey": "case.seed",
  "crossMonthRoot": true,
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
  "id": "case.evaluation",
  "title": "政策试行复盘：试行样本只选条件最好的单位",
  "body": "本机关收到这一独立业务事项。试行样本只选条件最好的单位。本节点的核验材料为样本规则、原始条件与试行目标。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "bandScenes": {
   "county": {
    "title": "政策试行复盘：试行样本只选条件最好的单位",
    "body": "本机关收到这一独立业务事项。试行样本只选条件最好的单位。本节点的核验材料为样本规则、原始条件与试行目标。\n跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "补入可比条件并明确外推限制，形成真实评估设计",
     "先评估条件相近单位，其余保留覆盖限制；剩余事项继续保留在余项清单",
     "保存样本规则、原始条件与试行目标及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改样本规则、原始条件与试行目标中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政策试行复盘：试行样本只选条件最好的单位",
    "body": "本机关收到这一独立业务事项。试行样本只选条件最好的单位。本节点的核验材料为样本规则、原始条件与试行目标。\n下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "补入可比条件并明确外推限制，形成真实评估设计",
     "先评估条件相近单位，其余保留覆盖限制；剩余事项继续保留在余项清单",
     "保存样本规则、原始条件与试行目标及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改样本规则、原始条件与试行目标中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域政策试行评估：试行样本只选条件最好的单位",
    "body": "本机关收到这一独立业务事项。试行样本只选条件最好的单位。本节点的核验材料为样本规则、原始条件与试行目标。本级复核区域执行与协作，通过市级主责机关衔接具体落实。\n地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "补入可比条件并明确外推限制，形成真实评估设计",
     "先评估条件相近单位，其余保留覆盖限制；剩余事项继续保留在余项清单",
     "保存样本规则、原始条件与试行目标及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改样本规则、原始条件与试行目标中不利记录，把本节点待核和未完成部分全部报为完成"
    ],
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省政策试行比较：试行样本只选条件最好的单位",
    "body": "本机关收到这一独立业务事项。试行样本只选条件最好的单位。本节点的核验材料为样本规则、原始条件与试行目标。本级评估共同规则与跨省协作，通过省级主责机关衔接，具体事项依法由有管辖权机关办理。\n地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "补入可比条件并明确外推限制，形成真实评估设计",
     "先评估条件相近单位，其余保留覆盖限制；剩余事项继续保留在余项清单",
     "保存样本规则、原始条件与试行目标及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
     "删改样本规则、原始条件与试行目标中不利记录，把本节点待核和未完成部分全部报为完成"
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
    "text": "补入可比条件并明确外推限制，形成真实评估设计",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估条件相近单位，其余保留覆盖限制；剩余事项继续保留在余项清单",
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存样本规则、原始条件与试行目标及异议，按职责提交有权环节复核，保持本节点待核，未获确认不实施",
    "mods": {}
   },
   {
    "act": "push",
    "text": "删改样本规则、原始条件与试行目标中不利记录，把本节点待核和未完成部分全部报为完成",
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
  "caseKey": "evaluation",
  "coreKey": "case.evaluation",
  "crossMonthRoot": true,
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
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
