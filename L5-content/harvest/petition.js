/* ============================================================================
 * L5-content/harvest/petition.js —— 信访诉求语料包（第二波收割产物）
 * 由 _dev/harvest-events.js 从活跃目录原样收割：正文/选项文案不动，
 * 档位标签（tier/decide）剥除，改声明动作 act；运行时由 event-catalog.js 按位派生。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};
  ST.content.harvest["petition"] =
[
 {
  "id": "gov.C4.y",
  "source": "own",
  "cluster": "livelihood",
  "title": "重复诉求涉及两家单位，协调后还要跟踪兑现",
  "body": "群众反映的老小区供水和道路恢复涉及两个责任单位。事实和接口已初步核清，部分修复可在现有合法预算内办理，其余需协商工期。接访记录不能代替实际修复，承诺需要跨月回访核实。",
  "opts": [
   {
    "act": "verify",
    "text": "核清诉求与各方职责，形成合法协调和修复安排，明确办理期限，逐项回访实际兑现",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调修复事实已明部分，其余分列责任和协商期限，向群众说明阶段安排与延后代价",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记争议事实与责任接口报请有权机关协调，保留回访渠道，不提前报办结",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "要求群众撤回诉求并虚报办结，隐去尚未修复事项，把责任全部推给另一家单位",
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
  "id": "govofficef.C4.b",
  "source": "people",
  "cluster": "office_affairs",
  "title": "联名诉求转了三次，两个单位都称已经办结",
  "body": "同一段人行路修复横跨产权和养护两个责任主体，现场仍有口子。",
  "opts": [
   {
    "act": "verify",
    "text": "核对主办协办权责，预约现场核实和回访，分项督促真正修复",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先推动无争议的一端修复，其余列明会商节点并向当事人反馈",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留签收和转办记录，请有权机关判定责任，回复当前真实进度",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "只据来函上的办结字样销号，要求再次来访的人重新填表",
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
  "id": "govofficef.C4.e",
  "source": "own",
  "cluster": "office_affairs",
  "title": "统一窗口上线，线下登记没进转办链",
  "body": "来访人在三个窗口都留下了材料，但办理部门只收到系统自动生成的首件。",
  "opts": [
   {
    "act": "verify",
    "text": "核对签收和转办节点，补录有效来件并安排合并答复",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补传已超时的来件，余下分批对账并逐一告知",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记线下签收凭证与系统差异，提请核明后再汇总办结",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "以系统已接收首件为准，删除其余来件的登记",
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
  "roles": [
   "C",
   "D",
   "E",
   "M",
   "P"
  ],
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
  "id": "fsrf.C4.q",
  "source": "people",
  "cluster": "commerce_soe",
  "title": "职工反映国企改制的安置清单漏了外派人员",
  "body": "名单按当前部门报送，长期外派者的劳动关系仍在原企业。",
  "opts": [
   {
    "act": "verify",
    "text": "比对劳动合同、工资和派驻凭证，督促补正名单和告知程序",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先锁定有佐证的人员待遇，其余保留异议期及复核入口",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "收集漏列证据，提交出资人和企业劳动关系负责方核定",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用最后一个工作地点替代劳动关系，把外派人员全标为不适用",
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
  "id": "officenew.C4.archives",
  "source": "own",
  "cluster": "office_affairs",
  "title": "档案接收清单列着六卷，移交时只有五卷",
  "body": "缺的是一卷工程征收决定。移交单位拿来电子目录，原卷可能还在调阅。",
  "opts": [
   {
    "act": "verify",
    "text": "对照调阅台账追索缺卷，验证电子副本，确认六卷各自去向再分项签收",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接收完整的五卷，缺卷单列追索期限，调阅者暂走原单位",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "封存两份清单，请档案主管确认缺卷认定和补交程序",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "按目录签收六卷，把缺卷设成馆内已借出",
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
  "id": "officenew.C4.association",
  "source": "people",
  "cluster": "office_affairs",
  "title": "新就业群体反映社区议事时间听不到他们的声音",
  "body": "晚上是业务高峰，现有活动只接受晚间到场签到。",
  "opts": [
   {
    "act": "verify",
    "text": "征询轮班情况增设白天和书面议事渠道，记录代表行业覆盖情况",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先试行双时段议事，资源不足街区暂保留书面渠道",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录参与缺口和工作时段，提请基层治理机制负责人研议",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "从往期照片挑人替作新群体出席证明",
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
  "id": "policynew.C4.farm",
  "source": "people",
  "cluster": "office_affairs",
  "title": "调研回访对象说，问卷没有困难这一栏",
  "body": "基层上报的培训评价都是满意；几个失地家庭反映上课时段与工作冲突。",
  "opts": [
   {
    "act": "verify",
    "text": "补访无法参训者，核对不同上课时段的机会成本并写入政策评估",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "本次先提交有证据的课程问题，非参训样本追加一轮",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "留存原始表和访谈，报请修改问卷和补访期限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将未参训者算作没意见，用原表确认全员满意",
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
  "id": "policynew.C4.town",
  "source": "people",
  "cluster": "office_affairs",
  "title": "一份夜间公共交通报告漏了轮班职工",
  "body": "报告用工作日白天人流测量，医院和园区的夜班职工反映末班车追不上。",
  "opts": [
   {
    "act": "verify",
    "text": "对照交接班时间与客流记录补做夜间样本，提出分时服务建议",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评估已有需求明确的夜班站点，其他线路等多周数据",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "提交缺样清单，建议暂不把当前报告当成削减线路依据",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "按白天低峰客流填作夜间出行人数",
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
  "id": "policynew.C4.costs",
  "source": "people",
  "cluster": "office_affairs",
  "title": "小店主反映减负调查问的是申报次数，不是实际耗时",
  "body": "线上表合并了两个入口，但电子签章变成需要单独跑一次。",
  "opts": [
   {
    "act": "verify",
    "text": "按办事实际步骤复测试点，分别核算申报次数和总耗时",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先统计可追溯的线上环节，线下耗时另加回访",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保全访谈记录，请主管确认简报的减负指标和范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把入口数下降当作总耗时下降，删掉线下环节",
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
  "id": "partyleadnew.C4.appeal",
  "source": "people",
  "cluster": "office_affairs",
  "title": "被调整的基层干部申请查看推荐程序",
  "body": "人选已经审议，另有人反映有一个推荐环节的纪要未签，不能公开他人信息。",
  "opts": [
   {
    "act": "verify",
    "text": "核实缺签环节和所涉权利，按权限提供可公开程序答复并跟进复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先答复可公开的时间和依据，待复核形成后续知情安排",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "将异议和原始材料报组织部门按权限核查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "不登记异议，通知承办人员统一回复程序没有问题",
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
  "id": "partyleadnew.C4.union",
  "source": "people",
  "cluster": "office_affairs",
  "title": "新就业群体来反映夜间服务访问不到社区",
  "body": "组织部门掌握站点布设，政府运营部门掌握开门时间，诉求已重复出现。",
  "opts": [
   {
    "act": "verify",
    "text": "研究组织联络和资源衔接，督促政府部门提出错时服务与回访安排",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先督促试点两个需求强的网点，余下列实施条件和时限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记群众意见，请有权机关共同核定人力条件",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "只组织一次拍照慰问，把新增夜间服务写成已经常态化",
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
  "id": "partyleadnew.C4.stability",
  "source": "people",
  "cluster": "office_affairs",
  "title": "代表反映安置争议迟迟没人说明",
  "body": "业务机关在核对原协议；当事人要求有书面答复，不能由委员会内部议事替代个案处理。",
  "opts": [
   {
    "act": "verify",
    "text": "督促主管机关核清协议责任和法定救济渠道，跟踪书面反馈是否送达",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先明确有法定期限的答复，其余协调事项留待复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录反映，将个案资料转有权机关，明确委员会只督促程序落实",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "以维持秩序为由要求撤回申诉后再考虑补偿",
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
  "id": "dutypersonnelnew.C4.retirement",
  "source": "people",
  "cluster": "office_affairs",
  "title": "退休人员反映移交去向和待遇通知没对上",
  "body": "原单位把接收组织写到异地，档案寄送凭证只有一个投递记录。",
  "opts": [
   {
    "act": "verify",
    "text": "跟接收机关核清档案和待遇交接时点，补出能够实际办理的书面指引",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协助本人完成能办的登记，档案去向单独追查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录寄递与告知差异，报上级人事联系接收单位",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "在台账写成已交接，要求退休人员自己重新找档",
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
  "id": "dutyofficenew.C4.visiting",
  "source": "people",
  "cluster": "office_affairs",
  "title": "听障来访人预约的书面沟通窗口并未开通",
  "body": "预约信息已送到办公室，窗口排班却没标无障碍协助。",
  "opts": [
   {
    "act": "verify",
    "text": "核对预约与排班补安排书面或预约辅助服务，回访可用性",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排一个可用的时间，补发到达指引，其他时段逐步开放",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录服务落差并交窗口管理者限时安排",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把当事人改成电话回访已答，不再保留无障碍预约",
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
  "id": "technew.C4.science",
  "source": "people",
  "cluster": "tech",
  "title": "科研合作单位反映示范数据把失败组删掉了",
  "body": "公开成果说所有样本均通过，原报告记载一组设备停机且未完成试验。",
  "opts": [
   {
    "act": "verify",
    "text": "核对完整试验记录和预设剔除条件，修改发布结论并启动诚信核查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先下架无依据的结论，保留可复验数据，其他结果等复查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存原始数据、发布稿和质疑，移送有权科研诚信环节",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "要求合作方删除停机记录，按原报告颁发示范证明",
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
  "id": "propnew.C4.captions",
  "source": "people",
  "cluster": "culture",
  "title": "听障观众投诉公共政策访谈没有字幕",
  "body": "直播字幕由平台临时生成，重播稿仍没有人物姓名、时间和办事日期。",
  "opts": [
   {
    "act": "verify",
    "text": "对照正式答复制作人工复校字幕，补发可阅读文字版并回访",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发含办理要点的文字摘要，完整同步字幕排下一批",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记重播情况和观众意见，请节目主管核定无障碍要求",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将自动字幕截图作节目已无障碍的验收附件",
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
  "id": "agrinew.C4.meals",
  "source": "own",
  "cluster": "agri_water",
  "title": "农产品产地准出清单漏了预冷运输批次",
  "body": "同一合作社有田间和分拣两套记录，临售货物批次无法反映哪块田的检测。",
  "opts": [
   {
    "act": "verify",
    "text": "核对田块、取样和调运记录，补全追溯链并单列未核批次",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核可追溯批次，其他货物推迟出货统筹储放",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保存两套清单报请适用准出规则，疑问批次继续隔离",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "沿用上批抽检合格，给全部货物补打同样准出码",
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
  "id": "auditnew.C4.subsidy",
  "source": "people",
  "cluster": "office_affairs",
  "title": "受扶助对象反映同一机构代收后没有发票",
  "body": "台账显示全额已发，投诉对象只能出示集体签名页，看不到逐户支付。",
  "opts": [
   {
    "act": "verify",
    "text": "核验签领、银行流水与受益对象，分开认定支付、代领和拒付",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核账证齐全的资助，待补的逐户约定核验时点",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保全来件和台账原件，报请审计机关核定延伸调查对象",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "让代领单位重新画一份签名，继续报全部到账",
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
  "id": "npcnew.C4.deliberation",
  "source": "people",
  "cluster": "office_affairs",
  "title": "代表反映公开的草案答复没有回应他提出的过渡期问题",
  "body": "公开材料概括了多数意见，却只列执行时间，未解释既有申请如何办理。",
  "opts": [
   {
    "act": "verify",
    "text": "逐项核对意见记录与采纳说明，明确补充答复或建议重新审议的条件",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先答复可明确的既有申请，争议范围按会期排入后续复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记原意见和答复缺失项，报法制工作机构核定后续程序",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "用统一感谢信代替实体答复，把没回应的建议记为已答复",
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
  "id": "unitednew.C4.disability",
  "source": "people",
  "cluster": "office_affairs",
  "title": "民族传统活动报备线下接受，参与人却无法提前了解流程",
  "body": "活动组织者反映告知只贴在现场，其他群体想参与也不知道时间和规定。",
  "opts": [
   {
    "act": "verify",
    "text": "与组织者及主管部门核实安全和习俗要求，协调公开可及的告知与咨询",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补本次活动的安全和时间信息，其他语言版本分期更新",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记组织者意见，提请有权负责人澄清告知要求",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将未收到通知者写成自愿放弃，按原记录宣称已告知",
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
  "id": "polaffnew.C4.log",
  "source": "own",
  "cluster": "justice",
  "title": "干预司法登记系统把前置沟通和直接说情混在一栏",
  "body": "部分是正常程序会商，另有材料反映有人要求预定实体结果。",
  "opts": [
   {
    "act": "verify",
    "text": "协调依法区分履职沟通和干预线索，分别留痕并交有权机关核查",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先移交有明确证据的线索，其他材料补核，不提前认定责任",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保全原记录，报上级明确登记和分类流程",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将全部会商都写成正常协调，删除直接说情记录",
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
  "id": "polaffnew.C4.watch",
  "source": "people",
  "cluster": "justice",
  "title": "家属多次反映涉诉事项两个机关都要对方先接件",
  "body": "判决及申诉材料均有送达凭证，来访人只要求知道由谁依法答复。",
  "opts": [
   {
    "act": "verify",
    "text": "核对程序与受理回执，协调查清承接机关及告知期限，独立审理仍按法定权限",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先落实程序告知，未核意见继续留档由有权单位依法研究",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "记录管辖争点，报协调机关依法明确程序衔接",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "要求家属撤回申诉，等不反映了再安排接件",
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
  "id": "polaffnew.C4.letters",
  "source": "people",
  "cluster": "justice",
  "title": "群众反映治安防控整改回访问的是另一条街",
  "body": "综治平台位置相近，同一经办单错连了两处地名，问题在一处仍未处理。",
  "opts": [
   {
    "act": "verify",
    "text": "复核来源和地址，督促各协同单位完成正确事项并回访实际结果",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核最急时段的治安措施，余项分步落实并按地址复核",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "保留错连回执，请综治负责人确认协调范围",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "沿用附近街道的回访结果，两个地点同时填写已完成",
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
  "id": "dev.F4.1.2",
  "title": "储备物资轮换：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：轮换计划未扣除检修期间不可用的仓容。你准备怎么向对方说明情况？\n依据：仓容检测、检修排期和出入库记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "储备物资轮换：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：轮换计划未扣除检修期间不可用的仓容。你准备怎么向对方说明情况？\n依据：仓容检测、检修排期和出入库记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按可用仓容校正轮换规模，明确调运和补库条件，回头问问是否真的解决",
     "先安排已经核实可用的仓容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "仓容检测、检修排期和出入库记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "储备物资轮换：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：轮换计划未扣除检修期间不可用的仓容。你准备怎么向对方说明情况？\n依据：仓容检测、检修排期和出入库记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按可用仓容校正轮换规模，明确调运和补库条件，回头问问是否真的解决",
     "先安排已经核实可用的仓容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "仓容检测、检修排期和出入库记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级储备调度方案：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：轮换计划未扣除检修期间不可用的仓容。你准备怎么向对方说明情况？\n依据：仓容检测、检修排期和出入库记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按可用仓容校正轮换规模，明确调运和补库条件，回头问问是否真的解决",
     "先安排已经核实可用的仓容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "仓容检测、检修排期和出入库记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家储备与跨省保供安排：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：轮换计划未扣除检修期间不可用的仓容。你准备怎么向对方说明情况？\n依据：仓容检测、检修排期和出入库记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按可用仓容校正轮换规模，明确调运和补库条件，回头问问是否真的解决",
     "先安排已经核实可用的仓容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "仓容检测、检修排期和出入库记录",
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
    "text": "按可用仓容校正轮换规模，明确调运和补库条件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排已经核实可用的仓容；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "dev.F4.2.0",
  "title": "商户消费争议办理：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。这周就要答复，你准备怎么办？\n依据：受理记录、调解协议与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "商户消费争议办理：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。这周就要答复，你准备怎么办？\n依据：受理记录、调解协议与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "商户消费争议办理：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。这周就要答复，你准备怎么办？\n依据：受理记录、调解协议与履行回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省消费维权服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。这周就要答复，你准备怎么办？\n依据：受理记录、调解协议与履行回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国消费权益保护制度评估：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。这周就要答复，你准备怎么办？\n依据：受理记录、调解协议与履行回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理记录、调解协议与履行回执",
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
    "text": "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "dev.F4.2.1",
  "title": "商户消费争议办理：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。人手只够做一部分，你打算怎么安排？\n依据：受理记录、调解协议与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "商户消费争议办理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。人手只够做一部分，你打算怎么安排？\n依据：受理记录、调解协议与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，再安排剩下的工作",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "商户消费争议办理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。人手只够做一部分，你打算怎么安排？\n依据：受理记录、调解协议与履行回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，再安排剩下的工作",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省消费维权服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。人手只够做一部分，你打算怎么安排？\n依据：受理记录、调解协议与履行回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，再安排剩下的工作",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国消费权益保护制度评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。人手只够做一部分，你打算怎么安排？\n依据：受理记录、调解协议与履行回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，再安排剩下的工作",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理记录、调解协议与履行回执",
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
    "text": "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "dev.F4.2.2",
  "title": "商户消费争议办理：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。你准备怎么向对方说明情况？\n依据：受理记录、调解协议与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "商户消费争议办理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。你准备怎么向对方说明情况？\n依据：受理记录、调解协议与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，回头问问是否真的解决",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "商户消费争议办理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。你准备怎么向对方说明情况？\n依据：受理记录、调解协议与履行回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，回头问问是否真的解决",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省消费维权服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。你准备怎么向对方说明情况？\n依据：受理记录、调解协议与履行回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，回头问问是否真的解决",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国消费权益保护制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。你准备怎么向对方说明情况？\n依据：受理记录、调解协议与履行回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，回头问问是否真的解决",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理记录、调解协议与履行回执",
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
    "text": "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "dev.F4.2.3",
  "title": "商户消费争议办理：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。工作卡在这里，等你拿主意。\n依据：受理记录、调解协议与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "商户消费争议办理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。工作卡在这里，等你拿主意。\n依据：受理记录、调解协议与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，把双方分歧说清楚",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "商户消费争议办理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。工作卡在这里，等你拿主意。\n依据：受理记录、调解协议与履行回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，把双方分歧说清楚",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省消费维权服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。工作卡在这里，等你拿主意。\n依据：受理记录、调解协议与履行回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，把双方分歧说清楚",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国消费权益保护制度评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。工作卡在这里，等你拿主意。\n依据：受理记录、调解协议与履行回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，把双方分歧说清楚",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理记录、调解协议与履行回执",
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
    "text": "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "dev.F4.2.4",
  "title": "商户消费争议办理：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。这周还得说明情况，你准备怎么办？\n依据：受理记录、调解协议与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "商户消费争议办理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。这周还得说明情况，你准备怎么办？\n依据：受理记录、调解协议与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，如实说明还没弄清的地方",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "商户消费争议办理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。这周还得说明情况，你准备怎么办？\n依据：受理记录、调解协议与履行回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，如实说明还没弄清的地方",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省消费维权服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。这周还得说明情况，你准备怎么办？\n依据：受理记录、调解协议与履行回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，如实说明还没弄清的地方",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国消费权益保护制度评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。这周还得说明情况，你准备怎么办？\n依据：受理记录、调解协议与履行回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，如实说明还没弄清的地方",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理记录、调解协议与履行回执",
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
    "text": "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "dev.F4.2.5",
  "title": "商户消费争议办理：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。有人建议先算完成、以后再补，你会怎么选？\n依据：受理记录、调解协议与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "商户消费争议办理：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。有人建议先算完成、以后再补，你会怎么选？\n依据：受理记录、调解协议与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，没做完就继续处理",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "商户消费争议办理：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。有人建议先算完成、以后再补，你会怎么选？\n依据：受理记录、调解协议与履行回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，没做完就继续处理",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省消费维权服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。有人建议先算完成、以后再补，你会怎么选？\n依据：受理记录、调解协议与履行回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，没做完就继续处理",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理记录、调解协议与履行回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国消费权益保护制度评估：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：反馈把登记受理算成了争议解决，退款与调解结果缺乏证明。有人建议先算完成、以后再补，你会怎么选？\n依据：受理记录、调解协议与履行回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，没做完就继续处理",
     "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理记录、调解协议与履行回执",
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
    "text": "分别核实受理和解决结果，依法由有管辖权的市场监管机关办理，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先反馈履行证明齐全的争议类型；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "dev.F4.4.2",
  "title": "价格监测样本修订：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：样本替换后未保留可比期，把结构变化写成价格上涨。你准备怎么向对方说明情况？\n依据：样本名单、规格和可比期价格序列。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "价格监测样本修订：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：样本替换后未保留可比期，把结构变化写成价格上涨。你准备怎么向对方说明情况？\n依据：样本名单、规格和可比期价格序列。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开计算同规格变动与样本变化，修订预警依据，回头问问是否真的解决",
     "先发布同规格可比较的样本结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "样本名单、规格和可比期价格序列",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "价格监测样本修订：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：样本替换后未保留可比期，把结构变化写成价格上涨。你准备怎么向对方说明情况？\n依据：样本名单、规格和可比期价格序列。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开计算同规格变动与样本变化，修订预警依据，回头问问是否真的解决",
     "先发布同规格可比较的样本结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "样本名单、规格和可比期价格序列",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省内重要商品价格监测：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：样本替换后未保留可比期，把结构变化写成价格上涨。你准备怎么向对方说明情况？\n依据：样本名单、规格和可比期价格序列。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开计算同规格变动与样本变化，修订预警依据，回头问问是否真的解决",
     "先发布同规格可比较的样本结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "样本名单、规格和可比期价格序列",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国价格监测与储备联动：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：样本替换后未保留可比期，把结构变化写成价格上涨。你准备怎么向对方说明情况？\n依据：样本名单、规格和可比期价格序列。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开计算同规格变动与样本变化，修订预警依据，回头问问是否真的解决",
     "先发布同规格可比较的样本结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "样本名单、规格和可比期价格序列",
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
    "text": "分开计算同规格变动与样本变化，修订预警依据，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布同规格可比较的样本结果；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "dev.F4.5.2",
  "title": "工程概算调整审查：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：变更工程量重复纳入原概算和追加申请。你准备怎么向对方说明情况？\n依据：原批概算、变更签证和计量对照。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "工程概算调整审查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：变更工程量重复纳入原概算和追加申请。你准备怎么向对方说明情况？\n依据：原批概算、变更签证和计量对照。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "扣除重复工程量，按原审批权限提交调整，不凭工期倒填批复，回头问问是否真的解决",
     "先核清有独立计量依据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原批概算、变更签证和计量对照",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "工程概算调整审查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：变更工程量重复纳入原概算和追加申请。你准备怎么向对方说明情况？\n依据：原批概算、变更签证和计量对照。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "扣除重复工程量，按原审批权限提交调整，不凭工期倒填批复，回头问问是否真的解决",
     "先核清有独立计量依据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原批概算、变更签证和计量对照",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级投资计划调整：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：变更工程量重复纳入原概算和追加申请。你准备怎么向对方说明情况？\n依据：原批概算、变更签证和计量对照。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "扣除重复工程量，按原审批权限提交调整，不凭工期倒填批复，回头问问是否真的解决",
     "先核清有独立计量依据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原批概算、变更签证和计量对照",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家投资计划与地方申报衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：变更工程量重复纳入原概算和追加申请。你准备怎么向对方说明情况？\n依据：原批概算、变更签证和计量对照。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "扣除重复工程量，按原审批权限提交调整，不凭工期倒填批复，回头问问是否真的解决",
     "先核清有独立计量依据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原批概算、变更签证和计量对照",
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
    "text": "扣除重复工程量，按原审批权限提交调整，不凭工期倒填批复，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清有独立计量依据的部分；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "fin.F4.4.2",
  "title": "行政事业资产盘点：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：长期借用资产在出借和接收两方均报为自有。你准备怎么向对方说明情况？\n依据：资产卡片、借用协议与产权资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "行政事业资产盘点：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：长期借用资产在出借和接收两方均报为自有。你准备怎么向对方说明情况？\n依据：资产卡片、借用协议与产权资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，回头问问是否真的解决",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "行政事业资产盘点：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：长期借用资产在出借和接收两方均报为自有。你准备怎么向对方说明情况？\n依据：资产卡片、借用协议与产权资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，回头问问是否真的解决",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级公共资产配置监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：长期借用资产在出借和接收两方均报为自有。你准备怎么向对方说明情况？\n依据：资产卡片、借用协议与产权资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，回头问问是否真的解决",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国行政事业资产制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：长期借用资产在出借和接收两方均报为自有。你准备怎么向对方说明情况？\n依据：资产卡片、借用协议与产权资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开所有权和使用责任，保留借用记录并更正重复列账，回头问问是否真的解决",
     "先处理权属资料完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资产卡片、借用协议与产权资料",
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
    "text": "分开所有权和使用责任，保留借用记录并更正重复列账，回头问问是否真的解决",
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
   "index": 4,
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
  "id": "gov.F4.3.2",
  "title": "公开事项协调：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：各部门引用的正式附件版本不同，公众无法判断有效规则。你准备怎么向对方说明情况？\n依据：发文编号、审定稿与公开记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "公开事项协调：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：各部门引用的正式附件版本不同，公众无法判断有效规则。你准备怎么向对方说明情况？\n依据：发文编号、审定稿与公开记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，回头问问是否真的解决",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "公开事项协调：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：各部门引用的正式附件版本不同，公众无法判断有效规则。你准备怎么向对方说明情况？\n依据：发文编号、审定稿与公开记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，回头问问是否真的解决",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "公开事项协调：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：各部门引用的正式附件版本不同，公众无法判断有效规则。你准备怎么向对方说明情况？\n依据：发文编号、审定稿与公开记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，回头问问是否真的解决",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域政务公开专项检查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：各部门引用的正式附件版本不同，公众无法判断有效规则。你准备怎么向对方说明情况？\n依据：发文编号、审定稿与公开记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，回头问问是否真的解决",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发文编号、审定稿与公开记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国政务公开标准衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：各部门引用的正式附件版本不同，公众无法判断有效规则。你准备怎么向对方说明情况？\n依据：发文编号、审定稿与公开记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对有效版本和公开范围，由发文机关澄清修订，回头问问是否真的解决",
     "先发布已确认有效的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发文编号、审定稿与公开记录",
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
    "text": "核对有效版本和公开范围，由发文机关澄清修订，回头问问是否真的解决",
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
   "index": 3,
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
  "id": "gov.F4.4.0",
  "title": "民生诉求协同：说法对不上",
  "body": "镇内有关办、中心和县级主责部门送来的两份资料对不上：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。这周就要答复，你准备怎么办？\n依据：诉求分类、办理结果与职责分工。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "民生诉求协同：说法对不上",
    "body": "镇内有关办、中心和县级主责部门送来的两份资料对不上：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。这周就要答复，你准备怎么办？\n依据：诉求分类、办理结果与职责分工。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "民生诉求协同：说法对不上",
    "body": "本级主管部门送来的两份资料对不上：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。这周就要答复，你准备怎么办？\n依据：诉求分类、办理结果与职责分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民生诉求协同：说法对不上",
    "body": "本级主管部门及相关县级政府送来的两份资料对不上：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。这周就要答复，你准备怎么办？\n依据：诉求分类、办理结果与职责分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省重复诉求治理评估：说法对不上",
    "body": "相关市级政府及本级主管部门送来的两份资料对不上：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。这周就要答复，你准备怎么办？\n依据：诉求分类、办理结果与职责分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公共服务共性诉求分析：说法对不上",
    "body": "相关省级政府及中央有关部门送来的两份资料对不上：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。这周就要答复，你准备怎么办？\n依据：诉求分类、办理结果与职责分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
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
    "text": "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "gov.F4.4.1",
  "title": "民生诉求协同：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。人手只够做一部分，你打算怎么安排？\n依据：诉求分类、办理结果与职责分工。\n边界：超出本镇职责，报县级主管机关。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "民生诉求协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。人手只够做一部分，你打算怎么安排？\n依据：诉求分类、办理结果与职责分工。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，再安排剩下的工作",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "民生诉求协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。人手只够做一部分，你打算怎么安排？\n依据：诉求分类、办理结果与职责分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，再安排剩下的工作",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民生诉求协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。人手只够做一部分，你打算怎么安排？\n依据：诉求分类、办理结果与职责分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，再安排剩下的工作",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省重复诉求治理评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。人手只够做一部分，你打算怎么安排？\n依据：诉求分类、办理结果与职责分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，再安排剩下的工作",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国公共服务共性诉求分析：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。人手只够做一部分，你打算怎么安排？\n依据：诉求分类、办理结果与职责分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，再安排剩下的工作",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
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
    "text": "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "gov.F4.4.2",
  "title": "民生诉求协同：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。你准备怎么向对方说明情况？\n依据：诉求分类、办理结果与职责分工。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "民生诉求协同：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。你准备怎么向对方说明情况？\n依据：诉求分类、办理结果与职责分工。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，回头问问是否真的解决",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "民生诉求协同：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。你准备怎么向对方说明情况？\n依据：诉求分类、办理结果与职责分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，回头问问是否真的解决",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "民生诉求协同：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。你准备怎么向对方说明情况？\n依据：诉求分类、办理结果与职责分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，回头问问是否真的解决",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省重复诉求治理评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。你准备怎么向对方说明情况？\n依据：诉求分类、办理结果与职责分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，回头问问是否真的解决",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国公共服务共性诉求分析：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。你准备怎么向对方说明情况？\n依据：诉求分类、办理结果与职责分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，回头问问是否真的解决",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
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
    "text": "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "gov.F4.4.3",
  "title": "民生诉求协同：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。工作卡在这里，等你拿主意。\n依据：诉求分类、办理结果与职责分工。\n边界：超出本镇职责，报县级主管机关。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "民生诉求协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。工作卡在这里，等你拿主意。\n依据：诉求分类、办理结果与职责分工。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，把双方分歧说清楚",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "民生诉求协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。工作卡在这里，等你拿主意。\n依据：诉求分类、办理结果与职责分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，把双方分歧说清楚",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "民生诉求协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。工作卡在这里，等你拿主意。\n依据：诉求分类、办理结果与职责分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，把双方分歧说清楚",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省重复诉求治理评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。工作卡在这里，等你拿主意。\n依据：诉求分类、办理结果与职责分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，把双方分歧说清楚",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国公共服务共性诉求分析：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。工作卡在这里，等你拿主意。\n依据：诉求分类、办理结果与职责分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，把双方分歧说清楚",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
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
    "text": "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "gov.F4.4.4",
  "title": "民生诉求协同：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。这周还得说明情况，你准备怎么办？\n依据：诉求分类、办理结果与职责分工。\n边界：超出本镇职责，报县级主管机关。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "民生诉求协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。这周还得说明情况，你准备怎么办？\n依据：诉求分类、办理结果与职责分工。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，如实说明还没弄清的地方",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "民生诉求协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。这周还得说明情况，你准备怎么办？\n依据：诉求分类、办理结果与职责分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，如实说明还没弄清的地方",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "民生诉求协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。这周还得说明情况，你准备怎么办？\n依据：诉求分类、办理结果与职责分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，如实说明还没弄清的地方",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省重复诉求治理评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。这周还得说明情况，你准备怎么办？\n依据：诉求分类、办理结果与职责分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，如实说明还没弄清的地方",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国公共服务共性诉求分析：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。这周还得说明情况，你准备怎么办？\n依据：诉求分类、办理结果与职责分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，如实说明还没弄清的地方",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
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
    "text": "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "gov.F4.4.5",
  "title": "民生诉求协同：现在能算办完吗",
  "body": "镇内有关办、中心和县级主责部门说事情已经办完，你却发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求分类、办理结果与职责分工。\n边界：超出本镇职责，报县级主管机关。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "民生诉求协同：现在能算办完吗",
    "body": "镇内有关办、中心和县级主责部门说事情已经办完，你却发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求分类、办理结果与职责分工。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，没做完就继续处理",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "民生诉求协同：现在能算办完吗",
    "body": "本级主管部门说事情已经办完，你却发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求分类、办理结果与职责分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，没做完就继续处理",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "民生诉求协同：现在能算办完吗",
    "body": "本级主管部门及相关县级政府说事情已经办完，你却发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求分类、办理结果与职责分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，没做完就继续处理",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省重复诉求治理评估：现在能算办完吗",
    "body": "相关市级政府及本级主管部门说事情已经办完，你却发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求分类、办理结果与职责分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，没做完就继续处理",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国公共服务共性诉求分析：现在能算办完吗",
    "body": "相关省级政府及中央有关部门说事情已经办完，你却发现：反映的共同障碍被拆成单件，统计没有揭示重复发生的原因。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求分类、办理结果与职责分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，没做完就继续处理",
     "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求分类、办理结果与职责分工",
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
    "text": "识别共性障碍并协调规则衔接，个案仍由有管辖权机关处理，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先解决职责清楚的重复障碍；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "gov.F4.5.2",
  "title": "政府决策执行复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：任务下达数被当成落实数，关键效果尚无验证。你准备怎么向对方说明情况？\n依据：决策记录、责任清单与效果证明。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "政府决策执行复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：任务下达数被当成落实数，关键效果尚无验证。你准备怎么向对方说明情况？\n依据：决策记录、责任清单与效果证明。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，回头问问是否真的解决",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "政府决策执行复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：任务下达数被当成落实数，关键效果尚无验证。你准备怎么向对方说明情况？\n依据：决策记录、责任清单与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，回头问问是否真的解决",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "政府决策执行复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：任务下达数被当成落实数，关键效果尚无验证。你准备怎么向对方说明情况？\n依据：决策记录、责任清单与效果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，回头问问是否真的解决",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级重大决策执行评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：任务下达数被当成落实数，关键效果尚无验证。你准备怎么向对方说明情况？\n依据：决策记录、责任清单与效果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，回头问问是否真的解决",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策记录、责任清单与效果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家重大决策落实评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：任务下达数被当成落实数，关键效果尚无验证。你准备怎么向对方说明情况？\n依据：决策记录、责任清单与效果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开部署、实施和效果，安排责任单位据实复核，回头问问是否真的解决",
     "先核实已经形成结果的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策记录、责任清单与效果证明",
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
    "text": "分开部署、实施和效果，安排责任单位据实复核，回头问问是否真的解决",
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
   "index": 5,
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
  "id": "pub.F4.1.2",
  "title": "户籍业务衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。你准备怎么向对方说明情况？\n依据：受理凭证、核验请求与反馈记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "户籍业务衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。你准备怎么向对方说明情况？\n依据：受理凭证、核验请求与反馈记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，回头问问是否真的解决",
     "先办理无需异地补证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "户籍业务衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。你准备怎么向对方说明情况？\n依据：受理凭证、核验请求与反馈记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，回头问问是否真的解决",
     "先办理无需异地补证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "户籍业务衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。你准备怎么向对方说明情况？\n依据：受理凭证、核验请求与反馈记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，回头问问是否真的解决",
     "先办理无需异地补证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省内户籍服务协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。你准备怎么向对方说明情况？\n依据：受理凭证、核验请求与反馈记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，回头问问是否真的解决",
     "先办理无需异地补证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国户籍服务规则衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：异地核验未明确反馈期限，申请人被重复要求提交相同材料。你准备怎么向对方说明情况？\n依据：受理凭证、核验请求与反馈记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确核验和反馈责任，依法减少重复提交，回头问问是否真的解决",
     "先办理无需异地补证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理凭证、核验请求与反馈记录",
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
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "明确核验和反馈责任，依法减少重复提交，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理无需异地补证的事项；剩下的约好谁来做、什么时候做",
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
   "line": "pub",
   "index": 1,
   "kind": 2,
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
  "id": "pub.F4.3.2",
  "title": "涉案财物管理：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：交接清单缺少实际保管状态，登记数与库存数不符。你准备怎么向对方说明情况？\n依据：扣押清单、交接签字与库存记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "涉案财物管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：交接清单缺少实际保管状态，登记数与库存数不符。你准备怎么向对方说明情况？\n依据：扣押清单、交接签字与库存记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，回头问问是否真的解决",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "涉案财物管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：交接清单缺少实际保管状态，登记数与库存数不符。你准备怎么向对方说明情况？\n依据：扣押清单、交接签字与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，回头问问是否真的解决",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "涉案财物管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：交接清单缺少实际保管状态，登记数与库存数不符。你准备怎么向对方说明情况？\n依据：扣押清单、交接签字与库存记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，回头问问是否真的解决",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域涉案财物监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：交接清单缺少实际保管状态，登记数与库存数不符。你准备怎么向对方说明情况？\n依据：扣押清单、交接签字与库存记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，回头问问是否真的解决",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国涉案财物管理规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：交接清单缺少实际保管状态，登记数与库存数不符。你准备怎么向对方说明情况？\n依据：扣押清单、交接签字与库存记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核验财物去向，保留权利救济与移交记录，回头问问是否真的解决",
     "先核清编号与库存吻合的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "扣押清单、交接签字与库存记录",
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
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "逐项核验财物去向，保留权利救济与移交记录，回头问问是否真的解决",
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
   "line": "pub",
   "index": 3,
   "kind": 2,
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
  "id": "pub.F4.4.2",
  "title": "反诈线索协查：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协查材料将未经核实的关联账户写成确定涉案账户。你准备怎么向对方说明情况？\n依据：交易时间、协查依据与账户关联证明。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "反诈线索协查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协查材料将未经核实的关联账户写成确定涉案账户。你准备怎么向对方说明情况？\n依据：交易时间、协查依据与账户关联证明。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，回头问问是否真的解决",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "反诈线索协查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协查材料将未经核实的关联账户写成确定涉案账户。你准备怎么向对方说明情况？\n依据：交易时间、协查依据与账户关联证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，回头问问是否真的解决",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "反诈线索协查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协查材料将未经核实的关联账户写成确定涉案账户。你准备怎么向对方说明情况？\n依据：交易时间、协查依据与账户关联证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，回头问问是否真的解决",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市反诈协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：协查材料将未经核实的关联账户写成确定涉案账户。你准备怎么向对方说明情况？\n依据：交易时间、协查依据与账户关联证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，回头问问是否真的解决",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省反诈协查机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：协查材料将未经核实的关联账户写成确定涉案账户。你准备怎么向对方说明情况？\n依据：交易时间、协查依据与账户关联证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线索与证据，依法请求协查，不扩大无依据的处置范围，回头问问是否真的解决",
     "先协查依据明确的关联链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "交易时间、协查依据与账户关联证明",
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
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分线索与证据，依法请求协查，不扩大无依据的处置范围，回头问问是否真的解决",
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
   "line": "pub",
   "index": 4,
   "kind": 2,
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
  "id": "pub.F4.5.2",
  "title": "警务服务反馈：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈统计只有接听率，没有记录实际转办和答复。你准备怎么向对方说明情况？\n依据：接听日志、转办编号与答复回执。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "警务服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈统计只有接听率，没有记录实际转办和答复。你准备怎么向对方说明情况？\n依据：接听日志、转办编号与答复回执。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，回头问问是否真的解决",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "警务服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈统计只有接听率，没有记录实际转办和答复。你准备怎么向对方说明情况？\n依据：接听日志、转办编号与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，回头问问是否真的解决",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "警务服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈统计只有接听率，没有记录实际转办和答复。你准备怎么向对方说明情况？\n依据：接听日志、转办编号与答复回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，回头问问是否真的解决",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省警务服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：反馈统计只有接听率，没有记录实际转办和答复。你准备怎么向对方说明情况？\n依据：接听日志、转办编号与答复回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，回头问问是否真的解决",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接听日志、转办编号与答复回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国警务服务规范修订：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：反馈统计只有接听率，没有记录实际转办和答复。你准备怎么向对方说明情况？\n依据：接听日志、转办编号与答复回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别评价接收和办理，核查未获实际答复的共性问题，回头问问是否真的解决",
     "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接听日志、转办编号与答复回执",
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
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分别评价接收和办理，核查未获实际答复的共性问题，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有完整转办链条的反馈；剩下的约好谁来做、什么时候做",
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
   "line": "pub",
   "index": 5,
   "kind": 2,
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
  "id": "edu.F4.1.2",
  "title": "教师培训项目：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：培训人数把重复参训算成新增教师，课程效果未验证。你准备怎么向对方说明情况？\n依据：参训名单、课程记录与教学反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "教师培训项目：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：培训人数把重复参训算成新增教师，课程效果未验证。你准备怎么向对方说明情况？\n依据：参训名单、课程记录与教学反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开人数和人次，核验培训效果后提出改进安排，回头问问是否真的解决",
     "先评价记录完整的课程；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "参训名单、课程记录与教学反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "教师培训项目：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：培训人数把重复参训算成新增教师，课程效果未验证。你准备怎么向对方说明情况？\n依据：参训名单、课程记录与教学反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开人数和人次，核验培训效果后提出改进安排，回头问问是否真的解决",
     "先评价记录完整的课程；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "参训名单、课程记录与教学反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级教师发展计划：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：培训人数把重复参训算成新增教师，课程效果未验证。你准备怎么向对方说明情况？\n依据：参训名单、课程记录与教学反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开人数和人次，核验培训效果后提出改进安排，回头问问是否真的解决",
     "先评价记录完整的课程；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "参训名单、课程记录与教学反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国教师培训质量标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：培训人数把重复参训算成新增教师，课程效果未验证。你准备怎么向对方说明情况？\n依据：参训名单、课程记录与教学反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开人数和人次，核验培训效果后提出改进安排，回头问问是否真的解决",
     "先评价记录完整的课程；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "参训名单、课程记录与教学反馈",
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
    "text": "分开人数和人次，核验培训效果后提出改进安排，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价记录完整的课程；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "edu.F4.2.2",
  "title": "教育督导整改：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：督导只看整改照片，服务与安全条件没有复测。你准备怎么向对方说明情况？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "教育督导整改：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：督导只看整改照片，服务与安全条件没有复测。你准备怎么向对方说明情况？\n依据：督导意见、复测记录与学校反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，回头问问是否真的解决",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "教育督导整改：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：督导只看整改照片，服务与安全条件没有复测。你准备怎么向对方说明情况？\n依据：督导意见、复测记录与学校反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，回头问问是否真的解决",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域教育督导复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：督导只看整改照片，服务与安全条件没有复测。你准备怎么向对方说明情况？\n依据：督导意见、复测记录与学校反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，回头问问是否真的解决",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家教育督导指标修订：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：督导只看整改照片，服务与安全条件没有复测。你准备怎么向对方说明情况？\n依据：督导意见、复测记录与学校反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题检验效果，由责任单位完成实际整改，回头问问是否真的解决",
     "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "督导意见、复测记录与学校反馈",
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
    "text": "按原问题检验效果，由责任单位完成实际整改，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核风险最高且可验证的事项；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "edu.F4.3.2",
  "title": "公共体育设施服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：开放时间表未计入维护停用期，公众实际可用时间不足。你准备怎么向对方说明情况？\n依据：预约记录、维护排期与开放承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "公共体育设施服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：开放时间表未计入维护停用期，公众实际可用时间不足。你准备怎么向对方说明情况？\n依据：预约记录、维护排期与开放承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对真实可用时间，要求运营方明确替代服务与恢复条件，回头问问是否真的解决",
     "先恢复已具备安全条件的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预约记录、维护排期与开放承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "公共体育设施服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：开放时间表未计入维护停用期，公众实际可用时间不足。你准备怎么向对方说明情况？\n依据：预约记录、维护排期与开放承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对真实可用时间，要求运营方明确替代服务与恢复条件，回头问问是否真的解决",
     "先恢复已具备安全条件的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预约记录、维护排期与开放承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省全民健身服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：开放时间表未计入维护停用期，公众实际可用时间不足。你准备怎么向对方说明情况？\n依据：预约记录、维护排期与开放承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对真实可用时间，要求运营方明确替代服务与恢复条件，回头问问是否真的解决",
     "先恢复已具备安全条件的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预约记录、维护排期与开放承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国公共体育服务标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：开放时间表未计入维护停用期，公众实际可用时间不足。你准备怎么向对方说明情况？\n依据：预约记录、维护排期与开放承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对真实可用时间，要求运营方明确替代服务与恢复条件，回头问问是否真的解决",
     "先恢复已具备安全条件的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预约记录、维护排期与开放承诺",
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
    "text": "核对真实可用时间，要求运营方明确替代服务与恢复条件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复已具备安全条件的服务；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "edu.F4.4.2",
  "title": "学生资助核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一期间在两个资助渠道重复计入受助人数。你准备怎么向对方说明情况？\n依据：资助规则、学籍与期间明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "学生资助核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一期间在两个资助渠道重复计入受助人数。你准备怎么向对方说明情况？\n依据：资助规则、学籍与期间明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，回头问问是否真的解决",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "学生资助核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一期间在两个资助渠道重复计入受助人数。你准备怎么向对方说明情况？\n依据：资助规则、学籍与期间明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，回头问问是否真的解决",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域学生资助监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一期间在两个资助渠道重复计入受助人数。你准备怎么向对方说明情况？\n依据：资助规则、学籍与期间明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，回头问问是否真的解决",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资助规则、学籍与期间明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国学生资助政策衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一期间在两个资助渠道重复计入受助人数。你准备怎么向对方说明情况？\n依据：资助规则、学籍与期间明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按规则区分可以叠加的待遇和重复统计，保护正当权益，回头问问是否真的解决",
     "先核清规则与凭证完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资助规则、学籍与期间明细",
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
    "text": "按规则区分可以叠加的待遇和重复统计，保护正当权益，回头问问是否真的解决",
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
   "index": 4,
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
  "id": "mca.F4.0.2",
  "title": "困难家庭救助核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。你准备怎么向对方说明情况？\n依据：申请材料、收入核对与家庭变化记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "困难家庭救助核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。你准备怎么向对方说明情况？\n依据：申请材料、收入核对与家庭变化记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，回头问问是否真的解决",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "困难家庭救助核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。你准备怎么向对方说明情况？\n依据：申请材料、收入核对与家庭变化记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，回头问问是否真的解决",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省社会救助覆盖评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。你准备怎么向对方说明情况？\n依据：申请材料、收入核对与家庭变化记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，回头问问是否真的解决",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国社会救助制度衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：救助清单只取单一收入字段，没有核实必要支出和家庭变化。你准备怎么向对方说明情况？\n依据：申请材料、收入核对与家庭变化记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按救助规则核实实际困难，办理机关依法决定待遇，回头问问是否真的解决",
     "先核验材料完整且困难紧迫的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请材料、收入核对与家庭变化记录",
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
    "text": "按救助规则核实实际困难，办理机关依法决定待遇，回头问问是否真的解决",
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
   "index": 0,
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
  "id": "mca.F4.1.2",
  "title": "养老服务履约：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务合同写明夜间照护，记录只覆盖白天。你准备怎么向对方说明情况？\n依据：服务合同、值守记录与服务对象反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "养老服务履约：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务合同写明夜间照护，记录只覆盖白天。你准备怎么向对方说明情况？\n依据：服务合同、值守记录与服务对象反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，回头问问是否真的解决",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "养老服务履约：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务合同写明夜间照护，记录只覆盖白天。你准备怎么向对方说明情况？\n依据：服务合同、值守记录与服务对象反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，回头问问是否真的解决",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域养老服务质量监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务合同写明夜间照护，记录只覆盖白天。你准备怎么向对方说明情况？\n依据：服务合同、值守记录与服务对象反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，回头问问是否真的解决",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国养老服务标准评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务合同写明夜间照护，记录只覆盖白天。你准备怎么向对方说明情况？\n依据：服务合同、值守记录与服务对象反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实夜间照护缺口，要求运营方补足承诺并复查，回头问问是否真的解决",
     "先补足高风险时段的照护；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、值守记录与服务对象反馈",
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
    "text": "核实夜间照护缺口，要求运营方补足承诺并复查，回头问问是否真的解决",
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
   "index": 1,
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
  "id": "mca.F4.4.2",
  "title": "社会组织年报核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公益项目支出与募集用途不符，报告只列总支出。你准备怎么向对方说明情况？\n依据：募集说明、项目账与受益记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "社会组织年报核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公益项目支出与募集用途不符，报告只列总支出。你准备怎么向对方说明情况？\n依据：募集说明、项目账与受益记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，回头问问是否真的解决",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "社会组织年报核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公益项目支出与募集用途不符，报告只列总支出。你准备怎么向对方说明情况？\n依据：募集说明、项目账与受益记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，回头问问是否真的解决",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省社会组织监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：公益项目支出与募集用途不符，报告只列总支出。你准备怎么向对方说明情况？\n依据：募集说明、项目账与受益记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，回头问问是否真的解决",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "募集说明、项目账与受益记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国社会组织年报规则评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：公益项目支出与募集用途不符，报告只列总支出。你准备怎么向对方说明情况？\n依据：募集说明、项目账与受益记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分合规用途和争议支出，依法提出核查和整改意见，回头问问是否真的解决",
     "先核清用途和凭证一致的项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "募集说明、项目账与受益记录",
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
    "text": "区分合规用途和争议支出，依法提出核查和整改意见，回头问问是否真的解决",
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
   "index": 4,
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
  "id": "hrss.F4.1.2",
  "title": "社保关系转移：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。你准备怎么向对方说明情况？\n依据：缴费期间、转移函与账户记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "社保关系转移：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。你准备怎么向对方说明情况？\n依据：缴费期间、转移函与账户记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，回头问问是否真的解决",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "社保关系转移：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。你准备怎么向对方说明情况？\n依据：缴费期间、转移函与账户记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，回头问问是否真的解决",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省内社保转移协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。你准备怎么向对方说明情况？\n依据：缴费期间、转移函与账户记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，回头问问是否真的解决",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "缴费期间、转移函与账户记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国社保关系转移制度完善：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：接收时间与原账户记账期间不一致，部分缴费尚未衔接。你准备怎么向对方说明情况？\n依据：缴费期间、转移函与账户记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间和责任，依法续接账户并保留纠错渠道，回头问问是否真的解决",
     "先续接期间一致的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "缴费期间、转移函与账户记录",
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
    "text": "核对期间和责任，依法续接账户并保留纠错渠道，回头问问是否真的解决",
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
   "index": 1,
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
  "id": "hrss.F4.3.0",
  "title": "劳动争议服务：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：调解统计只列签字数，协议履行和权利告知没有记录。这周就要答复，你准备怎么办？\n依据：受理记录、协议条款与履行凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "劳动争议服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：调解统计只列签字数，协议履行和权利告知没有记录。这周就要答复，你准备怎么办？\n依据：受理记录、协议条款与履行凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "劳动争议服务：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：调解统计只列签字数，协议履行和权利告知没有记录。这周就要答复，你准备怎么办？\n依据：受理记录、协议条款与履行凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域劳动争议协同：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：调解统计只列签字数，协议履行和权利告知没有记录。这周就要答复，你准备怎么办？\n依据：受理记录、协议条款与履行凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国劳动争议服务规范：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：调解统计只列签字数，协议履行和权利告知没有记录。这周就要答复，你准备怎么办？\n依据：受理记录、协议条款与履行凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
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
    "text": "核实自愿性与实际履行，保留依法申请仲裁等渠道",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "hrss.F4.3.1",
  "title": "劳动争议服务：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：调解统计只列签字数，协议履行和权利告知没有记录。人手只够做一部分，你打算怎么安排？\n依据：受理记录、协议条款与履行凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "劳动争议服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：调解统计只列签字数，协议履行和权利告知没有记录。人手只够做一部分，你打算怎么安排？\n依据：受理记录、协议条款与履行凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，再安排剩下的工作",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "劳动争议服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：调解统计只列签字数，协议履行和权利告知没有记录。人手只够做一部分，你打算怎么安排？\n依据：受理记录、协议条款与履行凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，再安排剩下的工作",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域劳动争议协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：调解统计只列签字数，协议履行和权利告知没有记录。人手只够做一部分，你打算怎么安排？\n依据：受理记录、协议条款与履行凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，再安排剩下的工作",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国劳动争议服务规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：调解统计只列签字数，协议履行和权利告知没有记录。人手只够做一部分，你打算怎么安排？\n依据：受理记录、协议条款与履行凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，再安排剩下的工作",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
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
    "text": "核实自愿性与实际履行，保留依法申请仲裁等渠道，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "hrss.F4.3.2",
  "title": "劳动争议服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：调解统计只列签字数，协议履行和权利告知没有记录。你准备怎么向对方说明情况？\n依据：受理记录、协议条款与履行凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "劳动争议服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：调解统计只列签字数，协议履行和权利告知没有记录。你准备怎么向对方说明情况？\n依据：受理记录、协议条款与履行凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，回头问问是否真的解决",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "劳动争议服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：调解统计只列签字数，协议履行和权利告知没有记录。你准备怎么向对方说明情况？\n依据：受理记录、协议条款与履行凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，回头问问是否真的解决",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域劳动争议协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：调解统计只列签字数，协议履行和权利告知没有记录。你准备怎么向对方说明情况？\n依据：受理记录、协议条款与履行凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，回头问问是否真的解决",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国劳动争议服务规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：调解统计只列签字数，协议履行和权利告知没有记录。你准备怎么向对方说明情况？\n依据：受理记录、协议条款与履行凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，回头问问是否真的解决",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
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
    "text": "核实自愿性与实际履行，保留依法申请仲裁等渠道，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "hrss.F4.3.3",
  "title": "劳动争议服务：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：调解统计只列签字数，协议履行和权利告知没有记录。工作卡在这里，等你拿主意。\n依据：受理记录、协议条款与履行凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "劳动争议服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：调解统计只列签字数，协议履行和权利告知没有记录。工作卡在这里，等你拿主意。\n依据：受理记录、协议条款与履行凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，把双方分歧说清楚",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "劳动争议服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：调解统计只列签字数，协议履行和权利告知没有记录。工作卡在这里，等你拿主意。\n依据：受理记录、协议条款与履行凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，把双方分歧说清楚",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域劳动争议协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：调解统计只列签字数，协议履行和权利告知没有记录。工作卡在这里，等你拿主意。\n依据：受理记录、协议条款与履行凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，把双方分歧说清楚",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国劳动争议服务规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：调解统计只列签字数，协议履行和权利告知没有记录。工作卡在这里，等你拿主意。\n依据：受理记录、协议条款与履行凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，把双方分歧说清楚",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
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
    "text": "核实自愿性与实际履行，保留依法申请仲裁等渠道，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "hrss.F4.3.4",
  "title": "劳动争议服务：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：调解统计只列签字数，协议履行和权利告知没有记录。这周还得说明情况，你准备怎么办？\n依据：受理记录、协议条款与履行凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "劳动争议服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：调解统计只列签字数，协议履行和权利告知没有记录。这周还得说明情况，你准备怎么办？\n依据：受理记录、协议条款与履行凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，如实说明还没弄清的地方",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "劳动争议服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：调解统计只列签字数，协议履行和权利告知没有记录。这周还得说明情况，你准备怎么办？\n依据：受理记录、协议条款与履行凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，如实说明还没弄清的地方",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域劳动争议协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：调解统计只列签字数，协议履行和权利告知没有记录。这周还得说明情况，你准备怎么办？\n依据：受理记录、协议条款与履行凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，如实说明还没弄清的地方",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国劳动争议服务规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：调解统计只列签字数，协议履行和权利告知没有记录。这周还得说明情况，你准备怎么办？\n依据：受理记录、协议条款与履行凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，如实说明还没弄清的地方",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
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
    "text": "核实自愿性与实际履行，保留依法申请仲裁等渠道，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "hrss.F4.3.5",
  "title": "劳动争议服务：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：调解统计只列签字数，协议履行和权利告知没有记录。有人建议先算完成、以后再补，你会怎么选？\n依据：受理记录、协议条款与履行凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "劳动争议服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：调解统计只列签字数，协议履行和权利告知没有记录。有人建议先算完成、以后再补，你会怎么选？\n依据：受理记录、协议条款与履行凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，没做完就继续处理",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "劳动争议服务：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：调解统计只列签字数，协议履行和权利告知没有记录。有人建议先算完成、以后再补，你会怎么选？\n依据：受理记录、协议条款与履行凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，没做完就继续处理",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域劳动争议协同：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：调解统计只列签字数，协议履行和权利告知没有记录。有人建议先算完成、以后再补，你会怎么选？\n依据：受理记录、协议条款与履行凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，没做完就继续处理",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国劳动争议服务规范：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：调解统计只列签字数，协议履行和权利告知没有记录。有人建议先算完成、以后再补，你会怎么选？\n依据：受理记录、协议条款与履行凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实自愿性与实际履行，保留依法申请仲裁等渠道，没做完就继续处理",
     "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "受理记录、协议条款与履行凭证",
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
    "text": "核实自愿性与实际履行，保留依法申请仲裁等渠道，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访履行资料完整的协议；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "hrss.F4.5.2",
  "title": "工伤保障衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。你准备怎么向对方说明情况？\n依据：认定资料、服务申请与责任协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "工伤保障衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。你准备怎么向对方说明情况？\n依据：认定资料、服务申请与责任协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，回头问问是否真的解决",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "工伤保障衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。你准备怎么向对方说明情况？\n依据：认定资料、服务申请与责任协议。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，回头问问是否真的解决",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域工伤服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。你准备怎么向对方说明情况？\n依据：认定资料、服务申请与责任协议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，回头问问是否真的解决",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "认定资料、服务申请与责任协议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国工伤保险服务规则修订：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：转介康复时没有明确费用与服务责任，待遇办理被来回推转。你准备怎么向对方说明情况？\n依据：认定资料、服务申请与责任协议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清认定、待遇和康复各自权限，依法衔接服务，回头问问是否真的解决",
     "先办理条件已经齐备的待遇环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "认定资料、服务申请与责任协议",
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
    "text": "核清认定、待遇和康复各自权限，依法衔接服务，回头问问是否真的解决",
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
   "index": 5,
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
  "id": "health.F4.0.2",
  "title": "医疗质量复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。你准备怎么向对方说明情况？\n依据：病历、转诊记录与质量指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "医疗质量复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。你准备怎么向对方说明情况？\n依据：病历、转诊记录与质量指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，回头问问是否真的解决",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "医疗质量复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。你准备怎么向对方说明情况？\n依据：病历、转诊记录与质量指标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，回头问问是否真的解决",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省医疗质量评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。你准备怎么向对方说明情况？\n依据：病历、转诊记录与质量指标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，回头问问是否真的解决",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "病历、转诊记录与质量指标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国医疗质量标准修订：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：质量报表遗漏转诊后发生的问题，结果只取本院记录。你准备怎么向对方说明情况？\n依据：病历、转诊记录与质量指标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实完整服务链条，按专业程序提出改进意见，回头问问是否真的解决",
     "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "病历、转诊记录与质量指标",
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
    "text": "核实完整服务链条，按专业程序提出改进意见，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核记录完整的服务链条；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "health.F4.1.2",
  "title": "医保结算核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：结算系统把重复上传算成新增服务，费用与实际项目不符。你准备怎么向对方说明情况？\n依据：服务项目、上传批次与结算明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "医保结算核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：结算系统把重复上传算成新增服务，费用与实际项目不符。你准备怎么向对方说明情况？\n依据：服务项目、上传批次与结算明细。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，回头问问是否真的解决",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "医保结算核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：结算系统把重复上传算成新增服务，费用与实际项目不符。你准备怎么向对方说明情况？\n依据：服务项目、上传批次与结算明细。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，回头问问是否真的解决",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省内医保结算协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：结算系统把重复上传算成新增服务，费用与实际项目不符。你准备怎么向对方说明情况？\n依据：服务项目、上传批次与结算明细。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，回头问问是否真的解决",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务项目、上传批次与结算明细",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国医保结算规则衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：结算系统把重复上传算成新增服务，费用与实际项目不符。你准备怎么向对方说明情况？\n依据：服务项目、上传批次与结算明细。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "剔除重复记录，依法区分真实服务和不符合条件费用，回头问问是否真的解决",
     "先核清有完整服务记录的费用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务项目、上传批次与结算明细",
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
    "text": "剔除重复记录，依法区分真实服务和不符合条件费用，回头问问是否真的解决",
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
   "index": 1,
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
  "id": "health.F4.2.2",
  "title": "基本公卫服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务人数包含过期随访，连续管理效果未验证。你准备怎么向对方说明情况？\n依据：随访日期、服务规范与健康记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "基本公卫服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务人数包含过期随访，连续管理效果未验证。你准备怎么向对方说明情况？\n依据：随访日期、服务规范与健康记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，回头问问是否真的解决",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "基本公卫服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务人数包含过期随访，连续管理效果未验证。你准备怎么向对方说明情况？\n依据：随访日期、服务规范与健康记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，回头问问是否真的解决",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域基本公卫覆盖评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务人数包含过期随访，连续管理效果未验证。你准备怎么向对方说明情况？\n依据：随访日期、服务规范与健康记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，回头问问是否真的解决",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "随访日期、服务规范与健康记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国基本公卫服务标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务人数包含过期随访，连续管理效果未验证。你准备怎么向对方说明情况？\n依据：随访日期、服务规范与健康记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开有效覆盖和历史记录，组织责任机构依法补足服务，回头问问是否真的解决",
     "先核验重点对象的有效服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "随访日期、服务规范与健康记录",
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
    "text": "分开有效覆盖和历史记录，组织责任机构依法补足服务，回头问问是否真的解决",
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
   "index": 2,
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
  "id": "health.F4.4.2",
  "title": "疾病监测信息：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：报告按接收日合并病例，发生时点与监测窗口不一致。你准备怎么向对方说明情况？\n依据：原始报告、发生时点与复核规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "疾病监测信息：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：报告按接收日合并病例，发生时点与监测窗口不一致。你准备怎么向对方说明情况？\n依据：原始报告、发生时点与复核规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法校正监测窗口，分开已核病例与待核信息，回头问问是否真的解决",
     "先核实来源和时点完整的报告；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始报告、发生时点与复核规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "疾病监测信息：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：报告按接收日合并病例，发生时点与监测窗口不一致。你准备怎么向对方说明情况？\n依据：原始报告、发生时点与复核规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法校正监测窗口，分开已核病例与待核信息，回头问问是否真的解决",
     "先核实来源和时点完整的报告；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始报告、发生时点与复核规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域疾控信息协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：报告按接收日合并病例，发生时点与监测窗口不一致。你准备怎么向对方说明情况？\n依据：原始报告、发生时点与复核规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法校正监测窗口，分开已核病例与待核信息，回头问问是否真的解决",
     "先核实来源和时点完整的报告；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始报告、发生时点与复核规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国疾病监测制度衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：报告按接收日合并病例，发生时点与监测窗口不一致。你准备怎么向对方说明情况？\n依据：原始报告、发生时点与复核规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法校正监测窗口，分开已核病例与待核信息，回头问问是否真的解决",
     "先核实来源和时点完整的报告；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始报告、发生时点与复核规则",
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
    "text": "依法校正监测窗口，分开已核病例与待核信息，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源和时点完整的报告；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "natres.F4.0.2",
  "title": "土地登记纠错：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：历史编码变更后两份记录指向同一权属，未保留更正链条。你准备怎么向对方说明情况？\n依据：权属来源、地籍资料与历史版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "土地登记纠错：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：历史编码变更后两份记录指向同一权属，未保留更正链条。你准备怎么向对方说明情况？\n依据：权属来源、地籍资料与历史版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，回头问问是否真的解决",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "土地登记纠错：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：历史编码变更后两份记录指向同一权属，未保留更正链条。你准备怎么向对方说明情况？\n依据：权属来源、地籍资料与历史版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，回头问问是否真的解决",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域不动产登记质量监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：历史编码变更后两份记录指向同一权属，未保留更正链条。你准备怎么向对方说明情况？\n依据：权属来源、地籍资料与历史版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，回头问问是否真的解决",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国不动产登记规则衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：历史编码变更后两份记录指向同一权属，未保留更正链条。你准备怎么向对方说明情况？\n依据：权属来源、地籍资料与历史版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核清权属和版本关系，保留异议与更正程序，回头问问是否真的解决",
     "先核对来源完整且无争议的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权属来源、地籍资料与历史版本",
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
    "text": "依法核清权属和版本关系，保留异议与更正程序，回头问问是否真的解决",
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
   "index": 0,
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
  "id": "natres.F4.3.2",
  "title": "用地前置审查：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：论证把意向地块写成已完成法定前置条件。你准备怎么向对方说明情况？\n依据：申请材料、预审意见与批准范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "用地前置审查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：论证把意向地块写成已完成法定前置条件。你准备怎么向对方说明情况？\n依据：申请材料、预审意见与批准范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开意向和已批条件，不以进度承诺替代用地程序，回头问问是否真的解决",
     "先核清前置材料完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请材料、预审意见与批准范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "用地前置审查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：论证把意向地块写成已完成法定前置条件。你准备怎么向对方说明情况？\n依据：申请材料、预审意见与批准范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开意向和已批条件，不以进度承诺替代用地程序，回头问问是否真的解决",
     "先核清前置材料完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请材料、预审意见与批准范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级用地申报复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：论证把意向地块写成已完成法定前置条件。你准备怎么向对方说明情况？\n依据：申请材料、预审意见与批准范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开意向和已批条件，不以进度承诺替代用地程序，回头问问是否真的解决",
     "先核清前置材料完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请材料、预审意见与批准范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家重大工程用地审查衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：论证把意向地块写成已完成法定前置条件。你准备怎么向对方说明情况？\n依据：申请材料、预审意见与批准范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开意向和已批条件，不以进度承诺替代用地程序，回头问问是否真的解决",
     "先核清前置材料完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请材料、预审意见与批准范围",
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
    "text": "分开意向和已批条件，不以进度承诺替代用地程序，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清前置材料完整的部分；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "natres.F4.4.2",
  "title": "林草资源管理：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：资源报表把修复计划记成已恢复面积。你准备怎么向对方说明情况？\n依据：资源底图、实施记录与效果监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "林草资源管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：资源报表把修复计划记成已恢复面积。你准备怎么向对方说明情况？\n依据：资源底图、实施记录与效果监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，回头问问是否真的解决",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "林草资源管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：资源报表把修复计划记成已恢复面积。你准备怎么向对方说明情况？\n依据：资源底图、实施记录与效果监测。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，回头问问是否真的解决",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域林草资源监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：资源报表把修复计划记成已恢复面积。你准备怎么向对方说明情况？\n依据：资源底图、实施记录与效果监测。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，回头问问是否真的解决",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资源底图、实施记录与效果监测",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国林草资源保护制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：资源报表把修复计划记成已恢复面积。你准备怎么向对方说明情况？\n依据：资源底图、实施记录与效果监测。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别记录计划、实施与恢复效果，依法复核验收条件，回头问问是否真的解决",
     "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资源底图、实施记录与效果监测",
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
    "text": "分别记录计划、实施与恢复效果，依法复核验收条件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认已有监测证据的恢复部分；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "housing.F4.5.2",
  "title": "无障碍住房改建：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：验收照片无法证明真实动线可用，使用反馈未记录。你准备怎么向对方说明情况？\n依据：改建标准、使用测试与居住反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "无障碍住房改建：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：验收照片无法证明真实动线可用，使用反馈未记录。你准备怎么向对方说明情况？\n依据：改建标准、使用测试与居住反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际使用障碍，按批准方案提出纠正措施，回头问问是否真的解决",
     "先改善已经确认的关键动线；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "改建标准、使用测试与居住反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "无障碍住房改建：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：验收照片无法证明真实动线可用，使用反馈未记录。你准备怎么向对方说明情况？\n依据：改建标准、使用测试与居住反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际使用障碍，按批准方案提出纠正措施，回头问问是否真的解决",
     "先改善已经确认的关键动线；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "改建标准、使用测试与居住反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省适老住房服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：验收照片无法证明真实动线可用，使用反馈未记录。你准备怎么向对方说明情况？\n依据：改建标准、使用测试与居住反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际使用障碍，按批准方案提出纠正措施，回头问问是否真的解决",
     "先改善已经确认的关键动线；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "改建标准、使用测试与居住反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国适老无障碍住房标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：验收照片无法证明真实动线可用，使用反馈未记录。你准备怎么向对方说明情况？\n依据：改建标准、使用测试与居住反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际使用障碍，按批准方案提出纠正措施，回头问问是否真的解决",
     "先改善已经确认的关键动线；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "改建标准、使用测试与居住反馈",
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
    "text": "核实实际使用障碍，按批准方案提出纠正措施，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先改善已经确认的关键动线；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "mee.F4.0.2",
  "title": "排污许可核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：排放统计缺失停测时段，报告将缺测值当成零排放。你准备怎么向对方说明情况？\n依据：许可条件、监测日志与生产记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "排污许可核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：排放统计缺失停测时段，报告将缺测值当成零排放。你准备怎么向对方说明情况？\n依据：许可条件、监测日志与生产记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，回头问问是否真的解决",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "排污许可核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：排放统计缺失停测时段，报告将缺测值当成零排放。你准备怎么向对方说明情况？\n依据：许可条件、监测日志与生产记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，回头问问是否真的解决",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省排污许可执行监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：排放统计缺失停测时段，报告将缺测值当成零排放。你准备怎么向对方说明情况？\n依据：许可条件、监测日志与生产记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，回头问问是否真的解决",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可条件、监测日志与生产记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国排污许可标准评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：排放统计缺失停测时段，报告将缺测值当成零排放。你准备怎么向对方说明情况？\n依据：许可条件、监测日志与生产记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开缺测和真实排放，依法复核达标与整改条件，回头问问是否真的解决",
     "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可条件、监测日志与生产记录",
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
    "text": "分开缺测和真实排放，依法复核达标与整改条件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验监测完整的排放期间；剩下的约好谁来做、什么时候做",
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
   "line": "mee",
   "index": 0,
   "kind": 2,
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
  "id": "mee.F4.1.2",
  "title": "水污染治理：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：上下游采样时点不同，汇总结论无法判断污染变化。你准备怎么向对方说明情况？\n依据：采样时点、断面与流量记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "水污染治理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：上下游采样时点不同，汇总结论无法判断污染变化。你准备怎么向对方说明情况？\n依据：采样时点、断面与流量记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，回头问问是否真的解决",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "水污染治理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：上下游采样时点不同，汇总结论无法判断污染变化。你准备怎么向对方说明情况？\n依据：采样时点、断面与流量记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，回头问问是否真的解决",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市流域水质协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：上下游采样时点不同，汇总结论无法判断污染变化。你准备怎么向对方说明情况？\n依据：采样时点、断面与流量记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，回头问问是否真的解决",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采样时点、断面与流量记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省流域污染联防联控：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：上下游采样时点不同，汇总结论无法判断污染变化。你准备怎么向对方说明情况？\n依据：采样时点、断面与流量记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐可比条件并联合复测，不凭单次数据预定责任，回头问问是否真的解决",
     "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "采样时点、断面与流量记录",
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
    "text": "对齐可比条件并联合复测，不凭单次数据预定责任，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分析时点与断面可比的结果；剩下的约好谁来做、什么时候做",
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
   "line": "mee",
   "index": 1,
   "kind": 2,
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
  "id": "mee.F4.3.2",
  "title": "固废处置监督：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：接收回执只有签收数量，没有核实合法处理去向。你准备怎么向对方说明情况？\n依据：转移联单、资质范围与处置记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "固废处置监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：接收回执只有签收数量，没有核实合法处理去向。你准备怎么向对方说明情况？\n依据：转移联单、资质范围与处置记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，回头问问是否真的解决",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "固废处置监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：接收回执只有签收数量，没有核实合法处理去向。你准备怎么向对方说明情况？\n依据：转移联单、资质范围与处置记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，回头问问是否真的解决",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域固废转移监管：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：接收回执只有签收数量，没有核实合法处理去向。你准备怎么向对方说明情况？\n依据：转移联单、资质范围与处置记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，回头问问是否真的解决",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "转移联单、资质范围与处置记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省固废转移规则衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：接收回执只有签收数量，没有核实合法处理去向。你准备怎么向对方说明情况？\n依据：转移联单、资质范围与处置记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实接收与处理，保留全过程去向证据，回头问问是否真的解决",
     "先核清去向和资质完整的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "转移联单、资质范围与处置记录",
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
    "text": "依法核实接收与处理，保留全过程去向证据，回头问问是否真的解决",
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
   "line": "mee",
   "index": 3,
   "kind": 2,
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
  "id": "mee.F4.4.2",
  "title": "环评实施复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：实际建设范围超出评价内容，说明只写总投资未变。你准备怎么向对方说明情况？\n依据：评价文件、批准范围与建设变更。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "环评实施复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：实际建设范围超出评价内容，说明只写总投资未变。你准备怎么向对方说明情况？\n依据：评价文件、批准范围与建设变更。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按相应权限评估变更影响，不以投资总额替代环境条件，回头问问是否真的解决",
     "先核验未变更且证据完整的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "评价文件、批准范围与建设变更",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "环评实施复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：实际建设范围超出评价内容，说明只写总投资未变。你准备怎么向对方说明情况？\n依据：评价文件、批准范围与建设变更。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按相应权限评估变更影响，不以投资总额替代环境条件，回头问问是否真的解决",
     "先核验未变更且证据完整的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "评价文件、批准范围与建设变更",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级环评执行检查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：实际建设范围超出评价内容，说明只写总投资未变。你准备怎么向对方说明情况？\n依据：评价文件、批准范围与建设变更。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按相应权限评估变更影响，不以投资总额替代环境条件，回头问问是否真的解决",
     "先核验未变更且证据完整的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "评价文件、批准范围与建设变更",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家重大项目环评衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：实际建设范围超出评价内容，说明只写总投资未变。你准备怎么向对方说明情况？\n依据：评价文件、批准范围与建设变更。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按相应权限评估变更影响，不以投资总额替代环境条件，回头问问是否真的解决",
     "先核验未变更且证据完整的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "评价文件、批准范围与建设变更",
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
    "text": "按相应权限评估变更影响，不以投资总额替代环境条件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验未变更且证据完整的内容；剩下的约好谁来做、什么时候做",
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
   "line": "mee",
   "index": 4,
   "kind": 2,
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
  "id": "tax.F4.0.2",
  "title": "税费退付核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：重复提交的申请被计成两个独立退付事项。你准备怎么向对方说明情况？\n依据：申报编号、期间与退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "税费退付核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：重复提交的申请被计成两个独立退付事项。你准备怎么向对方说明情况？\n依据：申报编号、期间与退付流水。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，回头问问是否真的解决",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "税费退付核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：重复提交的申请被计成两个独立退付事项。你准备怎么向对方说明情况？\n依据：申报编号、期间与退付流水。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，回头问问是否真的解决",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域退付质量评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：重复提交的申请被计成两个独立退付事项。你准备怎么向对方说明情况？\n依据：申报编号、期间与退付流水。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，回头问问是否真的解决",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申报编号、期间与退付流水",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国税费退付规则修订：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：重复提交的申请被计成两个独立退付事项。你准备怎么向对方说明情况？\n依据：申报编号、期间与退付流水。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对期间和实际退付，依法处理重复记录，回头问问是否真的解决",
     "先核清编号与凭证一致的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申报编号、期间与退付流水",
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
    "text": "核对期间和实际退付，依法处理重复记录，回头问问是否真的解决",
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
   "index": 0,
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
  "id": "tax.F4.1.2",
  "title": "发票业务服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务反馈只看开具成功率，纠错和风险核验未单列。你准备怎么向对方说明情况？\n依据：业务日志、纠错申请与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "发票业务服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务反馈只看开具成功率，纠错和风险核验未单列。你准备怎么向对方说明情况？\n依据：业务日志、纠错申请与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，回头问问是否真的解决",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "发票业务服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务反馈只看开具成功率，纠错和风险核验未单列。你准备怎么向对方说明情况？\n依据：业务日志、纠错申请与核验依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，回头问问是否真的解决",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省发票服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务反馈只看开具成功率，纠错和风险核验未单列。你准备怎么向对方说明情况？\n依据：业务日志、纠错申请与核验依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，回头问问是否真的解决",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国发票服务标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务反馈只看开具成功率，纠错和风险核验未单列。你准备怎么向对方说明情况？\n依据：业务日志、纠错申请与核验依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分技术成功和合规办理，保留依法纠错渠道，回头问问是否真的解决",
     "先处理规则与材料完整的纠错事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "业务日志、纠错申请与核验依据",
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
    "text": "区分技术成功和合规办理，保留依法纠错渠道，回头问问是否真的解决",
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
   "index": 1,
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
  "id": "tax.F4.3.2",
  "title": "税收风险协查：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：风险提示把行业均值差异直接当作违法事实。你准备怎么向对方说明情况？\n依据：交易记录、行业口径与风险依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "税收风险协查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：风险提示把行业均值差异直接当作违法事实。你准备怎么向对方说明情况？\n依据：交易记录、行业口径与风险依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分风险线索和证据，依法开展协查，回头问问是否真的解决",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "税收风险协查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：风险提示把行业均值差异直接当作违法事实。你准备怎么向对方说明情况？\n依据：交易记录、行业口径与风险依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分风险线索和证据，依法开展协查，回头问问是否真的解决",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市税收风险协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：风险提示把行业均值差异直接当作违法事实。你准备怎么向对方说明情况？\n依据：交易记录、行业口径与风险依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分风险线索和证据，依法开展协查，回头问问是否真的解决",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "交易记录、行业口径与风险依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省税收风险协查规则：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：风险提示把行业均值差异直接当作违法事实。你准备怎么向对方说明情况？\n依据：交易记录、行业口径与风险依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分风险线索和证据，依法开展协查，回头问问是否真的解决",
     "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "交易记录、行业口径与风险依据",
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
    "text": "区分风险线索和证据，依法开展协查，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验交易链条清楚的风险；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "tobacco.F4.0.2",
  "title": "许可条件复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：申请条件变化后仍沿用旧核验结论。你准备怎么向对方说明情况？\n依据：许可规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "许可条件复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：申请条件变化后仍沿用旧核验结论。你准备怎么向对方说明情况？\n依据：许可规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，回头问问是否真的解决",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "许可条件复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：申请条件变化后仍沿用旧核验结论。你准备怎么向对方说明情况？\n依据：许可规则、申请版本与核验记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，回头问问是否真的解决",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域烟草许可政策执行：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：申请条件变化后仍沿用旧核验结论。你准备怎么向对方说明情况？\n依据：许可规则、申请版本与核验记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，回头问问是否真的解决",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可规则、申请版本与核验记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国烟草专卖许可规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：申请条件变化后仍沿用旧核验结论。你准备怎么向对方说明情况？\n依据：许可规则、申请版本与核验记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按有权机关许可程序重新核验，不以经营意愿替代条件，回头问问是否真的解决",
     "先核清条件未变且资料完整的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可规则、申请版本与核验记录",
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
    "text": "按有权机关许可程序重新核验，不以经营意愿替代条件，回头问问是否真的解决",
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
   "line": "tobacco",
   "index": 0,
   "kind": 2,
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
  "id": "tobacco.F4.1.2",
  "title": "专卖物品保管：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：查获物品交接数与库存数不一致。你准备怎么向对方说明情况？\n依据：清单编号、交接凭证与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "专卖物品保管：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：查获物品交接数与库存数不一致。你准备怎么向对方说明情况？\n依据：清单编号、交接凭证与库存记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，回头问问是否真的解决",
     "先核清编号与库存吻合的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "专卖物品保管：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：查获物品交接数与库存数不一致。你准备怎么向对方说明情况？\n依据：清单编号、交接凭证与库存记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，回头问问是否真的解决",
     "先核清编号与库存吻合的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省内专卖物品管理监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：查获物品交接数与库存数不一致。你准备怎么向对方说明情况？\n依据：清单编号、交接凭证与库存记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，回头问问是否真的解决",
     "先核清编号与库存吻合的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国专卖物品管理制度：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：查获物品交接数与库存数不一致。你准备怎么向对方说明情况？\n依据：清单编号、交接凭证与库存记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "逐项核验去向，依法保留处理和救济记录，回头问问是否真的解决",
     "先核清编号与库存吻合的批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "清单编号、交接凭证与库存记录",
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
    "text": "逐项核验去向，依法保留处理和救济记录，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与库存吻合的批次；剩下的约好谁来做、什么时候做",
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
   "line": "tobacco",
   "index": 1,
   "kind": 2,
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
  "id": "tobacco.F4.2.2",
  "title": "货源服务安排：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：需求测算包含重复订货，真实供应缺口未明确。你准备怎么向对方说明情况？\n依据：订单编号、供货记录与需求期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "货源服务安排：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：需求测算包含重复订货，真实供应缺口未明确。你准备怎么向对方说明情况？\n依据：订单编号、供货记录与需求期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，回头问问是否真的解决",
     "先安排需求和供应均可验证的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "货源服务安排：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：需求测算包含重复订货，真实供应缺口未明确。你准备怎么向对方说明情况？\n依据：订单编号、供货记录与需求期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，回头问问是否真的解决",
     "先安排需求和供应均可验证的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级货源组织：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：需求测算包含重复订货，真实供应缺口未明确。你准备怎么向对方说明情况？\n依据：订单编号、供货记录与需求期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，回头问问是否真的解决",
     "先安排需求和供应均可验证的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "订单编号、供货记录与需求期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国烟草货源供需衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：需求测算包含重复订货，真实供应缺口未明确。你准备怎么向对方说明情况？\n依据：订单编号、供货记录与需求期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实需求组织合法供应，公开服务规则，回头问问是否真的解决",
     "先安排需求和供应均可验证的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "订单编号、供货记录与需求期间",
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
    "text": "按真实需求组织合法供应，公开服务规则，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排需求和供应均可验证的部分；剩下的约好谁来做、什么时候做",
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
   "line": "tobacco",
   "index": 2,
   "kind": 2,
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
  "id": "tobacco.F4.4.0",
  "title": "经营服务反馈：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：投诉登记被写成已经解决，经营者尚未获得实际回复。这周就要答复，你准备怎么办？\n依据：服务请求、转办记录与回复凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "经营服务反馈：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：投诉登记被写成已经解决，经营者尚未获得实际回复。这周就要答复，你准备怎么办？\n依据：服务请求、转办记录与回复凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "经营服务反馈：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：投诉登记被写成已经解决，经营者尚未获得实际回复。这周就要答复，你准备怎么办？\n依据：服务请求、转办记录与回复凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省专卖服务质量评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：投诉登记被写成已经解决，经营者尚未获得实际回复。这周就要答复，你准备怎么办？\n依据：服务请求、转办记录与回复凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国专卖服务规则衔接：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：投诉登记被写成已经解决，经营者尚未获得实际回复。这周就要答复，你准备怎么办？\n依据：服务请求、转办记录与回复凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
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
    "text": "分别核实登记和答复，纠正重复发生的服务缺口",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "tobacco.F4.4.1",
  "title": "经营服务反馈：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：投诉登记被写成已经解决，经营者尚未获得实际回复。人手只够做一部分，你打算怎么安排？\n依据：服务请求、转办记录与回复凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "经营服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投诉登记被写成已经解决，经营者尚未获得实际回复。人手只够做一部分，你打算怎么安排？\n依据：服务请求、转办记录与回复凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，再安排剩下的工作",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "经营服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投诉登记被写成已经解决，经营者尚未获得实际回复。人手只够做一部分，你打算怎么安排？\n依据：服务请求、转办记录与回复凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，再安排剩下的工作",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省专卖服务质量评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投诉登记被写成已经解决，经营者尚未获得实际回复。人手只够做一部分，你打算怎么安排？\n依据：服务请求、转办记录与回复凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，再安排剩下的工作",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国专卖服务规则衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投诉登记被写成已经解决，经营者尚未获得实际回复。人手只够做一部分，你打算怎么安排？\n依据：服务请求、转办记录与回复凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，再安排剩下的工作",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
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
    "text": "分别核实登记和答复，纠正重复发生的服务缺口，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "tobacco.F4.4.2",
  "title": "经营服务反馈：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投诉登记被写成已经解决，经营者尚未获得实际回复。你准备怎么向对方说明情况？\n依据：服务请求、转办记录与回复凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "经营服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投诉登记被写成已经解决，经营者尚未获得实际回复。你准备怎么向对方说明情况？\n依据：服务请求、转办记录与回复凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，回头问问是否真的解决",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "经营服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投诉登记被写成已经解决，经营者尚未获得实际回复。你准备怎么向对方说明情况？\n依据：服务请求、转办记录与回复凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，回头问问是否真的解决",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省专卖服务质量评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：投诉登记被写成已经解决，经营者尚未获得实际回复。你准备怎么向对方说明情况？\n依据：服务请求、转办记录与回复凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，回头问问是否真的解决",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国专卖服务规则衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：投诉登记被写成已经解决，经营者尚未获得实际回复。你准备怎么向对方说明情况？\n依据：服务请求、转办记录与回复凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，回头问问是否真的解决",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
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
    "text": "分别核实登记和答复，纠正重复发生的服务缺口，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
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
   "line": "tobacco",
   "index": 4,
   "kind": 2,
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
  "id": "tobacco.F4.4.3",
  "title": "经营服务反馈：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：投诉登记被写成已经解决，经营者尚未获得实际回复。工作卡在这里，等你拿主意。\n依据：服务请求、转办记录与回复凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "经营服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投诉登记被写成已经解决，经营者尚未获得实际回复。工作卡在这里，等你拿主意。\n依据：服务请求、转办记录与回复凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，把双方分歧说清楚",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "经营服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投诉登记被写成已经解决，经营者尚未获得实际回复。工作卡在这里，等你拿主意。\n依据：服务请求、转办记录与回复凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，把双方分歧说清楚",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省专卖服务质量评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投诉登记被写成已经解决，经营者尚未获得实际回复。工作卡在这里，等你拿主意。\n依据：服务请求、转办记录与回复凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，把双方分歧说清楚",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国专卖服务规则衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投诉登记被写成已经解决，经营者尚未获得实际回复。工作卡在这里，等你拿主意。\n依据：服务请求、转办记录与回复凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，把双方分歧说清楚",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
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
    "text": "分别核实登记和答复，纠正重复发生的服务缺口，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "tobacco.F4.4.4",
  "title": "经营服务反馈：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：投诉登记被写成已经解决，经营者尚未获得实际回复。这周还得说明情况，你准备怎么办？\n依据：服务请求、转办记录与回复凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "经营服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投诉登记被写成已经解决，经营者尚未获得实际回复。这周还得说明情况，你准备怎么办？\n依据：服务请求、转办记录与回复凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，如实说明还没弄清的地方",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "经营服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投诉登记被写成已经解决，经营者尚未获得实际回复。这周还得说明情况，你准备怎么办？\n依据：服务请求、转办记录与回复凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，如实说明还没弄清的地方",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省专卖服务质量评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投诉登记被写成已经解决，经营者尚未获得实际回复。这周还得说明情况，你准备怎么办？\n依据：服务请求、转办记录与回复凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，如实说明还没弄清的地方",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国专卖服务规则衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投诉登记被写成已经解决，经营者尚未获得实际回复。这周还得说明情况，你准备怎么办？\n依据：服务请求、转办记录与回复凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，如实说明还没弄清的地方",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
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
    "text": "分别核实登记和答复，纠正重复发生的服务缺口，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "tobacco.F4.4.5",
  "title": "经营服务反馈：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：投诉登记被写成已经解决，经营者尚未获得实际回复。有人建议先算完成、以后再补，你会怎么选？\n依据：服务请求、转办记录与回复凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "经营服务反馈：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：投诉登记被写成已经解决，经营者尚未获得实际回复。有人建议先算完成、以后再补，你会怎么选？\n依据：服务请求、转办记录与回复凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，没做完就继续处理",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "经营服务反馈：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：投诉登记被写成已经解决，经营者尚未获得实际回复。有人建议先算完成、以后再补，你会怎么选？\n依据：服务请求、转办记录与回复凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，没做完就继续处理",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省专卖服务质量评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：投诉登记被写成已经解决，经营者尚未获得实际回复。有人建议先算完成、以后再补，你会怎么选？\n依据：服务请求、转办记录与回复凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，没做完就继续处理",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国专卖服务规则衔接：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：投诉登记被写成已经解决，经营者尚未获得实际回复。有人建议先算完成、以后再补，你会怎么选？\n依据：服务请求、转办记录与回复凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实登记和答复，纠正重复发生的服务缺口，没做完就继续处理",
     "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务请求、转办记录与回复凭证",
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
    "text": "分别核实登记和答复，纠正重复发生的服务缺口，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复规则与记录明确的诉求；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "fsr.F4.0.2",
  "title": "国企资产权属核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一资产在转出和接收企业均列为自有。你准备怎么向对方说明情况？\n依据：权属凭证、交割协议与资产卡片。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "国企资产权属核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一资产在转出和接收企业均列为自有。你准备怎么向对方说明情况？\n依据：权属凭证、交割协议与资产卡片。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，回头问问是否真的解决",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "国企资产权属核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一资产在转出和接收企业均列为自有。你准备怎么向对方说明情况？\n依据：权属凭证、交割协议与资产卡片。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，回头问问是否真的解决",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级国资权属监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一资产在转出和接收企业均列为自有。你准备怎么向对方说明情况？\n依据：权属凭证、交割协议与资产卡片。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，回头问问是否真的解决",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央企业资产权属监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一资产在转出和接收企业均列为自有。你准备怎么向对方说明情况？\n依据：权属凭证、交割协议与资产卡片。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按出资人权限核清权属和交割时点，督促更正重复列账，回头问问是否真的解决",
     "先盘点权属与凭证一致的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "权属凭证、交割协议与资产卡片",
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
    "text": "按出资人权限核清权属和交割时点，督促更正重复列账，回头问问是否真的解决",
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
   "index": 0,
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
  "id": "fsr.F4.3.0",
  "title": "国企产权交易：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：评估基准未反映停用资产，披露资料仍沿用旧产能。这周就要答复，你准备怎么办？\n依据：评估报告、资产状态与披露记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国企产权交易：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：评估基准未反映停用资产，披露资料仍沿用旧产能。这周就要答复，你准备怎么办？\n依据：评估报告、资产状态与披露记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企产权交易：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：评估基准未反映停用资产，披露资料仍沿用旧产能。这周就要答复，你准备怎么办？\n依据：评估报告、资产状态与披露记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级国有产权交易监督：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：评估基准未反映停用资产，披露资料仍沿用旧产能。这周就要答复，你准备怎么办？\n依据：评估报告、资产状态与披露记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国国有产权交易规则：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：评估基准未反映停用资产，披露资料仍沿用旧产能。这周就要答复，你准备怎么办？\n依据：评估报告、资产状态与披露记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "评估报告、资产状态与披露记录",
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
    "text": "依法复核重大变化和交易条件，保留真实披露",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "fsr.F4.3.1",
  "title": "国企产权交易：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：评估基准未反映停用资产，披露资料仍沿用旧产能。人手只够做一部分，你打算怎么安排？\n依据：评估报告、资产状态与披露记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "国企产权交易：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：评估基准未反映停用资产，披露资料仍沿用旧产能。人手只够做一部分，你打算怎么安排？\n依据：评估报告、资产状态与披露记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，再安排剩下的工作",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "国企产权交易：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：评估基准未反映停用资产，披露资料仍沿用旧产能。人手只够做一部分，你打算怎么安排？\n依据：评估报告、资产状态与披露记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，再安排剩下的工作",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级国有产权交易监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：评估基准未反映停用资产，披露资料仍沿用旧产能。人手只够做一部分，你打算怎么安排？\n依据：评估报告、资产状态与披露记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，再安排剩下的工作",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国国有产权交易规则：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：评估基准未反映停用资产，披露资料仍沿用旧产能。人手只够做一部分，你打算怎么安排？\n依据：评估报告、资产状态与披露记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，再安排剩下的工作",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "评估报告、资产状态与披露记录",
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
    "text": "依法复核重大变化和交易条件，保留真实披露，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "fsr.F4.3.2",
  "title": "国企产权交易：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：评估基准未反映停用资产，披露资料仍沿用旧产能。你准备怎么向对方说明情况？\n依据：评估报告、资产状态与披露记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "国企产权交易：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：评估基准未反映停用资产，披露资料仍沿用旧产能。你准备怎么向对方说明情况？\n依据：评估报告、资产状态与披露记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，回头问问是否真的解决",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "国企产权交易：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：评估基准未反映停用资产，披露资料仍沿用旧产能。你准备怎么向对方说明情况？\n依据：评估报告、资产状态与披露记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，回头问问是否真的解决",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级国有产权交易监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：评估基准未反映停用资产，披露资料仍沿用旧产能。你准备怎么向对方说明情况？\n依据：评估报告、资产状态与披露记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，回头问问是否真的解决",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国国有产权交易规则：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：评估基准未反映停用资产，披露资料仍沿用旧产能。你准备怎么向对方说明情况？\n依据：评估报告、资产状态与披露记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，回头问问是否真的解决",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "评估报告、资产状态与披露记录",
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
    "text": "依法复核重大变化和交易条件，保留真实披露，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "fsr.F4.3.3",
  "title": "国企产权交易：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：评估基准未反映停用资产，披露资料仍沿用旧产能。工作卡在这里，等你拿主意。\n依据：评估报告、资产状态与披露记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "国企产权交易：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：评估基准未反映停用资产，披露资料仍沿用旧产能。工作卡在这里，等你拿主意。\n依据：评估报告、资产状态与披露记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，把双方分歧说清楚",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "国企产权交易：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：评估基准未反映停用资产，披露资料仍沿用旧产能。工作卡在这里，等你拿主意。\n依据：评估报告、资产状态与披露记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，把双方分歧说清楚",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级国有产权交易监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：评估基准未反映停用资产，披露资料仍沿用旧产能。工作卡在这里，等你拿主意。\n依据：评估报告、资产状态与披露记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，把双方分歧说清楚",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国国有产权交易规则：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：评估基准未反映停用资产，披露资料仍沿用旧产能。工作卡在这里，等你拿主意。\n依据：评估报告、资产状态与披露记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，把双方分歧说清楚",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "评估报告、资产状态与披露记录",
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
    "text": "依法复核重大变化和交易条件，保留真实披露，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "fsr.F4.3.4",
  "title": "国企产权交易：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：评估基准未反映停用资产，披露资料仍沿用旧产能。这周还得说明情况，你准备怎么办？\n依据：评估报告、资产状态与披露记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "国企产权交易：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：评估基准未反映停用资产，披露资料仍沿用旧产能。这周还得说明情况，你准备怎么办？\n依据：评估报告、资产状态与披露记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，如实说明还没弄清的地方",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "国企产权交易：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：评估基准未反映停用资产，披露资料仍沿用旧产能。这周还得说明情况，你准备怎么办？\n依据：评估报告、资产状态与披露记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，如实说明还没弄清的地方",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级国有产权交易监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：评估基准未反映停用资产，披露资料仍沿用旧产能。这周还得说明情况，你准备怎么办？\n依据：评估报告、资产状态与披露记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，如实说明还没弄清的地方",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国国有产权交易规则：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：评估基准未反映停用资产，披露资料仍沿用旧产能。这周还得说明情况，你准备怎么办？\n依据：评估报告、资产状态与披露记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，如实说明还没弄清的地方",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "评估报告、资产状态与披露记录",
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
    "text": "依法复核重大变化和交易条件，保留真实披露，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "fsr.F4.3.5",
  "title": "国企产权交易：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：评估基准未反映停用资产，披露资料仍沿用旧产能。有人建议先算完成、以后再补，你会怎么选？\n依据：评估报告、资产状态与披露记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "国企产权交易：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：评估基准未反映停用资产，披露资料仍沿用旧产能。有人建议先算完成、以后再补，你会怎么选？\n依据：评估报告、资产状态与披露记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，没做完就继续处理",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "国企产权交易：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：评估基准未反映停用资产，披露资料仍沿用旧产能。有人建议先算完成、以后再补，你会怎么选？\n依据：评估报告、资产状态与披露记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，没做完就继续处理",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级国有产权交易监督：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：评估基准未反映停用资产，披露资料仍沿用旧产能。有人建议先算完成、以后再补，你会怎么选？\n依据：评估报告、资产状态与披露记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，没做完就继续处理",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "评估报告、资产状态与披露记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国国有产权交易规则：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：评估基准未反映停用资产，披露资料仍沿用旧产能。有人建议先算完成、以后再补，你会怎么选？\n依据：评估报告、资产状态与披露记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法复核重大变化和交易条件，保留真实披露，没做完就继续处理",
     "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "评估报告、资产状态与披露记录",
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
    "text": "依法复核重大变化和交易条件，保留真实披露，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清状态和评估依据完整的资产；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "fsr.F4.4.2",
  "title": "国企考核评价：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：一次性资产处置所得被计成持续经营盈利。你准备怎么向对方说明情况？\n依据：财务报表、收益来源与服务指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "国企考核评价：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：一次性资产处置所得被计成持续经营盈利。你准备怎么向对方说明情况？\n依据：财务报表、收益来源与服务指标。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，回头问问是否真的解决",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "国企考核评价：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：一次性资产处置所得被计成持续经营盈利。你准备怎么向对方说明情况？\n依据：财务报表、收益来源与服务指标。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，回头问问是否真的解决",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省属企业考核标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：一次性资产处置所得被计成持续经营盈利。你准备怎么向对方说明情况？\n依据：财务报表、收益来源与服务指标。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，回头问问是否真的解决",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "财务报表、收益来源与服务指标",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央企业经营考核规则：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：一次性资产处置所得被计成持续经营盈利。你准备怎么向对方说明情况？\n依据：财务报表、收益来源与服务指标。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开一次性收益与经营效果，按规则核定考核建议，回头问问是否真的解决",
     "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "财务报表、收益来源与服务指标",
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
    "text": "分开一次性收益与经营效果，按规则核定考核建议，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价经审计且口径清楚的指标；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "power.F4.1.2",
  "title": "业扩报装服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：受理完成被当成接电完成，必要建设条件尚未落实。你准备怎么向对方说明情况？\n依据：申请记录、工程条件与接电凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "业扩报装服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：受理完成被当成接电完成，必要建设条件尚未落实。你准备怎么向对方说明情况？\n依据：申请记录、工程条件与接电凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开受理、建设和接电，按规则告知真实进度，回头问问是否真的解决",
     "先办理建设条件齐备的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请记录、工程条件与接电凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "业扩报装服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：受理完成被当成接电完成，必要建设条件尚未落实。你准备怎么向对方说明情况？\n依据：申请记录、工程条件与接电凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开受理、建设和接电，按规则告知真实进度，回头问问是否真的解决",
     "先办理建设条件齐备的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请记录、工程条件与接电凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域业扩服务监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：受理完成被当成接电完成，必要建设条件尚未落实。你准备怎么向对方说明情况？\n依据：申请记录、工程条件与接电凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开受理、建设和接电，按规则告知真实进度，回头问问是否真的解决",
     "先办理建设条件齐备的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请记录、工程条件与接电凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国业扩服务规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：受理完成被当成接电完成，必要建设条件尚未落实。你准备怎么向对方说明情况？\n依据：申请记录、工程条件与接电凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开受理、建设和接电，按规则告知真实进度，回头问问是否真的解决",
     "先办理建设条件齐备的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请记录、工程条件与接电凭证",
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
    "text": "分开受理、建设和接电，按规则告知真实进度，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理建设条件齐备的申请；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "power.F4.2.2",
  "title": "备用电源服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：备用方案没有测试持续供电时间。你准备怎么向对方说明情况？\n依据：负荷清单、试机记录与燃料保障。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "备用电源服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：备用方案没有测试持续供电时间。你准备怎么向对方说明情况？\n依据：负荷清单、试机记录与燃料保障。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，回头问问是否真的解决",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "备用电源服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：备用方案没有测试持续供电时间。你准备怎么向对方说明情况？\n依据：负荷清单、试机记录与燃料保障。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，回头问问是否真的解决",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市重要负荷保障：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：备用方案没有测试持续供电时间。你准备怎么向对方说明情况？\n依据：负荷清单、试机记录与燃料保障。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，回头问问是否真的解决",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省重要负荷支援机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：备用方案没有测试持续供电时间。你准备怎么向对方说明情况？\n依据：负荷清单、试机记录与燃料保障。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实持续能力和切换条件，明确责任与替代资源，回头问问是否真的解决",
     "先验证最关键负荷的备用条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "负荷清单、试机记录与燃料保障",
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
    "text": "核实持续能力和切换条件，明确责任与替代资源，回头问问是否真的解决",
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
   "index": 2,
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
  "id": "power.F4.4.2",
  "title": "停电信息反馈：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：恢复统计只看总线路，部分末端用户仍未恢复。你准备怎么向对方说明情况？\n依据：调度记录、末端反馈与服务时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "停电信息反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：恢复统计只看总线路，部分末端用户仍未恢复。你准备怎么向对方说明情况？\n依据：调度记录、末端反馈与服务时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，回头问问是否真的解决",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "停电信息反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：恢复统计只看总线路，部分末端用户仍未恢复。你准备怎么向对方说明情况？\n依据：调度记录、末端反馈与服务时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，回头问问是否真的解决",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域供电服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：恢复统计只看总线路，部分末端用户仍未恢复。你准备怎么向对方说明情况？\n依据：调度记录、末端反馈与服务时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，回头问问是否真的解决",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国供电服务标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：恢复统计只看总线路，部分末端用户仍未恢复。你准备怎么向对方说明情况？\n依据：调度记录、末端反馈与服务时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线路恢复与用户恢复，公开真实进度，回头问问是否真的解决",
     "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "调度记录、末端反馈与服务时点",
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
    "text": "区分线路恢复与用户恢复，公开真实进度，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实关键用户和已恢复区域；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "power.F4.5.2",
  "title": "新能源并网衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：容量测算未扣除受限时段，承诺超过已核能力。你准备怎么向对方说明情况？\n依据：接入条件、运行曲线与受限记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "新能源并网衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：容量测算未扣除受限时段，承诺超过已核能力。你准备怎么向对方说明情况？\n依据：接入条件、运行曲线与受限记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法按核实容量衔接接入，明确限制与复核节点，回头问问是否真的解决",
     "先安排已经验证可用的容量；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接入条件、运行曲线与受限记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "新能源并网衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：容量测算未扣除受限时段，承诺超过已核能力。你准备怎么向对方说明情况？\n依据：接入条件、运行曲线与受限记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法按核实容量衔接接入，明确限制与复核节点，回头问问是否真的解决",
     "先安排已经验证可用的容量；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接入条件、运行曲线与受限记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域新能源并网协调：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：容量测算未扣除受限时段，承诺超过已核能力。你准备怎么向对方说明情况？\n依据：接入条件、运行曲线与受限记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法按核实容量衔接接入，明确限制与复核节点，回头问问是否真的解决",
     "先安排已经验证可用的容量；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接入条件、运行曲线与受限记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省新能源消纳衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：容量测算未扣除受限时段，承诺超过已核能力。你准备怎么向对方说明情况？\n依据：接入条件、运行曲线与受限记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法按核实容量衔接接入，明确限制与复核节点，回头问问是否真的解决",
     "先安排已经验证可用的容量；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接入条件、运行曲线与受限记录",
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
    "text": "依法按核实容量衔接接入，明确限制与复核节点，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排已经验证可用的容量；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "transport.F4.3.2",
  "title": "交通运输许可：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：许可变更资料未同步，受理方重复要求同一证明。你准备怎么向对方说明情况？\n依据：许可版本、申请资料与核验请求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "交通运输许可：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：许可变更资料未同步，受理方重复要求同一证明。你准备怎么向对方说明情况？\n依据：许可版本、申请资料与核验请求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，回头问问是否真的解决",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "交通运输许可：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：许可变更资料未同步，受理方重复要求同一证明。你准备怎么向对方说明情况？\n依据：许可版本、申请资料与核验请求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，回头问问是否真的解决",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域运输许可衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：许可变更资料未同步，受理方重复要求同一证明。你准备怎么向对方说明情况？\n依据：许可版本、申请资料与核验请求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，回头问问是否真的解决",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可版本、申请资料与核验请求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国运输许可规则评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：许可变更资料未同步，受理方重复要求同一证明。你准备怎么向对方说明情况？\n依据：许可版本、申请资料与核验请求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法对齐资料与受理责任，减少无依据重复提交，回头问问是否真的解决",
     "先处理版本与条件明确的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可版本、申请资料与核验请求",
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
    "text": "依法对齐资料与受理责任，减少无依据重复提交，回头问问是否真的解决",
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
   "index": 3,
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
  "id": "transport.F4.4.2",
  "title": "港航通行衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：施工安排没有核对通航时段，公告与实际条件冲突。你准备怎么向对方说明情况？\n依据：施工许可、通航记录与公告版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "港航通行衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：施工安排没有核对通航时段，公告与实际条件冲突。你准备怎么向对方说明情况？\n依据：施工许可、通航记录与公告版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，回头问问是否真的解决",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "港航通行衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：施工安排没有核对通航时段，公告与实际条件冲突。你准备怎么向对方说明情况？\n依据：施工许可、通航记录与公告版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，回头问问是否真的解决",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省内港航风险统筹：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：施工安排没有核对通航时段，公告与实际条件冲突。你准备怎么向对方说明情况？\n依据：施工许可、通航记录与公告版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，回头问问是否真的解决",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "施工许可、通航记录与公告版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省水运通行协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：施工安排没有核对通航时段，公告与实际条件冲突。你准备怎么向对方说明情况？\n依据：施工许可、通航记录与公告版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限核定通行和施工接口，不以工期压缩安全条件，回头问问是否真的解决",
     "先协调不影响安全的合法工序；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "施工许可、通航记录与公告版本",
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
    "text": "按专业权限核定通行和施工接口，不以工期压缩安全条件，回头问问是否真的解决",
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
   "index": 4,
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
  "id": "transport.F4.5.0",
  "title": "运输服务反馈：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：投诉统计只有收件数，没有核实履行与答复。这周就要答复，你准备怎么办？\n依据：服务合同、投诉记录与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "运输服务反馈：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：投诉统计只有收件数，没有核实履行与答复。这周就要答复，你准备怎么办？\n依据：服务合同、投诉记录与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "运输服务反馈：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：投诉统计只有收件数，没有核实履行与答复。这周就要答复，你准备怎么办？\n依据：服务合同、投诉记录与履行回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省交通服务评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：投诉统计只有收件数，没有核实履行与答复。这周就要答复，你准备怎么办？\n依据：服务合同、投诉记录与履行回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国运输服务标准：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：投诉统计只有收件数，没有核实履行与答复。这周就要答复，你准备怎么办？\n依据：服务合同、投诉记录与履行回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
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
    "text": "核实服务承诺及实际结果，个案依法由有权单位处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "transport.F4.5.1",
  "title": "运输服务反馈：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：投诉统计只有收件数，没有核实履行与答复。人手只够做一部分，你打算怎么安排？\n依据：服务合同、投诉记录与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "运输服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投诉统计只有收件数，没有核实履行与答复。人手只够做一部分，你打算怎么安排？\n依据：服务合同、投诉记录与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，再安排剩下的工作",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "运输服务反馈：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投诉统计只有收件数，没有核实履行与答复。人手只够做一部分，你打算怎么安排？\n依据：服务合同、投诉记录与履行回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，再安排剩下的工作",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省交通服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投诉统计只有收件数，没有核实履行与答复。人手只够做一部分，你打算怎么安排？\n依据：服务合同、投诉记录与履行回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，再安排剩下的工作",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国运输服务标准：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：投诉统计只有收件数，没有核实履行与答复。人手只够做一部分，你打算怎么安排？\n依据：服务合同、投诉记录与履行回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，再安排剩下的工作",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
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
    "text": "核实服务承诺及实际结果，个案依法由有权单位处理，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "transport.F4.5.2",
  "title": "运输服务反馈：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投诉统计只有收件数，没有核实履行与答复。你准备怎么向对方说明情况？\n依据：服务合同、投诉记录与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "运输服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投诉统计只有收件数，没有核实履行与答复。你准备怎么向对方说明情况？\n依据：服务合同、投诉记录与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，回头问问是否真的解决",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "运输服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投诉统计只有收件数，没有核实履行与答复。你准备怎么向对方说明情况？\n依据：服务合同、投诉记录与履行回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，回头问问是否真的解决",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省交通服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：投诉统计只有收件数，没有核实履行与答复。你准备怎么向对方说明情况？\n依据：服务合同、投诉记录与履行回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，回头问问是否真的解决",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国运输服务标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：投诉统计只有收件数，没有核实履行与答复。你准备怎么向对方说明情况？\n依据：服务合同、投诉记录与履行回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，回头问问是否真的解决",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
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
    "text": "核实服务承诺及实际结果，个案依法由有权单位处理，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "transport.F4.5.3",
  "title": "运输服务反馈：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：投诉统计只有收件数，没有核实履行与答复。工作卡在这里，等你拿主意。\n依据：服务合同、投诉记录与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "运输服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投诉统计只有收件数，没有核实履行与答复。工作卡在这里，等你拿主意。\n依据：服务合同、投诉记录与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，把双方分歧说清楚",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "运输服务反馈：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投诉统计只有收件数，没有核实履行与答复。工作卡在这里，等你拿主意。\n依据：服务合同、投诉记录与履行回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，把双方分歧说清楚",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省交通服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投诉统计只有收件数，没有核实履行与答复。工作卡在这里，等你拿主意。\n依据：服务合同、投诉记录与履行回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，把双方分歧说清楚",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国运输服务标准：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：投诉统计只有收件数，没有核实履行与答复。工作卡在这里，等你拿主意。\n依据：服务合同、投诉记录与履行回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，把双方分歧说清楚",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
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
    "text": "核实服务承诺及实际结果，个案依法由有权单位处理，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "transport.F4.5.4",
  "title": "运输服务反馈：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：投诉统计只有收件数，没有核实履行与答复。这周还得说明情况，你准备怎么办？\n依据：服务合同、投诉记录与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "运输服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投诉统计只有收件数，没有核实履行与答复。这周还得说明情况，你准备怎么办？\n依据：服务合同、投诉记录与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，如实说明还没弄清的地方",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "运输服务反馈：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投诉统计只有收件数，没有核实履行与答复。这周还得说明情况，你准备怎么办？\n依据：服务合同、投诉记录与履行回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，如实说明还没弄清的地方",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省交通服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投诉统计只有收件数，没有核实履行与答复。这周还得说明情况，你准备怎么办？\n依据：服务合同、投诉记录与履行回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，如实说明还没弄清的地方",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国运输服务标准：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：投诉统计只有收件数，没有核实履行与答复。这周还得说明情况，你准备怎么办？\n依据：服务合同、投诉记录与履行回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，如实说明还没弄清的地方",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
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
    "text": "核实服务承诺及实际结果，个案依法由有权单位处理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "transport.F4.5.5",
  "title": "运输服务反馈：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：投诉统计只有收件数，没有核实履行与答复。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、投诉记录与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "运输服务反馈：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：投诉统计只有收件数，没有核实履行与答复。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、投诉记录与履行回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，没做完就继续处理",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "运输服务反馈：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：投诉统计只有收件数，没有核实履行与答复。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、投诉记录与履行回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，没做完就继续处理",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省交通服务评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：投诉统计只有收件数，没有核实履行与答复。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、投诉记录与履行回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，没做完就继续处理",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国运输服务标准：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：投诉统计只有收件数，没有核实履行与答复。有人建议先算完成、以后再补，你会怎么选？\n依据：服务合同、投诉记录与履行回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实服务承诺及实际结果，个案依法由有权单位处理，没做完就继续处理",
     "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "服务合同、投诉记录与履行回执",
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
    "text": "核实服务承诺及实际结果，个案依法由有权单位处理，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复合同与结果证据齐全的事项；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "agri.F4.3.2",
  "title": "农机社会化服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：可服务能力包含尚未检修的机具。你准备怎么向对方说明情况？\n依据：机具状态、合同范围与调度记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "农机社会化服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：可服务能力包含尚未检修的机具。你准备怎么向对方说明情况？\n依据：机具状态、合同范围与调度记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，回头问问是否真的解决",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "农机社会化服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：可服务能力包含尚未检修的机具。你准备怎么向对方说明情况？\n依据：机具状态、合同范围与调度记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，回头问问是否真的解决",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域农业服务保障：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：可服务能力包含尚未检修的机具。你准备怎么向对方说明情况？\n依据：机具状态、合同范围与调度记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，回头问问是否真的解决",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "机具状态、合同范围与调度记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省农机作业协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：可服务能力包含尚未检修的机具。你准备怎么向对方说明情况？\n依据：机具状态、合同范围与调度记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效能力和服务责任，依法衔接替代资源，回头问问是否真的解决",
     "先安排机具与人员均已确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "机具状态、合同范围与调度记录",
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
    "text": "核实有效能力和服务责任，依法衔接替代资源，回头问问是否真的解决",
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
   "index": 3,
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
  "id": "water.F4.0.2",
  "title": "灌区取水安排：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：算水量时忘了枯水期，实际能供的水比答应的少。你准备怎么向对方说明情况？\n依据：取水条件、实测流量与时段需求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "灌区取水安排：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：算水量时忘了枯水期，实际能供的水比答应的少。你准备怎么向对方说明情况？\n依据：取水条件、实测流量与时段需求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，回头问问是否真的解决",
     "先安排水量和需求已经弄清的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "灌区取水安排：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：算水量时忘了枯水期，实际能供的水比答应的少。你准备怎么向对方说明情况？\n依据：取水条件、实测流量与时段需求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，回头问问是否真的解决",
     "先安排水量和需求已经弄清的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市水资源调配：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：算水量时忘了枯水期，实际能供的水比答应的少。你准备怎么向对方说明情况？\n依据：取水条件、实测流量与时段需求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，回头问问是否真的解决",
     "先安排水量和需求已经弄清的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "取水条件、实测流量与时段需求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省水资源配置协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：算水量时忘了枯水期，实际能供的水比答应的少。你准备怎么向对方说明情况？\n依据：取水条件、实测流量与时段需求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，回头问问是否真的解决",
     "先安排水量和需求已经弄清的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "取水条件、实测流量与时段需求",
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
    "text": "重新算清能供多少水，在调度权限内安排，保住生态和必要用水，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排水量和需求已经弄清的时段；剩下的约好谁来做、什么时候做",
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
   "line": "water",
   "index": 0,
   "kind": 2,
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
  ]
 },
 {
  "id": "water.F4.4.2",
  "title": "水土保持复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：恢复照片没拍新增的堆土区，那里的情况还不知道。你准备怎么向对方说明情况？\n依据：批准方案、实施范围与雨后监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "水土保持复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：恢复照片没拍新增的堆土区，那里的情况还不知道。你准备怎么向对方说明情况？\n依据：批准方案、实施范围与雨后监测。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "去查新增堆土的影响和恢复情况，不凭口头保证算验收通过，回头问问是否真的解决",
     "先看有监测记录的已治理区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "批准方案、实施范围与雨后监测",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "水土保持复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：恢复照片没拍新增的堆土区，那里的情况还不知道。你准备怎么向对方说明情况？\n依据：批准方案、实施范围与雨后监测。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "去查新增堆土的影响和恢复情况，不凭口头保证算验收通过，回头问问是否真的解决",
     "先看有监测记录的已治理区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "批准方案、实施范围与雨后监测",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域水土保持监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：恢复照片没拍新增的堆土区，那里的情况还不知道。你准备怎么向对方说明情况？\n依据：批准方案、实施范围与雨后监测。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "去查新增堆土的影响和恢复情况，不凭口头保证算验收通过，回头问问是否真的解决",
     "先看有监测记录的已治理区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "批准方案、实施范围与雨后监测",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国水土保持监测标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：恢复照片没拍新增的堆土区，那里的情况还不知道。你准备怎么向对方说明情况？\n依据：批准方案、实施范围与雨后监测。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "去查新增堆土的影响和恢复情况，不凭口头保证算验收通过，回头问问是否真的解决",
     "先看有监测记录的已治理区域；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "批准方案、实施范围与雨后监测",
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
    "text": "去查新增堆土的影响和恢复情况，不凭口头保证算验收通过，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先看有监测记录的已治理区域；剩下的约好谁来做、什么时候做",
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
   "line": "water",
   "index": 4,
   "kind": 2,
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
  ]
 },
 {
  "id": "tech.F4.0.2",
  "title": "科研项目评估：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：成果申报没有区分已验证和预测指标。你准备怎么向对方说明情况？\n依据：试验记录、指标定义与验收资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "科研项目评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：成果申报没有区分已验证和预测指标。你准备怎么向对方说明情况？\n依据：试验记录、指标定义与验收资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分预测与实测，按科研规则核实成果条件，回头问问是否真的解决",
     "先评价有可复现证据的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "试验记录、指标定义与验收资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "科研项目评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：成果申报没有区分已验证和预测指标。你准备怎么向对方说明情况？\n依据：试验记录、指标定义与验收资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分预测与实测，按科研规则核实成果条件，回头问问是否真的解决",
     "先评价有可复现证据的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "试验记录、指标定义与验收资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级科技计划复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：成果申报没有区分已验证和预测指标。你准备怎么向对方说明情况？\n依据：试验记录、指标定义与验收资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分预测与实测，按科研规则核实成果条件，回头问问是否真的解决",
     "先评价有可复现证据的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "试验记录、指标定义与验收资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家重大科技计划评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：成果申报没有区分已验证和预测指标。你准备怎么向对方说明情况？\n依据：试验记录、指标定义与验收资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分预测与实测，按科研规则核实成果条件，回头问问是否真的解决",
     "先评价有可复现证据的指标；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "试验记录、指标定义与验收资料",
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
    "text": "区分预测与实测，按科研规则核实成果条件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价有可复现证据的指标；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "tech.F4.3.2",
  "title": "通信设施衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：覆盖范围没有扣除维护停用时段。你准备怎么向对方说明情况？\n依据：设施状态、测试结果与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "通信设施衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：覆盖范围没有扣除维护停用时段。你准备怎么向对方说明情况？\n依据：设施状态、测试结果与服务承诺。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效覆盖和备援能力，与运营方衔接恢复条件，回头问问是否真的解决",
     "先保障已验证可靠的通信环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "设施状态、测试结果与服务承诺",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "通信设施衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：覆盖范围没有扣除维护停用时段。你准备怎么向对方说明情况？\n依据：设施状态、测试结果与服务承诺。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效覆盖和备援能力，与运营方衔接恢复条件，回头问问是否真的解决",
     "先保障已验证可靠的通信环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "设施状态、测试结果与服务承诺",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市通信设施协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：覆盖范围没有扣除维护停用时段。你准备怎么向对方说明情况？\n依据：设施状态、测试结果与服务承诺。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效覆盖和备援能力，与运营方衔接恢复条件，回头问问是否真的解决",
     "先保障已验证可靠的通信环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "设施状态、测试结果与服务承诺",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省通信保障机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：覆盖范围没有扣除维护停用时段。你准备怎么向对方说明情况？\n依据：设施状态、测试结果与服务承诺。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效覆盖和备援能力，与运营方衔接恢复条件，回头问问是否真的解决",
     "先保障已验证可靠的通信环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "设施状态、测试结果与服务承诺",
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
    "text": "核实有效覆盖和备援能力，与运营方衔接恢复条件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先保障已验证可靠的通信环节；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "tech.F4.4.2",
  "title": "无线电干扰复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：干扰报告未对齐观测时段，不能确认影响来源。你准备怎么向对方说明情况？\n依据：频率许可、监测时点与测向记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "无线电干扰复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：干扰报告未对齐观测时段，不能确认影响来源。你准备怎么向对方说明情况？\n依据：频率许可、监测时点与测向记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，回头问问是否真的解决",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "无线电干扰复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：干扰报告未对齐观测时段，不能确认影响来源。你准备怎么向对方说明情况？\n依据：频率许可、监测时点与测向记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，回头问问是否真的解决",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域无线电管理协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：干扰报告未对齐观测时段，不能确认影响来源。你准备怎么向对方说明情况？\n依据：频率许可、监测时点与测向记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，回头问问是否真的解决",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "频率许可、监测时点与测向记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省频率协调机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：干扰报告未对齐观测时段，不能确认影响来源。你准备怎么向对方说明情况？\n依据：频率许可、监测时点与测向记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限联合复核，不凭单次信号预定责任，回头问问是否真的解决",
     "先核验时点与频段可比的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "频率许可、监测时点与测向记录",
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
    "text": "按专业权限联合复核，不凭单次信号预定责任，回头问问是否真的解决",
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
   "index": 4,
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
  "id": "data.F4.1.2",
  "title": "调查样本更新：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：抽样框没有覆盖新进入的调查对象。你准备怎么向对方说明情况？\n依据：样本版本、总体变化与抽样规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "调查样本更新：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：抽样框没有覆盖新进入的调查对象。你准备怎么向对方说明情况？\n依据：样本版本、总体变化与抽样规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，回头问问是否真的解决",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "调查样本更新：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：抽样框没有覆盖新进入的调查对象。你准备怎么向对方说明情况？\n依据：样本版本、总体变化与抽样规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，回头问问是否真的解决",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省调查样本评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：抽样框没有覆盖新进入的调查对象。你准备怎么向对方说明情况？\n依据：样本版本、总体变化与抽样规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，回头问问是否真的解决",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国统计调查制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：抽样框没有覆盖新进入的调查对象。你准备怎么向对方说明情况？\n依据：样本版本、总体变化与抽样规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法补足覆盖并重算权重，说明现有结果的限制，回头问问是否真的解决",
     "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "样本版本、总体变化与抽样规则",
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
    "text": "依法补足覆盖并重算权重，说明现有结果的限制，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验差异最大的样本层；剩下的约好谁来做、什么时候做",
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
   "line": "data",
   "index": 1,
   "kind": 2,
   "internal": false
  },
  "slots": {},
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
  "id": "data.F4.2.2",
  "title": "数据共享权限：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：共享请求包含超出业务必要范围的敏感字段。你准备怎么向对方说明情况？\n依据：共享依据、字段目录与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "数据共享权限：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：共享请求包含超出业务必要范围的敏感字段。你准备怎么向对方说明情况？\n依据：共享依据、字段目录与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，回头问问是否真的解决",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "数据共享权限：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：共享请求包含超出业务必要范围的敏感字段。你准备怎么向对方说明情况？\n依据：共享依据、字段目录与调用日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，回头问问是否真的解决",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域数据共享协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：共享请求包含超出业务必要范围的敏感字段。你准备怎么向对方说明情况？\n依据：共享依据、字段目录与调用日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，回头问问是否真的解决",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "共享依据、字段目录与调用日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国公共数据共享规则：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：共享请求包含超出业务必要范围的敏感字段。你准备怎么向对方说明情况？\n依据：共享依据、字段目录与调用日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按最小必要范围核定共享，保留授权和审计记录，回头问问是否真的解决",
     "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "共享依据、字段目录与调用日志",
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
    "text": "按最小必要范围核定共享，保留授权和审计记录，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先共享依据明确且不含多余敏感字段的结果；剩下的约好谁来做、什么时候做",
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
   "line": "data",
   "index": 2,
   "kind": 2,
   "internal": false
  },
  "slots": {},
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
  "id": "data.F4.3.2",
  "title": "数据目录维护：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：目录标为实时，接口实际返回历史批次。你准备怎么向对方说明情况？\n依据：更新时点、批次编码与接口日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "数据目录维护：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：目录标为实时，接口实际返回历史批次。你准备怎么向对方说明情况？\n依据：更新时点、批次编码与接口日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，回头问问是否真的解决",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "数据目录维护：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：目录标为实时，接口实际返回历史批次。你准备怎么向对方说明情况？\n依据：更新时点、批次编码与接口日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，回头问问是否真的解决",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省数据资源目录治理：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：目录标为实时，接口实际返回历史批次。你准备怎么向对方说明情况？\n依据：更新时点、批次编码与接口日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，回头问问是否真的解决",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "更新时点、批次编码与接口日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家公共数据目录标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：目录标为实时，接口实际返回历史批次。你准备怎么向对方说明情况？\n依据：更新时点、批次编码与接口日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "对齐目录时效和真实数据，告知调用方结果适用范围，回头问问是否真的解决",
     "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "更新时点、批次编码与接口日志",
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
    "text": "对齐目录时效和真实数据，告知调用方结果适用范围，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正影响决策最大的目录项；剩下的约好谁来做、什么时候做",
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
   "line": "data",
   "index": 3,
   "kind": 2,
   "internal": false
  },
  "slots": {},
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
  "id": "data.F4.5.2",
  "title": "开放数据保护：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：小样本分组可反推单个对象，开放评估未覆盖此风险。你准备怎么向对方说明情况？\n依据：分组规则、识别风险与公开范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "开放数据保护：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：小样本分组可反推单个对象，开放评估未覆盖此风险。你准备怎么向对方说明情况？\n依据：分组规则、识别风险与公开范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，回头问问是否真的解决",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "开放数据保护：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：小样本分组可反推单个对象，开放评估未覆盖此风险。你准备怎么向对方说明情况？\n依据：分组规则、识别风险与公开范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，回头问问是否真的解决",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域公共数据开放审查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：小样本分组可反推单个对象，开放评估未覆盖此风险。你准备怎么向对方说明情况？\n依据：分组规则、识别风险与公开范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，回头问问是否真的解决",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "分组规则、识别风险与公开范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国公共数据开放标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：小样本分组可反推单个对象，开放评估未覆盖此风险。你准备怎么向对方说明情况？\n依据：分组规则、识别风险与公开范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "合并稀疏分组并核验反推风险，按权限审查后开放，回头问问是否真的解决",
     "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "分组规则、识别风险与公开范围",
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
    "text": "合并稀疏分组并核验反推风险，按权限审查后开放，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先开放不能识别单个对象的汇总；剩下的约好谁来做、什么时候做",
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
   "line": "data",
   "index": 5,
   "kind": 2,
   "internal": false
  },
  "slots": {},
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
  "id": "govOffice.F4.2.0",
  "title": "信访转办衔接：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：转办回函只有政策引用，没有说明实际办理结果。这周就要答复，你准备怎么办？\n依据：诉求内容、转办责任与答复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "信访转办衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：转办回函只有政策引用，没有说明实际办理结果。这周就要答复，你准备怎么办？\n依据：诉求内容、转办责任与答复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "信访转办衔接：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：转办回函只有政策引用，没有说明实际办理结果。这周就要答复，你准备怎么办？\n依据：诉求内容、转办责任与答复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省信访办理质量评估：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：转办回函只有政策引用，没有说明实际办理结果。这周就要答复，你准备怎么办？\n依据：诉求内容、转办责任与答复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国信访办理共性问题分析：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：转办回函只有政策引用，没有说明实际办理结果。这周就要答复，你准备怎么办？\n依据：诉求内容、转办责任与答复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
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
    "text": "核清主办协办与实际结果，个案转有权机关依法办理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 0,
   "internal": false
  },
  "slots": {},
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
  "id": "govOffice.F4.2.1",
  "title": "信访转办衔接：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：转办回函只有政策引用，没有说明实际办理结果。人手只够做一部分，你打算怎么安排？\n依据：诉求内容、转办责任与答复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "信访转办衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转办回函只有政策引用，没有说明实际办理结果。人手只够做一部分，你打算怎么安排？\n依据：诉求内容、转办责任与答复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，再安排剩下的工作",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "信访转办衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转办回函只有政策引用，没有说明实际办理结果。人手只够做一部分，你打算怎么安排？\n依据：诉求内容、转办责任与答复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，再安排剩下的工作",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "全省信访办理质量评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转办回函只有政策引用，没有说明实际办理结果。人手只够做一部分，你打算怎么安排？\n依据：诉求内容、转办责任与答复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，再安排剩下的工作",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国信访办理共性问题分析：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：转办回函只有政策引用，没有说明实际办理结果。人手只够做一部分，你打算怎么安排？\n依据：诉求内容、转办责任与答复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，再安排剩下的工作",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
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
    "text": "核清主办协办与实际结果，个案转有权机关依法办理，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 1,
   "internal": false
  },
  "slots": {},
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
  "id": "govOffice.F4.2.2",
  "title": "信访转办衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：转办回函只有政策引用，没有说明实际办理结果。你准备怎么向对方说明情况？\n依据：诉求内容、转办责任与答复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "信访转办衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：转办回函只有政策引用，没有说明实际办理结果。你准备怎么向对方说明情况？\n依据：诉求内容、转办责任与答复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，回头问问是否真的解决",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "信访转办衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：转办回函只有政策引用，没有说明实际办理结果。你准备怎么向对方说明情况？\n依据：诉求内容、转办责任与答复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，回头问问是否真的解决",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省信访办理质量评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：转办回函只有政策引用，没有说明实际办理结果。你准备怎么向对方说明情况？\n依据：诉求内容、转办责任与答复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，回头问问是否真的解决",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国信访办理共性问题分析：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：转办回函只有政策引用，没有说明实际办理结果。你准备怎么向对方说明情况？\n依据：诉求内容、转办责任与答复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，回头问问是否真的解决",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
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
    "text": "核清主办协办与实际结果，个案转有权机关依法办理，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 2,
   "internal": false
  },
  "slots": {},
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
  "id": "govOffice.F4.2.3",
  "title": "信访转办衔接：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：转办回函只有政策引用，没有说明实际办理结果。工作卡在这里，等你拿主意。\n依据：诉求内容、转办责任与答复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "信访转办衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转办回函只有政策引用，没有说明实际办理结果。工作卡在这里，等你拿主意。\n依据：诉求内容、转办责任与答复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，把双方分歧说清楚",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "信访转办衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转办回函只有政策引用，没有说明实际办理结果。工作卡在这里，等你拿主意。\n依据：诉求内容、转办责任与答复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，把双方分歧说清楚",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "全省信访办理质量评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转办回函只有政策引用，没有说明实际办理结果。工作卡在这里，等你拿主意。\n依据：诉求内容、转办责任与答复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，把双方分歧说清楚",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国信访办理共性问题分析：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：转办回函只有政策引用，没有说明实际办理结果。工作卡在这里，等你拿主意。\n依据：诉求内容、转办责任与答复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，把双方分歧说清楚",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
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
    "text": "核清主办协办与实际结果，个案转有权机关依法办理，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 3,
   "internal": false
  },
  "slots": {},
  "portfolio": true,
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
   "P@gov",
   "D@gov.head",
   "E@gov.head"
  ]
 },
 {
  "id": "govOffice.F4.2.4",
  "title": "信访转办衔接：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：转办回函只有政策引用，没有说明实际办理结果。这周还得说明情况，你准备怎么办？\n依据：诉求内容、转办责任与答复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "信访转办衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转办回函只有政策引用，没有说明实际办理结果。这周还得说明情况，你准备怎么办？\n依据：诉求内容、转办责任与答复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，如实说明还没弄清的地方",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "信访转办衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转办回函只有政策引用，没有说明实际办理结果。这周还得说明情况，你准备怎么办？\n依据：诉求内容、转办责任与答复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，如实说明还没弄清的地方",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "全省信访办理质量评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转办回函只有政策引用，没有说明实际办理结果。这周还得说明情况，你准备怎么办？\n依据：诉求内容、转办责任与答复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，如实说明还没弄清的地方",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国信访办理共性问题分析：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：转办回函只有政策引用，没有说明实际办理结果。这周还得说明情况，你准备怎么办？\n依据：诉求内容、转办责任与答复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，如实说明还没弄清的地方",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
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
    "text": "核清主办协办与实际结果，个案转有权机关依法办理，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 4,
   "internal": false
  },
  "slots": {},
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
  "id": "govOffice.F4.2.5",
  "title": "信访转办衔接：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：转办回函只有政策引用，没有说明实际办理结果。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求内容、转办责任与答复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "信访转办衔接：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：转办回函只有政策引用，没有说明实际办理结果。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求内容、转办责任与答复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，没做完就继续处理",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "信访转办衔接：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：转办回函只有政策引用，没有说明实际办理结果。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求内容、转办责任与答复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，没做完就继续处理",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "全省信访办理质量评估：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：转办回函只有政策引用，没有说明实际办理结果。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求内容、转办责任与答复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，没做完就继续处理",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国信访办理共性问题分析：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：转办回函只有政策引用，没有说明实际办理结果。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求内容、转办责任与答复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清主办协办与实际结果，个案转有权机关依法办理，没做完就继续处理",
     "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求内容、转办责任与答复记录",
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
    "text": "核清主办协办与实际结果，个案转有权机关依法办理，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访责任明确且材料完整的事项；剩下的约好谁来做、什么时候做",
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
   "index": 2,
   "kind": 5,
   "internal": false
  },
  "slots": {},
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
  "id": "govOffice.F4.4.2",
  "title": "公务保障合同：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：履约记录缺关键服务时段，付款依据只有签收页。你准备怎么向对方说明情况？\n依据：服务合同、履约日志与验收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "公务保障合同：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：履约记录缺关键服务时段，付款依据只有签收页。你准备怎么向对方说明情况？\n依据：服务合同、履约日志与验收记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，回头问问是否真的解决",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "公务保障合同：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：履约记录缺关键服务时段，付款依据只有签收页。你准备怎么向对方说明情况？\n依据：服务合同、履约日志与验收记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，回头问问是否真的解决",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关服务保障监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：履约记录缺关键服务时段，付款依据只有签收页。你准备怎么向对方说明情况？\n依据：服务合同、履约日志与验收记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，回头问问是否真的解决",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、履约日志与验收记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关服务保障规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：履约记录缺关键服务时段，付款依据只有签收页。你准备怎么向对方说明情况？\n依据：服务合同、履约日志与验收记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按合同核实服务与支付条件，缺证部分不确认完成，回头问问是否真的解决",
     "先验核可独立确认的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、履约日志与验收记录",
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
    "text": "按合同核实服务与支付条件，缺证部分不确认完成，回头问问是否真的解决",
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
   "index": 4,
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
  "id": "govOffice.F4.5.2",
  "title": "值班信息衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发送日志有记录，但接收与转办节点未签收。你准备怎么向对方说明情况？\n依据：发送时点、接收回执与转办职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "值班信息衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发送日志有记录，但接收与转办节点未签收。你准备怎么向对方说明情况？\n依据：发送时点、接收回执与转办职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，回头问问是否真的解决",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "值班信息衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发送日志有记录，但接收与转办节点未签收。你准备怎么向对方说明情况？\n依据：发送时点、接收回执与转办职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，回头问问是否真的解决",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市重大信息报送衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：发送日志有记录，但接收与转办节点未签收。你准备怎么向对方说明情况？\n依据：发送时点、接收回执与转办职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，回头问问是否真的解决",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发送时点、接收回执与转办职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家重大信息报送机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：发送日志有记录，但接收与转办节点未签收。你准备怎么向对方说明情况？\n依据：发送时点、接收回执与转办职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核验真实送达与处置链条，恢复必要备援联系，回头问问是否真的解决",
     "先补足关键接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发送时点、接收回执与转办职责",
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
    "text": "核验真实送达与处置链条，恢复必要备援联系，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足关键接收节点；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "org.F4.0.2",
  "title": "干部考察核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：测评结论遗漏了尚待核实的重要任职记录。你准备怎么向对方说明情况？\n依据：任职档案、谈话记录与核实材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "干部考察核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：测评结论遗漏了尚待核实的重要任职记录。你准备怎么向对方说明情况？\n依据：任职档案、谈话记录与核实材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分事实、反映和待核问题，按组织程序提交完整意见，回头问问是否真的解决",
     "先核清来源和证据完整的任职事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职档案、谈话记录与核实材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "干部考察核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：测评结论遗漏了尚待核实的重要任职记录。你准备怎么向对方说明情况？\n依据：任职档案、谈话记录与核实材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分事实、反映和待核问题，按组织程序提交完整意见，回头问问是否真的解决",
     "先核清来源和证据完整的任职事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职档案、谈话记录与核实材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域干部考察质量监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：测评结论遗漏了尚待核实的重要任职记录。你准备怎么向对方说明情况？\n依据：任职档案、谈话记录与核实材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分事实、反映和待核问题，按组织程序提交完整意见，回头问问是否真的解决",
     "先核清来源和证据完整的任职事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职档案、谈话记录与核实材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央干部考察程序评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：测评结论遗漏了尚待核实的重要任职记录。你准备怎么向对方说明情况？\n依据：任职档案、谈话记录与核实材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分事实、反映和待核问题，按组织程序提交完整意见，回头问问是否真的解决",
     "先核清来源和证据完整的任职事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职档案、谈话记录与核实材料",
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
    "text": "区分事实、反映和待核问题，按组织程序提交完整意见，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清来源和证据完整的任职事实；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "org.F4.1.2",
  "title": "机构编制核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：实有人数与获批编制口径不同，报告未说明差异。你准备怎么向对方说明情况？\n依据：编制批复、实名信息与岗位清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "机构编制核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：实有人数与获批编制口径不同，报告未说明差异。你准备怎么向对方说明情况？\n依据：编制批复、实名信息与岗位清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，回头问问是否真的解决",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "机构编制核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：实有人数与获批编制口径不同，报告未说明差异。你准备怎么向对方说明情况？\n依据：编制批复、实名信息与岗位清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，回头问问是否真的解决",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域机构编制监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：实有人数与获批编制口径不同，报告未说明差异。你准备怎么向对方说明情况？\n依据：编制批复、实名信息与岗位清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，回头问问是否真的解决",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机构编制规则评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：实有人数与获批编制口径不同，报告未说明差异。你准备怎么向对方说明情况？\n依据：编制批复、实名信息与岗位清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按批准口径核实差异，依法提出纠正与核定意见，回头问问是否真的解决",
     "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "编制批复、实名信息与岗位清单",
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
    "text": "按批准口径核实差异，依法提出纠正与核定意见，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验依据完整的岗位；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "org.F4.2.2",
  "title": "基层组织服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：活动次数替代实际组织服务效果。你准备怎么向对方说明情况？\n依据：组织记录、服务反馈与工作职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "基层组织服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：活动次数替代实际组织服务效果。你准备怎么向对方说明情况？\n依据：组织记录、服务反馈与工作职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分活动和效果，提出可验证的改进安排，回头问问是否真的解决",
     "先评价服务证据完整的组织；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "组织记录、服务反馈与工作职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "基层组织服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：活动次数替代实际组织服务效果。你准备怎么向对方说明情况？\n依据：组织记录、服务反馈与工作职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分活动和效果，提出可验证的改进安排，回头问问是否真的解决",
     "先评价服务证据完整的组织；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "组织记录、服务反馈与工作职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省组织建设质量评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：活动次数替代实际组织服务效果。你准备怎么向对方说明情况？\n依据：组织记录、服务反馈与工作职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分活动和效果，提出可验证的改进安排，回头问问是否真的解决",
     "先评价服务证据完整的组织；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "组织记录、服务反馈与工作职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国组织建设制度完善：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：活动次数替代实际组织服务效果。你准备怎么向对方说明情况？\n依据：组织记录、服务反馈与工作职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分活动和效果，提出可验证的改进安排，回头问问是否真的解决",
     "先评价服务证据完整的组织；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "组织记录、服务反馈与工作职责",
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
    "text": "区分活动和效果，提出可验证的改进安排，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价服务证据完整的组织；剩下的约好谁来做、什么时候做",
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
   "index": 2,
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
  "id": "prop.F4.0.2",
  "title": "新闻发布事实复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发布稿将业务部门的初步判断写成确定事实。你准备怎么向对方说明情况？\n依据：业务核实稿、发布版本与证据状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "新闻发布事实复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发布稿将业务部门的初步判断写成确定事实。你准备怎么向对方说明情况？\n依据：业务核实稿、发布版本与证据状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，回头问问是否真的解决",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "新闻发布事实复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发布稿将业务部门的初步判断写成确定事实。你准备怎么向对方说明情况？\n依据：业务核实稿、发布版本与证据状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，回头问问是否真的解决",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域新闻发布衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：发布稿将业务部门的初步判断写成确定事实。你准备怎么向对方说明情况？\n依据：业务核实稿、发布版本与证据状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，回头问问是否真的解决",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国重大信息发布机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：发布稿将业务部门的初步判断写成确定事实。你准备怎么向对方说明情况？\n依据：业务核实稿、发布版本与证据状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "由主责机关核定事实，宣传负责准确表达和发布衔接，回头问问是否真的解决",
     "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "业务核实稿、发布版本与证据状态",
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
    "text": "由主责机关核定事实，宣传负责准确表达和发布衔接，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布主责机关已确认的事实；剩下的约好谁来做、什么时候做",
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
   "line": "prop",
   "index": 0,
   "kind": 2,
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
  "id": "prop.F4.1.2",
  "title": "理论学习服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：学习覆盖统计把重复参与算成新增覆盖。你准备怎么向对方说明情况？\n依据：参与记录、课程内容与学习反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "理论学习服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：学习覆盖统计把重复参与算成新增覆盖。你准备怎么向对方说明情况？\n依据：参与记录、课程内容与学习反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，回头问问是否真的解决",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "理论学习服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：学习覆盖统计把重复参与算成新增覆盖。你准备怎么向对方说明情况？\n依据：参与记录、课程内容与学习反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，回头问问是否真的解决",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省理论学习质量评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：学习覆盖统计把重复参与算成新增覆盖。你准备怎么向对方说明情况？\n依据：参与记录、课程内容与学习反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，回头问问是否真的解决",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国理论宣传服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：学习覆盖统计把重复参与算成新增覆盖。你准备怎么向对方说明情况？\n依据：参与记录、课程内容与学习反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开人数与人次，核实服务效果后改进安排，回头问问是否真的解决",
     "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "参与记录、课程内容与学习反馈",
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
    "text": "分开人数与人次，核实服务效果后改进安排，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先评价反馈和记录完整的活动；剩下的约好谁来做、什么时候做",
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
   "line": "prop",
   "index": 1,
   "kind": 2,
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
  "id": "prop.F4.2.2",
  "title": "文艺扶持评估：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：成果申报只有预告，没有证明作品完成和服务效果。你准备怎么向对方说明情况？\n依据：扶持条件、作品资料与展演记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "文艺扶持评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：成果申报只有预告，没有证明作品完成和服务效果。你准备怎么向对方说明情况？\n依据：扶持条件、作品资料与展演记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，回头问问是否真的解决",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "文艺扶持评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：成果申报只有预告，没有证明作品完成和服务效果。你准备怎么向对方说明情况？\n依据：扶持条件、作品资料与展演记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，回头问问是否真的解决",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级文艺扶持计划：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：成果申报只有预告，没有证明作品完成和服务效果。你准备怎么向对方说明情况？\n依据：扶持条件、作品资料与展演记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，回头问问是否真的解决",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家文艺扶持项目标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：成果申报只有预告，没有证明作品完成和服务效果。你准备怎么向对方说明情况？\n依据：扶持条件、作品资料与展演记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开计划和已完成成果，按规则核实扶持条件，回头问问是否真的解决",
     "先评价已经形成作品的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "扶持条件、作品资料与展演记录",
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
    "text": "分开计划和已完成成果，按规则核实扶持条件，回头问问是否真的解决",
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
   "line": "prop",
   "index": 2,
   "kind": 2,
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
  "id": "prop.F4.3.2",
  "title": "出版质量复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：修订稿与实际发行版本不一致，问题页未核实。你准备怎么向对方说明情况？\n依据：审读记录、版本编号与发行样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "出版质量复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：修订稿与实际发行版本不一致，问题页未核实。你准备怎么向对方说明情况？\n依据：审读记录、版本编号与发行样本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按专业权限核实实际版本和质量，依法提出整改意见，回头问问是否真的解决",
     "先复核版本明确的发行批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审读记录、版本编号与发行样本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "出版质量复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：修订稿与实际发行版本不一致，问题页未核实。你准备怎么向对方说明情况？\n依据：审读记录、版本编号与发行样本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按专业权限核实实际版本和质量，依法提出整改意见，回头问问是否真的解决",
     "先复核版本明确的发行批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审读记录、版本编号与发行样本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省出版质量监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：修订稿与实际发行版本不一致，问题页未核实。你准备怎么向对方说明情况？\n依据：审读记录、版本编号与发行样本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按专业权限核实实际版本和质量，依法提出整改意见，回头问问是否真的解决",
     "先复核版本明确的发行批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审读记录、版本编号与发行样本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国出版质量标准评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：修订稿与实际发行版本不一致，问题页未核实。你准备怎么向对方说明情况？\n依据：审读记录、版本编号与发行样本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按专业权限核实实际版本和质量，依法提出整改意见，回头问问是否真的解决",
     "先复核版本明确的发行批次；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审读记录、版本编号与发行样本",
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
    "text": "按专业权限核实实际版本和质量，依法提出整改意见，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核版本明确的发行批次；剩下的约好谁来做、什么时候做",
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
   "line": "prop",
   "index": 3,
   "kind": 2,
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
  "id": "prop.F4.4.2",
  "title": "广播电视播出衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：备播方案没有验证实际切换条件。你准备怎么向对方说明情况？\n依据：播出日志、备播测试与责任分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "广播电视播出衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：备播方案没有验证实际切换条件。你准备怎么向对方说明情况？\n依据：播出日志、备播测试与责任分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实切换和责任，按规程提出保障与复测安排，回头问问是否真的解决",
     "先验证关键时段的备播条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "播出日志、备播测试与责任分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "广播电视播出衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：备播方案没有验证实际切换条件。你准备怎么向对方说明情况？\n依据：播出日志、备播测试与责任分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实切换和责任，按规程提出保障与复测安排，回头问问是否真的解决",
     "先验证关键时段的备播条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "播出日志、备播测试与责任分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域播出安全协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：备播方案没有验证实际切换条件。你准备怎么向对方说明情况？\n依据：播出日志、备播测试与责任分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实切换和责任，按规程提出保障与复测安排，回头问问是否真的解决",
     "先验证关键时段的备播条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "播出日志、备播测试与责任分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国广播电视播出规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：备播方案没有验证实际切换条件。你准备怎么向对方说明情况？\n依据：播出日志、备播测试与责任分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实切换和责任，按规程提出保障与复测安排，回头问问是否真的解决",
     "先验证关键时段的备播条件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "播出日志、备播测试与责任分工",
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
    "text": "核实切换和责任，按规程提出保障与复测安排，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先验证关键时段的备播条件；剩下的约好谁来做、什么时候做",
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
   "line": "prop",
   "index": 4,
   "kind": 2,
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
  "id": "prop.F4.5.2",
  "title": "文明创建评估：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：材料把设置标志算成服务改善，群众体验没有核实。你准备怎么向对方说明情况？\n依据：服务标准、使用记录与公众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "文明创建评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：材料把设置标志算成服务改善，群众体验没有核实。你准备怎么向对方说明情况？\n依据：服务标准、使用记录与公众反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，回头问问是否真的解决",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "文明创建评估：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：材料把设置标志算成服务改善，群众体验没有核实。你准备怎么向对方说明情况？\n依据：服务标准、使用记录与公众反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，回头问问是否真的解决",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省公共文明服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：材料把设置标志算成服务改善，群众体验没有核实。你准备怎么向对方说明情况？\n依据：服务标准、使用记录与公众反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，回头问问是否真的解决",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国文明服务评价标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：材料把设置标志算成服务改善，群众体验没有核实。你准备怎么向对方说明情况？\n依据：服务标准、使用记录与公众反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "评价真实服务效果，不以展示材料替代使用条件，回头问问是否真的解决",
     "先复核公众反映集中的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务标准、使用记录与公众反馈",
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
    "text": "评价真实服务效果，不以展示材料替代使用条件，回头问问是否真的解决",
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
   "line": "prop",
   "index": 5,
   "kind": 2,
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
  "id": "polaff.F4.1.2",
  "title": "综治中心服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：登记数被当成矛盾化解数，转介后的结果未验证。你准备怎么向对方说明情况？\n依据：受理分类、转介回执与解决证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "综治中心服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：登记数被当成矛盾化解数，转介后的结果未验证。你准备怎么向对方说明情况？\n依据：受理分类、转介回执与解决证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，回头问问是否真的解决",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "综治中心服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：登记数被当成矛盾化解数，转介后的结果未验证。你准备怎么向对方说明情况？\n依据：受理分类、转介回执与解决证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，回头问问是否真的解决",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域综治中心运行评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：登记数被当成矛盾化解数，转介后的结果未验证。你准备怎么向对方说明情况？\n依据：受理分类、转介回执与解决证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，回头问问是否真的解决",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理分类、转介回执与解决证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国综治中心建设标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：登记数被当成矛盾化解数，转介后的结果未验证。你准备怎么向对方说明情况？\n依据：受理分类、转介回执与解决证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实转介和实际化解，明确服务与专业处理各自责任，回头问问是否真的解决",
     "先回访责任明确的转介类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理分类、转介回执与解决证明",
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
    "text": "核实转介和实际化解，明确服务与专业处理各自责任，回头问问是否真的解决",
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
   "line": "polaff",
   "index": 1,
   "kind": 2,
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
  "id": "polaff.F4.3.0",
  "title": "风险研判衔接：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：初步反映被当成已证实风险，来源可信度未说明。这周就要答复，你准备怎么办？\n依据：信息来源、核实状态与会商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "风险研判衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：初步反映被当成已证实风险，来源可信度未说明。这周就要答复，你准备怎么办？\n依据：信息来源、核实状态与会商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "风险研判衔接：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：初步反映被当成已证实风险，来源可信度未说明。这周就要答复，你准备怎么办？\n依据：信息来源、核实状态与会商记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市社会风险协同：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：初步反映被当成已证实风险，来源可信度未说明。这周就要答复，你准备怎么办？\n依据：信息来源、核实状态与会商记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省重大风险研判机制：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：初步反映被当成已证实风险，来源可信度未说明。这周就要答复，你准备怎么办？\n依据：信息来源、核实状态与会商记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "信息来源、核实状态与会商记录",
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
    "text": "区分线索和事实，推动有权机关依法核实与反馈",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "polaff.F4.3.1",
  "title": "风险研判衔接：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：初步反映被当成已证实风险，来源可信度未说明。人手只够做一部分，你打算怎么安排？\n依据：信息来源、核实状态与会商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "风险研判衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：初步反映被当成已证实风险，来源可信度未说明。人手只够做一部分，你打算怎么安排？\n依据：信息来源、核实状态与会商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，再安排剩下的工作",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "风险研判衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：初步反映被当成已证实风险，来源可信度未说明。人手只够做一部分，你打算怎么安排？\n依据：信息来源、核实状态与会商记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，再安排剩下的工作",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市社会风险协同：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：初步反映被当成已证实风险，来源可信度未说明。人手只够做一部分，你打算怎么安排？\n依据：信息来源、核实状态与会商记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，再安排剩下的工作",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省重大风险研判机制：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：初步反映被当成已证实风险，来源可信度未说明。人手只够做一部分，你打算怎么安排？\n依据：信息来源、核实状态与会商记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，再安排剩下的工作",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "信息来源、核实状态与会商记录",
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
    "text": "区分线索和事实，推动有权机关依法核实与反馈，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "polaff.F4.3.2",
  "title": "风险研判衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：初步反映被当成已证实风险，来源可信度未说明。你准备怎么向对方说明情况？\n依据：信息来源、核实状态与会商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "风险研判衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：初步反映被当成已证实风险，来源可信度未说明。你准备怎么向对方说明情况？\n依据：信息来源、核实状态与会商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，回头问问是否真的解决",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "风险研判衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：初步反映被当成已证实风险，来源可信度未说明。你准备怎么向对方说明情况？\n依据：信息来源、核实状态与会商记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，回头问问是否真的解决",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市社会风险协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：初步反映被当成已证实风险，来源可信度未说明。你准备怎么向对方说明情况？\n依据：信息来源、核实状态与会商记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，回头问问是否真的解决",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省重大风险研判机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：初步反映被当成已证实风险，来源可信度未说明。你准备怎么向对方说明情况？\n依据：信息来源、核实状态与会商记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，回头问问是否真的解决",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "信息来源、核实状态与会商记录",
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
    "text": "区分线索和事实，推动有权机关依法核实与反馈，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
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
   "line": "polaff",
   "index": 3,
   "kind": 2,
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
  "id": "polaff.F4.3.3",
  "title": "风险研判衔接：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：初步反映被当成已证实风险，来源可信度未说明。工作卡在这里，等你拿主意。\n依据：信息来源、核实状态与会商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "风险研判衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：初步反映被当成已证实风险，来源可信度未说明。工作卡在这里，等你拿主意。\n依据：信息来源、核实状态与会商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，把双方分歧说清楚",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "风险研判衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：初步反映被当成已证实风险，来源可信度未说明。工作卡在这里，等你拿主意。\n依据：信息来源、核实状态与会商记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，把双方分歧说清楚",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "跨市社会风险协同：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：初步反映被当成已证实风险，来源可信度未说明。工作卡在这里，等你拿主意。\n依据：信息来源、核实状态与会商记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，把双方分歧说清楚",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省重大风险研判机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：初步反映被当成已证实风险，来源可信度未说明。工作卡在这里，等你拿主意。\n依据：信息来源、核实状态与会商记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，把双方分歧说清楚",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "信息来源、核实状态与会商记录",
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
    "text": "区分线索和事实，推动有权机关依法核实与反馈，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "polaff.F4.3.4",
  "title": "风险研判衔接：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：初步反映被当成已证实风险，来源可信度未说明。这周还得说明情况，你准备怎么办？\n依据：信息来源、核实状态与会商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "风险研判衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：初步反映被当成已证实风险，来源可信度未说明。这周还得说明情况，你准备怎么办？\n依据：信息来源、核实状态与会商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，如实说明还没弄清的地方",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "风险研判衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：初步反映被当成已证实风险，来源可信度未说明。这周还得说明情况，你准备怎么办？\n依据：信息来源、核实状态与会商记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，如实说明还没弄清的地方",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "跨市社会风险协同：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：初步反映被当成已证实风险，来源可信度未说明。这周还得说明情况，你准备怎么办？\n依据：信息来源、核实状态与会商记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，如实说明还没弄清的地方",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省重大风险研判机制：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：初步反映被当成已证实风险，来源可信度未说明。这周还得说明情况，你准备怎么办？\n依据：信息来源、核实状态与会商记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，如实说明还没弄清的地方",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "信息来源、核实状态与会商记录",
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
    "text": "区分线索和事实，推动有权机关依法核实与反馈，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "polaff.F4.3.5",
  "title": "风险研判衔接：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：初步反映被当成已证实风险，来源可信度未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：信息来源、核实状态与会商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "风险研判衔接：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：初步反映被当成已证实风险，来源可信度未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：信息来源、核实状态与会商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，没做完就继续处理",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "风险研判衔接：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：初步反映被当成已证实风险，来源可信度未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：信息来源、核实状态与会商记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，没做完就继续处理",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "跨市社会风险协同：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：初步反映被当成已证实风险，来源可信度未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：信息来源、核实状态与会商记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，没做完就继续处理",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "信息来源、核实状态与会商记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省重大风险研判机制：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：初步反映被当成已证实风险，来源可信度未说明。有人建议先算完成、以后再补，你会怎么选？\n依据：信息来源、核实状态与会商记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，推动有权机关依法核实与反馈，没做完就继续处理",
     "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "信息来源、核实状态与会商记录",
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
    "text": "区分线索和事实，推动有权机关依法核实与反馈，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研判来源与证据明确的信息；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "polaff.F4.4.2",
  "title": "执法监督协调：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监督意见超出已核事实，要求办案机关接受指定结论。你准备怎么向对方说明情况？\n依据：监督依据、证据状态与程序记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "执法监督协调：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监督意见超出已核事实，要求办案机关接受指定结论。你准备怎么向对方说明情况？\n依据：监督依据、证据状态与程序记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核清程序问题，不代替侦查、起诉、审判或监察调查，回头问问是否真的解决",
     "先反馈已经核实的程序缺陷；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监督依据、证据状态与程序记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "执法监督协调：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监督意见超出已核事实，要求办案机关接受指定结论。你准备怎么向对方说明情况？\n依据：监督依据、证据状态与程序记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核清程序问题，不代替侦查、起诉、审判或监察调查，回头问问是否真的解决",
     "先反馈已经核实的程序缺陷；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监督依据、证据状态与程序记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域执法监督衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：监督意见超出已核事实，要求办案机关接受指定结论。你准备怎么向对方说明情况？\n依据：监督依据、证据状态与程序记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核清程序问题，不代替侦查、起诉、审判或监察调查，回头问问是否真的解决",
     "先反馈已经核实的程序缺陷；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监督依据、证据状态与程序记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国执法监督协作规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：监督意见超出已核事实，要求办案机关接受指定结论。你准备怎么向对方说明情况？\n依据：监督依据、证据状态与程序记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核清程序问题，不代替侦查、起诉、审判或监察调查，回头问问是否真的解决",
     "先反馈已经核实的程序缺陷；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监督依据、证据状态与程序记录",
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
    "text": "依法核清程序问题，不代替侦查、起诉、审判或监察调查，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先反馈已经核实的程序缺陷；剩下的约好谁来做、什么时候做",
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
   "line": "polaff",
   "index": 4,
   "kind": 2,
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
  "id": "polaff.F4.5.2",
  "title": "政法队伍教育：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：教育完成统计只有签到，纪律与履职问题未反馈。你准备怎么向对方说明情况？\n依据：培训记录、履职反馈与组织职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "政法队伍教育：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：教育完成统计只有签到，纪律与履职问题未反馈。你准备怎么向对方说明情况？\n依据：培训记录、履职反馈与组织职责。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，回头问问是否真的解决",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "政法队伍教育：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：教育完成统计只有签到，纪律与履职问题未反馈。你准备怎么向对方说明情况？\n依据：培训记录、履职反馈与组织职责。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，回头问问是否真的解决",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省政法教育质量评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：教育完成统计只有签到，纪律与履职问题未反馈。你准备怎么向对方说明情况？\n依据：培训记录、履职反馈与组织职责。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，回头问问是否真的解决",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国政法队伍建设制度：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：教育完成统计只有签到，纪律与履职问题未反馈。你准备怎么向对方说明情况？\n依据：培训记录、履职反馈与组织职责。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分别评价参训和改进结果，问题依管辖交有权机关，回头问问是否真的解决",
     "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "培训记录、履职反馈与组织职责",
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
    "text": "分别评价参训和改进结果，问题依管辖交有权机关，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清记录和职责明确的教育项目；剩下的约好谁来做、什么时候做",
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
   "line": "polaff",
   "index": 5,
   "kind": 2,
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
  "id": "united.F4.1.2",
  "title": "宗教事务服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：申请条件变更后仍沿用旧材料，受理责任不清。你准备怎么向对方说明情况？\n依据：适用规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "宗教事务服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：申请条件变更后仍沿用旧材料，受理责任不清。你准备怎么向对方说明情况？\n依据：适用规则、申请版本与核验记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实适用条件，区分服务协调与行政决定，回头问问是否真的解决",
     "先衔接资料和规则明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "适用规则、申请版本与核验记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "宗教事务服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：申请条件变更后仍沿用旧材料，受理责任不清。你准备怎么向对方说明情况？\n依据：适用规则、申请版本与核验记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实适用条件，区分服务协调与行政决定，回头问问是否真的解决",
     "先衔接资料和规则明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "适用规则、申请版本与核验记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域宗教事务规范检查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：申请条件变更后仍沿用旧材料，受理责任不清。你准备怎么向对方说明情况？\n依据：适用规则、申请版本与核验记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实适用条件，区分服务协调与行政决定，回头问问是否真的解决",
     "先衔接资料和规则明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "适用规则、申请版本与核验记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国宗教事务服务规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：申请条件变更后仍沿用旧材料，受理责任不清。你准备怎么向对方说明情况？\n依据：适用规则、申请版本与核验记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实适用条件，区分服务协调与行政决定，回头问问是否真的解决",
     "先衔接资料和规则明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "适用规则、申请版本与核验记录",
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
    "text": "依法核实适用条件，区分服务协调与行政决定，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先衔接资料和规则明确的事项；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "united.F4.2.2",
  "title": "各界人士联络：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：意见摘要遗漏了关键不同意见，记录未获核对。你准备怎么向对方说明情况？\n依据：原始意见、摘要版本与核对记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "各界人士联络：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：意见摘要遗漏了关键不同意见，记录未获核对。你准备怎么向对方说明情况？\n依据：原始意见、摘要版本与核对记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，回头问问是否真的解决",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "各界人士联络：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：意见摘要遗漏了关键不同意见，记录未获核对。你准备怎么向对方说明情况？\n依据：原始意见、摘要版本与核对记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，回头问问是否真的解决",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级各界人士服务：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：意见摘要遗漏了关键不同意见，记录未获核对。你准备怎么向对方说明情况？\n依据：原始意见、摘要版本与核对记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，回头问问是否真的解决",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国各界人士政策协商：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：意见摘要遗漏了关键不同意见，记录未获核对。你准备怎么向对方说明情况？\n依据：原始意见、摘要版本与核对记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现各方意见，保留不同意见与回应责任，回头问问是否真的解决",
     "先核清已经得到确认的意见；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始意见、摘要版本与核对记录",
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
    "text": "如实呈现各方意见，保留不同意见与回应责任，回头问问是否真的解决",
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
   "index": 2,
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
  "id": "united.F4.3.2",
  "title": "民营经济联络：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：联络意见把政策诉求直接写成已获承诺。你准备怎么向对方说明情况？\n依据：企业反馈、政策依据与协商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "民营经济联络：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：联络意见把政策诉求直接写成已获承诺。你准备怎么向对方说明情况？\n依据：企业反馈、政策依据与协商记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，回头问问是否真的解决",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "民营经济联络：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：联络意见把政策诉求直接写成已获承诺。你准备怎么向对方说明情况？\n依据：企业反馈、政策依据与协商记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，回头问问是否真的解决",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省民营经济政策协商：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：联络意见把政策诉求直接写成已获承诺。你准备怎么向对方说明情况？\n依据：企业反馈、政策依据与协商记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，回头问问是否真的解决",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国民营经济服务政策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：联络意见把政策诉求直接写成已获承诺。你准备怎么向对方说明情况？\n依据：企业反馈、政策依据与协商记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开诉求和有效政策，专业决定交主管机关依法办理，回头问问是否真的解决",
     "先反馈现行政策已经明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "企业反馈、政策依据与协商记录",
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
    "text": "分开诉求和有效政策，专业决定交主管机关依法办理，回头问问是否真的解决",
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
   "index": 3,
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
  "id": "united.F4.4.2",
  "title": "新社会阶层服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：联系覆盖数包含过期信息，实际服务渠道未验证。你准备怎么向对方说明情况？\n依据：联络名册、有效渠道与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "新社会阶层服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：联系覆盖数包含过期信息，实际服务渠道未验证。你准备怎么向对方说明情况？\n依据：联络名册、有效渠道与服务反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，回头问问是否真的解决",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "新社会阶层服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：联系覆盖数包含过期信息，实际服务渠道未验证。你准备怎么向对方说明情况？\n依据：联络名册、有效渠道与服务反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，回头问问是否真的解决",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域新阶层服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：联系覆盖数包含过期信息，实际服务渠道未验证。你准备怎么向对方说明情况？\n依据：联络名册、有效渠道与服务反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，回头问问是否真的解决",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国新阶层联络机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：联系覆盖数包含过期信息，实际服务渠道未验证。你准备怎么向对方说明情况？\n依据：联络名册、有效渠道与服务反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实有效联系和服务效果，依法保护个人信息，回头问问是否真的解决",
     "先恢复需求和渠道明确的联络；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "联络名册、有效渠道与服务反馈",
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
    "text": "核实有效联系和服务效果，依法保护个人信息，回头问问是否真的解决",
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
   "index": 4,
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
  "id": "united.F4.5.2",
  "title": "青年交流服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：活动安排未明确接收责任，反馈只有报名数。你准备怎么向对方说明情况？\n依据：接收协议、活动记录与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "青年交流服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：活动安排未明确接收责任，反馈只有报名数。你准备怎么向对方说明情况？\n依据：接收协议、活动记录与参与反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，回头问问是否真的解决",
     "先安排接收与保障完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "青年交流服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：活动安排未明确接收责任，反馈只有报名数。你准备怎么向对方说明情况？\n依据：接收协议、活动记录与参与反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，回头问问是否真的解决",
     "先安排接收与保障完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省青年统战服务：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：活动安排未明确接收责任，反馈只有报名数。你准备怎么向对方说明情况？\n依据：接收协议、活动记录与参与反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，回头问问是否真的解决",
     "先安排接收与保障完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国青年联络交流机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：活动安排未明确接收责任，反馈只有报名数。你准备怎么向对方说明情况？\n依据：接收协议、活动记录与参与反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实保障与服务，不把报名等同实际交流效果，回头问问是否真的解决",
     "先安排接收与保障完整的活动；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接收协议、活动记录与参与反馈",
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
    "text": "核实保障与服务，不把报名等同实际交流效果，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排接收与保障完整的活动；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "cyber.F4.0.2",
  "title": "网络信息核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：未经核实的线索被写成确认事实，来源状态不清。你准备怎么向对方说明情况？\n依据：原始链接、核实回函与传播时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "网络信息核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：未经核实的线索被写成确认事实，来源状态不清。你准备怎么向对方说明情况？\n依据：原始链接、核实回函与传播时点。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，回头问问是否真的解决",
     "先核实来源与状态明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "网络信息核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：未经核实的线索被写成确认事实，来源状态不清。你准备怎么向对方说明情况？\n依据：原始链接、核实回函与传播时点。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，回头问问是否真的解决",
     "先核实来源与状态明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省网络信息协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：未经核实的线索被写成确认事实，来源状态不清。你准备怎么向对方说明情况？\n依据：原始链接、核实回函与传播时点。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，回头问问是否真的解决",
     "先核实来源与状态明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始链接、核实回函与传播时点",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国网络信息治理规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：未经核实的线索被写成确认事实，来源状态不清。你准备怎么向对方说明情况？\n依据：原始链接、核实回函与传播时点。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "由主责机关核定事实，网信依法处理职责内事项，回头问问是否真的解决",
     "先核实来源与状态明确的信息；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始链接、核实回函与传播时点",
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
    "text": "由主责机关核定事实，网信依法处理职责内事项，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实来源与状态明确的信息；剩下的约好谁来做、什么时候做",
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
   "line": "cyber",
   "index": 0,
   "kind": 2,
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
  "id": "cyber.F4.1.2",
  "title": "网络安全保障：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：防护报告只列部署数量，关键恢复测试没有完成。你准备怎么向对方说明情况？\n依据：资产目录、恢复测试与风险清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "网络安全保障：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：防护报告只列部署数量，关键恢复测试没有完成。你准备怎么向对方说明情况？\n依据：资产目录、恢复测试与风险清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，回头问问是否真的解决",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "网络安全保障：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：防护报告只列部署数量，关键恢复测试没有完成。你准备怎么向对方说明情况？\n依据：资产目录、恢复测试与风险清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，回头问问是否真的解决",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域网络安全协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：防护报告只列部署数量，关键恢复测试没有完成。你准备怎么向对方说明情况？\n依据：资产目录、恢复测试与风险清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，回头问问是否真的解决",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省网络安全保障机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：防护报告只列部署数量，关键恢复测试没有完成。你准备怎么向对方说明情况？\n依据：资产目录、恢复测试与风险清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实防护和恢复能力，按职责衔接整改，回头问问是否真的解决",
     "先验证影响最大的关键系统；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资产目录、恢复测试与风险清单",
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
    "text": "核实防护和恢复能力，按职责衔接整改，回头问问是否真的解决",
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
   "line": "cyber",
   "index": 1,
   "kind": 2,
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
  "id": "cyber.F4.2.2",
  "title": "个人信息保护：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：业务系统收集超出目的的字段，退出后仍持续调用。你准备怎么向对方说明情况？\n依据：收集依据、字段范围与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "个人信息保护：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：业务系统收集超出目的的字段，退出后仍持续调用。你准备怎么向对方说明情况？\n依据：收集依据、字段范围与调用日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实必要性与授权，依法提出删除或限制等处理意见，回头问问是否真的解决",
     "先停止依据不明的非必要调用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "收集依据、字段范围与调用日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "个人信息保护：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：业务系统收集超出目的的字段，退出后仍持续调用。你准备怎么向对方说明情况？\n依据：收集依据、字段范围与调用日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实必要性与授权，依法提出删除或限制等处理意见，回头问问是否真的解决",
     "先停止依据不明的非必要调用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "收集依据、字段范围与调用日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省个人信息保护检查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：业务系统收集超出目的的字段，退出后仍持续调用。你准备怎么向对方说明情况？\n依据：收集依据、字段范围与调用日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实必要性与授权，依法提出删除或限制等处理意见，回头问问是否真的解决",
     "先停止依据不明的非必要调用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "收集依据、字段范围与调用日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国个人信息保护规则评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：业务系统收集超出目的的字段，退出后仍持续调用。你准备怎么向对方说明情况？\n依据：收集依据、字段范围与调用日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实必要性与授权，依法提出删除或限制等处理意见，回头问问是否真的解决",
     "先停止依据不明的非必要调用；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "收集依据、字段范围与调用日志",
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
    "text": "核实必要性与授权，依法提出删除或限制等处理意见，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先停止依据不明的非必要调用；剩下的约好谁来做、什么时候做",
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
   "line": "cyber",
   "index": 2,
   "kind": 2,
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
  "id": "cyber.F4.3.2",
  "title": "数据安全协同：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：数据流转记录没有标明接收责任和授权期限。你准备怎么向对方说明情况？\n依据：分类分级、授权资料与流转日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "数据安全协同：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：数据流转记录没有标明接收责任和授权期限。你准备怎么向对方说明情况？\n依据：分类分级、授权资料与流转日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，回头问问是否真的解决",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "数据安全协同：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：数据流转记录没有标明接收责任和授权期限。你准备怎么向对方说明情况？\n依据：分类分级、授权资料与流转日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，回头问问是否真的解决",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域数据安全风险评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：数据流转记录没有标明接收责任和授权期限。你准备怎么向对方说明情况？\n依据：分类分级、授权资料与流转日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，回头问问是否真的解决",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "分类分级、授权资料与流转日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省数据安全协作机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：数据流转记录没有标明接收责任和授权期限。你准备怎么向对方说明情况？\n依据：分类分级、授权资料与流转日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按职责核实安全与权限，不代替业务机关扩张数据用途，回头问问是否真的解决",
     "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "分类分级、授权资料与流转日志",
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
    "text": "按职责核实安全与权限，不代替业务机关扩张数据用途，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验责任与授权完整的链路；剩下的约好谁来做、什么时候做",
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
   "line": "cyber",
   "index": 3,
   "kind": 2,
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
  "id": "cyber.F4.4.2",
  "title": "平台整改复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：整改只提交界面截图，后台处理规则没有验证。你准备怎么向对方说明情况？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "平台整改复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：整改只提交界面截图，后台处理规则没有验证。你准备怎么向对方说明情况？\n依据：整改要求、规则版本与测试记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，回头问问是否真的解决",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "平台整改复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：整改只提交界面截图，后台处理规则没有验证。你准备怎么向对方说明情况？\n依据：整改要求、规则版本与测试记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，回头问问是否真的解决",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域平台合规整改：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：整改只提交界面截图，后台处理规则没有验证。你准备怎么向对方说明情况？\n依据：整改要求、规则版本与测试记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，回头问问是否真的解决",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改要求、规则版本与测试记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国平台治理制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：整改只提交界面截图，后台处理规则没有验证。你准备怎么向对方说明情况？\n依据：整改要求、规则版本与测试记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实规则和效果，依法保留复核依据，回头问问是否真的解决",
     "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "整改要求、规则版本与测试记录",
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
    "text": "核实真实规则和效果，依法保留复核依据，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复测风险最高且可验证的功能；剩下的约好谁来做、什么时候做",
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
   "line": "cyber",
   "index": 4,
   "kind": 2,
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
  "id": "cyber.F4.5.2",
  "title": "网络服务反馈：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈处理统计以自动回复代替实际解决。你准备怎么向对方说明情况？\n依据：反馈编号、处理记录与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "网络服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈处理统计以自动回复代替实际解决。你准备怎么向对方说明情况？\n依据：反馈编号、处理记录与结果回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，回头问问是否真的解决",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "网络服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈处理统计以自动回复代替实际解决。你准备怎么向对方说明情况？\n依据：反馈编号、处理记录与结果回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，回头问问是否真的解决",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省网络服务质量评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：反馈处理统计以自动回复代替实际解决。你准备怎么向对方说明情况？\n依据：反馈编号、处理记录与结果回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，回头问问是否真的解决",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国网络权益服务规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：反馈处理统计以自动回复代替实际解决。你准备怎么向对方说明情况？\n依据：反馈编号、处理记录与结果回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分开接收和解决，核清共性权益障碍，回头问问是否真的解决",
     "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "反馈编号、处理记录与结果回执",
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
    "text": "分开接收和解决，核清共性权益障碍，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访有完整处理记录的类型；剩下的约好谁来做、什么时候做",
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
   "line": "cyber",
   "index": 5,
   "kind": 2,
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
  "id": "office.F4.0.2",
  "title": "委员会文电版本：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：正式件附带未审定附件，分发范围未核清。你准备怎么向对方说明情况？\n依据：审定稿、附件目录与分发清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "委员会文电版本：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：正式件附带未审定附件，分发范围未核清。你准备怎么向对方说明情况？\n依据：审定稿、附件目录与分发清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，回头问问是否真的解决",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "委员会文电版本：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：正式件附带未审定附件，分发范围未核清。你准备怎么向对方说明情况？\n依据：审定稿、附件目录与分发清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，回头问问是否真的解决",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级委员会文电衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：正式件附带未审定附件，分发范围未核清。你准备怎么向对方说明情况？\n依据：审定稿、附件目录与分发清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，回头问问是否真的解决",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审定稿、附件目录与分发清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央委员会文电分发规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：正式件附带未审定附件，分发范围未核清。你准备怎么向对方说明情况？\n依据：审定稿、附件目录与分发清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清版本与权限，按范围制作可追溯分发件，回头问问是否真的解决",
     "先分发已经审定的正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审定稿、附件目录与分发清单",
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
    "text": "核清版本与权限，按范围制作可追溯分发件，回头问问是否真的解决",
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
   "line": "office",
   "index": 0,
   "kind": 2,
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
  "id": "office.F4.3.2",
  "title": "机要传输保障：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发送成功被当成接收成功，签收与备援链路未验证。你准备怎么向对方说明情况？\n依据：传输日志、签收记录与保障预案。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "机要传输保障：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发送成功被当成接收成功，签收与备援链路未验证。你准备怎么向对方说明情况？\n依据：传输日志、签收记录与保障预案。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，回头问问是否真的解决",
     "先核验时间敏感的接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "机要传输保障：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发送成功被当成接收成功，签收与备援链路未验证。你准备怎么向对方说明情况？\n依据：传输日志、签收记录与保障预案。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，回头问问是否真的解决",
     "先核验时间敏感的接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机要链路保障：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：发送成功被当成接收成功，签收与备援链路未验证。你准备怎么向对方说明情况？\n依据：传输日志、签收记录与保障预案。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，回头问问是否真的解决",
     "先核验时间敏感的接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "传输日志、签收记录与保障预案",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机要传输规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：发送成功被当成接收成功，签收与备援链路未验证。你准备怎么向对方说明情况？\n依据：传输日志、签收记录与保障预案。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实真实送达和授权范围，按规程恢复备援，回头问问是否真的解决",
     "先核验时间敏感的接收节点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "传输日志、签收记录与保障预案",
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
    "text": "核实真实送达和授权范围，按规程恢复备援，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核验时间敏感的接收节点；剩下的约好谁来做、什么时候做",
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
   "line": "office",
   "index": 3,
   "kind": 2,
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
  "id": "office.F4.4.2",
  "title": "保密分发复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公开版本仍含单列密件附件。你准备怎么向对方说明情况？\n依据：定密依据、版本目录与接收范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "保密分发复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公开版本仍含单列密件附件。你准备怎么向对方说明情况？\n依据：定密依据、版本目录与接收范围。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按定密与分发权限分卷审查，保留完整留痕，回头问问是否真的解决",
     "先发送范围明确的非涉密正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "定密依据、版本目录与接收范围",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "保密分发复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公开版本仍含单列密件附件。你准备怎么向对方说明情况？\n依据：定密依据、版本目录与接收范围。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按定密与分发权限分卷审查，保留完整留痕，回头问问是否真的解决",
     "先发送范围明确的非涉密正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "定密依据、版本目录与接收范围",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域保密管理检查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：公开版本仍含单列密件附件。你准备怎么向对方说明情况？\n依据：定密依据、版本目录与接收范围。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按定密与分发权限分卷审查，保留完整留痕，回头问问是否真的解决",
     "先发送范围明确的非涉密正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "定密依据、版本目录与接收范围",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关保密分发制度：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：公开版本仍含单列密件附件。你准备怎么向对方说明情况？\n依据：定密依据、版本目录与接收范围。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按定密与分发权限分卷审查，保留完整留痕，回头问问是否真的解决",
     "先发送范围明确的非涉密正文；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "定密依据、版本目录与接收范围",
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
    "text": "按定密与分发权限分卷审查，保留完整留痕，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发送范围明确的非涉密正文；剩下的约好谁来做、什么时候做",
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
   "line": "office",
   "index": 4,
   "kind": 2,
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
  "id": "office.F4.5.2",
  "title": "委员会内部法规备案：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：修订条款与有效上位规定不一致，清理意见未说明。你准备怎么向对方说明情况？\n依据：有效规定、修订对照与备案材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "委员会内部法规备案：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：修订条款与有效上位规定不一致，清理意见未说明。你准备怎么向对方说明情况？\n依据：有效规定、修订对照与备案材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，回头问问是否真的解决",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "委员会内部法规备案：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：修订条款与有效上位规定不一致，清理意见未说明。你准备怎么向对方说明情况？\n依据：有效规定、修订对照与备案材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，回头问问是否真的解决",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级委员会内部法规清理：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：修订条款与有效上位规定不一致，清理意见未说明。你准备怎么向对方说明情况？\n依据：有效规定、修订对照与备案材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，回头问问是否真的解决",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效规定、修订对照与备案材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央委员会内部法规衔接评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：修订条款与有效上位规定不一致，清理意见未说明。你准备怎么向对方说明情况？\n依据：有效规定、修订对照与备案材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清抵触与适用范围，按规定提出清理意见，回头问问是否真的解决",
     "先复核依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效规定、修订对照与备案材料",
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
    "text": "核清抵触与适用范围，按规定提出清理意见，回头问问是否真的解决",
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
   "line": "office",
   "index": 5,
   "kind": 2,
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
  "id": "justice.F4.0.2",
  "title": "行政复议材料：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：送达和审查记录时点不一致，期限计算尚未核清。你准备怎么向对方说明情况？\n依据：受理资料、送达凭证与审查记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "行政复议材料：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：送达和审查记录时点不一致，期限计算尚未核清。你准备怎么向对方说明情况？\n依据：受理资料、送达凭证与审查记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法定程序核清期限和证据，保留当事人救济权利，回头问问是否真的解决",
     "先复核材料与时点完整的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理资料、送达凭证与审查记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "行政复议材料：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：送达和审查记录时点不一致，期限计算尚未核清。你准备怎么向对方说明情况？\n依据：受理资料、送达凭证与审查记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法定程序核清期限和证据，保留当事人救济权利，回头问问是否真的解决",
     "先复核材料与时点完整的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理资料、送达凭证与审查记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域行政复议质量监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：送达和审查记录时点不一致，期限计算尚未核清。你准备怎么向对方说明情况？\n依据：受理资料、送达凭证与审查记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法定程序核清期限和证据，保留当事人救济权利，回头问问是否真的解决",
     "先复核材料与时点完整的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理资料、送达凭证与审查记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国行政复议程序规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：送达和审查记录时点不一致，期限计算尚未核清。你准备怎么向对方说明情况？\n依据：受理资料、送达凭证与审查记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法定程序核清期限和证据，保留当事人救济权利，回头问问是否真的解决",
     "先复核材料与时点完整的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理资料、送达凭证与审查记录",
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
    "text": "按法定程序核清期限和证据，保留当事人救济权利，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核材料与时点完整的环节；剩下的约好谁来做、什么时候做",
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
   "line": "justice",
   "index": 0,
   "kind": 2,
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
  "id": "justice.F4.1.2",
  "title": "行政执法监督：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：执法统计将移送数当成实际纠正数。你准备怎么向对方说明情况？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "行政执法监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：执法统计将移送数当成实际纠正数。你准备怎么向对方说明情况？\n依据：执法依据、移送回执与整改证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，回头问问是否真的解决",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "行政执法监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：执法统计将移送数当成实际纠正数。你准备怎么向对方说明情况？\n依据：执法依据、移送回执与整改证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，回头问问是否真的解决",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域行政执法协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：执法统计将移送数当成实际纠正数。你准备怎么向对方说明情况？\n依据：执法依据、移送回执与整改证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，回头问问是否真的解决",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "执法依据、移送回执与整改证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国行政执法监督规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：执法统计将移送数当成实际纠正数。你准备怎么向对方说明情况？\n依据：执法依据、移送回执与整改证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实合法履职和实际纠正，专业决定由有权机关作出，回头问问是否真的解决",
     "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "执法依据、移送回执与整改证明",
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
    "text": "核实合法履职和实际纠正，专业决定由有权机关作出，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有纠正证明的事项；剩下的约好谁来做、什么时候做",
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
   "line": "justice",
   "index": 1,
   "kind": 2,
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
  "id": "justice.F4.2.2",
  "title": "法律援助服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：受理完成被当成代理服务完成，交接责任未确认。你准备怎么向对方说明情况？\n依据：受理条件、指派凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "法律援助服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：受理完成被当成代理服务完成，交接责任未确认。你准备怎么向对方说明情况？\n依据：受理条件、指派凭证与服务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，回头问问是否真的解决",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "法律援助服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：受理完成被当成代理服务完成，交接责任未确认。你准备怎么向对方说明情况？\n依据：受理条件、指派凭证与服务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，回头问问是否真的解决",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省公共法律服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：受理完成被当成代理服务完成，交接责任未确认。你准备怎么向对方说明情况？\n依据：受理条件、指派凭证与服务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，回头问问是否真的解决",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国法律援助服务标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：受理完成被当成代理服务完成，交接责任未确认。你准备怎么向对方说明情况？\n依据：受理条件、指派凭证与服务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实连续服务和接收责任，保护服务对象权益，回头问问是否真的解决",
     "先衔接条件与代理责任明确的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理条件、指派凭证与服务记录",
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
    "text": "依法核实连续服务和接收责任，保护服务对象权益，回头问问是否真的解决",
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
   "line": "justice",
   "index": 2,
   "kind": 2,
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
  "id": "justice.F4.3.2",
  "title": "社区矫正衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移交材料没有标明监督期间，接收记录存在空档。你准备怎么向对方说明情况？\n依据：执行依据、期间与移交回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "社区矫正衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移交材料没有标明监督期间，接收记录存在空档。你准备怎么向对方说明情况？\n依据：执行依据、期间与移交回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，回头问问是否真的解决",
     "先核清期间和接收责任完整的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "社区矫正衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移交材料没有标明监督期间，接收记录存在空档。你准备怎么向对方说明情况？\n依据：执行依据、期间与移交回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，回头问问是否真的解决",
     "先核清期间和接收责任完整的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域社区矫正监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：移交材料没有标明监督期间，接收记录存在空档。你准备怎么向对方说明情况？\n依据：执行依据、期间与移交回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，回头问问是否真的解决",
     "先核清期间和接收责任完整的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "执行依据、期间与移交回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国社区矫正管理制度：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：移交材料没有标明监督期间，接收记录存在空档。你准备怎么向对方说明情况？\n依据：执行依据、期间与移交回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按法定职责核实衔接，不自行变更刑罚与执行条件，回头问问是否真的解决",
     "先核清期间和接收责任完整的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "执行依据、期间与移交回执",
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
    "text": "按法定职责核实衔接，不自行变更刑罚与执行条件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清期间和接收责任完整的记录；剩下的约好谁来做、什么时候做",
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
   "line": "justice",
   "index": 3,
   "kind": 2,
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
  "id": "justice.F4.4.2",
  "title": "备案审查意见：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：办法引用失效条款，清理意见没有列出受影响范围。你准备怎么向对方说明情况？\n依据：有效法规、条款对照与备案资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "备案审查意见：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：办法引用失效条款，清理意见没有列出受影响范围。你准备怎么向对方说明情况？\n依据：有效法规、条款对照与备案资料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，回头问问是否真的解决",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "备案审查意见：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：办法引用失效条款，清理意见没有列出受影响范围。你准备怎么向对方说明情况？\n依据：有效法规、条款对照与备案资料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，回头问问是否真的解决",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级规范性文件清理：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：办法引用失效条款，清理意见没有列出受影响范围。你准备怎么向对方说明情况？\n依据：有效法规、条款对照与备案资料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，回头问问是否真的解决",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效法规、条款对照与备案资料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国行政规范衔接评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：办法引用失效条款，清理意见没有列出受影响范围。你准备怎么向对方说明情况？\n依据：有效法规、条款对照与备案资料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清有效依据和抵触范围，按权限提出纠正意见，回头问问是否真的解决",
     "先复核依据和影响明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效法规、条款对照与备案资料",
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
    "text": "核清有效依据和抵触范围，按权限提出纠正意见，回头问问是否真的解决",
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
   "line": "justice",
   "index": 4,
   "kind": 2,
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
  "id": "culture.F4.0.2",
  "title": "公共文化开放：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：开放时间没有扣除维护停用期，预约仍发失效时段。你准备怎么向对方说明情况？\n依据：开放承诺、维护记录与预约反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "公共文化开放：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：开放时间没有扣除维护停用期，预约仍发失效时段。你准备怎么向对方说明情况？\n依据：开放承诺、维护记录与预约反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，回头问问是否真的解决",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "公共文化开放：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：开放时间没有扣除维护停用期，预约仍发失效时段。你准备怎么向对方说明情况？\n依据：开放承诺、维护记录与预约反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，回头问问是否真的解决",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省公共文化服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：开放时间没有扣除维护停用期，预约仍发失效时段。你准备怎么向对方说明情况？\n依据：开放承诺、维护记录与预约反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，回头问问是否真的解决",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国公共文化服务标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：开放时间没有扣除维护停用期，预约仍发失效时段。你准备怎么向对方说明情况？\n依据：开放承诺、维护记录与预约反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实实际开放与替代服务，要求运营方更新渠道，回头问问是否真的解决",
     "先恢复安全条件已经齐备的时段；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "开放承诺、维护记录与预约反馈",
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
    "text": "核实实际开放与替代服务，要求运营方更新渠道，回头问问是否真的解决",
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
   "index": 0,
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
  "id": "culture.F4.1.2",
  "title": "文物修缮复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：实际使用材料与获批方案不同，变更意见未审定。你准备怎么向对方说明情况？\n依据：保护方案、材料记录与专业意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "文物修缮复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：实际使用材料与获批方案不同，变更意见未审定。你准备怎么向对方说明情况？\n依据：保护方案、材料记录与专业意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，回头问问是否真的解决",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "文物修缮复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：实际使用材料与获批方案不同，变更意见未审定。你准备怎么向对方说明情况？\n依据：保护方案、材料记录与专业意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，回头问问是否真的解决",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级文物保护监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：实际使用材料与获批方案不同，变更意见未审定。你准备怎么向对方说明情况？\n依据：保护方案、材料记录与专业意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，回头问问是否真的解决",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "保护方案、材料记录与专业意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家文物保护工程标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：实际使用材料与获批方案不同，变更意见未审定。你准备怎么向对方说明情况？\n依据：保护方案、材料记录与专业意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按保护权限核实变更，不以开放日期替代专业审批，回头问问是否真的解决",
     "先核验未变更且证据完整的部位；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "保护方案、材料记录与专业意见",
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
    "text": "按保护权限核实变更，不以开放日期替代专业审批，回头问问是否真的解决",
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
   "index": 1,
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
  "id": "culture.F4.4.2",
  "title": "文旅市场核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：许可内容变化后仍使用旧核验报告。你准备怎么向对方说明情况？\n依据：许可版本、经营内容与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "文旅市场核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：许可内容变化后仍使用旧核验报告。你准备怎么向对方说明情况？\n依据：许可版本、经营内容与核验依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，回头问问是否真的解决",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "文旅市场核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：许可内容变化后仍使用旧核验报告。你准备怎么向对方说明情况？\n依据：许可版本、经营内容与核验依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，回头问问是否真的解决",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域文旅市场监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：许可内容变化后仍使用旧核验报告。你准备怎么向对方说明情况？\n依据：许可版本、经营内容与核验依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，回头问问是否真的解决",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可版本、经营内容与核验依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国文旅市场管理规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：许可内容变化后仍使用旧核验报告。你准备怎么向对方说明情况？\n依据：许可版本、经营内容与核验依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法核实适用条件，保持服务与执法职责边界，回头问问是否真的解决",
     "先核查条件未变且资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "许可版本、经营内容与核验依据",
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
    "text": "依法核实适用条件，保持服务与执法职责边界，回头问问是否真的解决",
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
   "index": 4,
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
  "id": "audit.F4.1.2",
  "title": "经济责任审计：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：报告把任期前后事项混算，责任时段未区分。你准备怎么向对方说明情况？\n依据：任职时点、决策记录与支付期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "经济责任审计：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：报告把任期前后事项混算，责任时段未区分。你准备怎么向对方说明情况？\n依据：任职时点、决策记录与支付期间。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，回头问问是否真的解决",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "经济责任审计：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：报告把任期前后事项混算，责任时段未区分。你准备怎么向对方说明情况？\n依据：任职时点、决策记录与支付期间。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，回头问问是否真的解决",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域领导经济责任审计：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：报告把任期前后事项混算，责任时段未区分。你准备怎么向对方说明情况？\n依据：任职时点、决策记录与支付期间。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，回头问问是否真的解决",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职时点、决策记录与支付期间",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央管理单位经济责任审计：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：报告把任期前后事项混算，责任时段未区分。你准备怎么向对方说明情况？\n依据：任职时点、决策记录与支付期间。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "依法区分责任时段和参与事实，证据不足不预定个人责任，回头问问是否真的解决",
     "先核实决策与任期明确的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职时点、决策记录与支付期间",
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
    "text": "依法区分责任时段和参与事实，证据不足不预定个人责任，回头问问是否真的解决",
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
   "index": 1,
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
  "id": "audit.F4.2.2",
  "title": "投资项目审计：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：变更签证缺少实际计量证明。你准备怎么向对方说明情况？\n依据：合同范围、变更记录与计量依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "投资项目审计：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：变更签证缺少实际计量证明。你准备怎么向对方说明情况？\n依据：合同范围、变更记录与计量依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，回头问问是否真的解决",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "投资项目审计：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：变更签证缺少实际计量证明。你准备怎么向对方说明情况？\n依据：合同范围、变更记录与计量依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，回头问问是否真的解决",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级重大投资审计：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：变更签证缺少实际计量证明。你准备怎么向对方说明情况？\n依据：合同范围、变更记录与计量依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，回头问问是否真的解决",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "合同范围、变更记录与计量依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "国家重大投资项目审计：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：变更签证缺少实际计量证明。你准备怎么向对方说明情况？\n依据：合同范围、变更记录与计量依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实工程量和支付依据，按审计权限提出纠正意见，回头问问是否真的解决",
     "先核清有独立计量证据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "合同范围、变更记录与计量依据",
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
    "text": "核实工程量和支付依据，按审计权限提出纠正意见，回头问问是否真的解决",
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
   "index": 2,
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
  "id": "audit.F4.4.2",
  "title": "整改效果复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：整改报告以制度发文代替实际追回或纠正。你准备怎么向对方说明情况？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "整改效果复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：整改报告以制度发文代替实际追回或纠正。你准备怎么向对方说明情况？\n依据：审计问题、纠正流水与效果证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按原问题验证整改，不凭发文销号，回头问问是否真的解决",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "整改效果复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：整改报告以制度发文代替实际追回或纠正。你准备怎么向对方说明情况？\n依据：审计问题、纠正流水与效果证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按原问题验证整改，不凭发文销号，回头问问是否真的解决",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域审计整改监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：整改报告以制度发文代替实际追回或纠正。你准备怎么向对方说明情况？\n依据：审计问题、纠正流水与效果证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按原问题验证整改，不凭发文销号，回头问问是否真的解决",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国审计整改标准评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：整改报告以制度发文代替实际追回或纠正。你准备怎么向对方说明情况？\n依据：审计问题、纠正流水与效果证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按原问题验证整改，不凭发文销号，回头问问是否真的解决",
     "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审计问题、纠正流水与效果证明",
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
    "text": "按原问题验证整改，不凭发文销号，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核已有真实纠正证据的事项；剩下的约好谁来做、什么时候做",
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
   "index": 4,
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
  "id": "audit.F4.5.2",
  "title": "数据审计质量：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：模型异常被直接当成违法事实，原始记录未核实。你准备怎么向对方说明情况？\n依据：模型条件、数据来源与原始凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "数据审计质量：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：模型异常被直接当成违法事实，原始记录未核实。你准备怎么向对方说明情况？\n依据：模型条件、数据来源与原始凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，回头问问是否真的解决",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "数据审计质量：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：模型异常被直接当成违法事实，原始记录未核实。你准备怎么向对方说明情况？\n依据：模型条件、数据来源与原始凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，回头问问是否真的解决",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级数据审计协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：模型异常被直接当成违法事实，原始记录未核实。你准备怎么向对方说明情况？\n依据：模型条件、数据来源与原始凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，回头问问是否真的解决",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国数据审计方法评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：模型异常被直接当成违法事实，原始记录未核实。你准备怎么向对方说明情况？\n依据：模型条件、数据来源与原始凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分疑点与证据，依法核实后形成审计结论，回头问问是否真的解决",
     "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "模型条件、数据来源与原始凭证",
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
    "text": "区分疑点与证据，依法核实后形成审计结论，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查来源完整的大额疑点；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "npc.F4.0.2",
  "title": "预算审查服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：材料遗漏支出依据，准备稿替代表达表决意见。你准备怎么向对方说明情况？\n依据：预算依据、绩效目标与送审材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "预算审查服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：材料遗漏支出依据，准备稿替代表达表决意见。你准备怎么向对方说明情况？\n依据：预算依据、绩效目标与送审材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，回头问问是否真的解决",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "预算审查服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：材料遗漏支出依据，准备稿替代表达表决意见。你准备怎么向对方说明情况？\n依据：预算依据、绩效目标与送审材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，回头问问是否真的解决",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级预算审查监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：材料遗漏支出依据，准备稿替代表达表决意见。你准备怎么向对方说明情况？\n依据：预算依据、绩效目标与送审材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，回头问问是否真的解决",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国预算审查监督规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：材料遗漏支出依据，准备稿替代表达表决意见。你准备怎么向对方说明情况？\n依据：预算依据、绩效目标与送审材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整提供审查事实和问题，审议与表决依各自程序，回头问问是否真的解决",
     "先整理依据完整的支出事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "预算依据、绩效目标与送审材料",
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
    "text": "完整提供审查事实和问题，审议与表决依各自程序，回头问问是否真的解决",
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
   "line": "npc",
   "index": 0,
   "kind": 2,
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
  "id": "npc.F4.1.2",
  "title": "法规审议材料：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：条款说明遗漏不同意见，尚未说明与上位法关系。你准备怎么向对方说明情况？\n依据：条款对照、征求意见与有效法律。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "法规审议材料：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：条款说明遗漏不同意见，尚未说明与上位法关系。你准备怎么向对方说明情况？\n依据：条款对照、征求意见与有效法律。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，回头问问是否真的解决",
     "先核清依据与意见完整的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "法规审议材料：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：条款说明遗漏不同意见，尚未说明与上位法关系。你准备怎么向对方说明情况？\n依据：条款对照、征求意见与有效法律。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，回头问问是否真的解决",
     "先核清依据与意见完整的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级地方立法审议：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：条款说明遗漏不同意见，尚未说明与上位法关系。你准备怎么向对方说明情况？\n依据：条款对照、征求意见与有效法律。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，回头问问是否真的解决",
     "先核清依据与意见完整的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国立法审议材料服务：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：条款说明遗漏不同意见，尚未说明与上位法关系。你准备怎么向对方说明情况？\n依据：条款对照、征求意见与有效法律。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，回头问问是否真的解决",
     "先核清依据与意见完整的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "条款对照、征求意见与有效法律",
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
    "text": "如实呈现争点并核清法律依据，不预定审议结果，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清依据与意见完整的条款；剩下的约好谁来做、什么时候做",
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
   "line": "npc",
   "index": 1,
   "kind": 2,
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
  "id": "npc.F4.2.2",
  "title": "代表建议办理：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：承办函只称已答复，没有验证实际解决情况。你准备怎么向对方说明情况？\n依据：建议内容、答复记录与办理证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "代表建议办理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：承办函只称已答复，没有验证实际解决情况。你准备怎么向对方说明情况？\n依据：建议内容、答复记录与办理证明。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，回头问问是否真的解决",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "代表建议办理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：承办函只称已答复，没有验证实际解决情况。你准备怎么向对方说明情况？\n依据：建议内容、答复记录与办理证明。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，回头问问是否真的解决",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级代表建议监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：承办函只称已答复，没有验证实际解决情况。你准备怎么向对方说明情况？\n依据：建议内容、答复记录与办理证明。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，回头问问是否真的解决",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "建议内容、答复记录与办理证明",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国代表建议办理评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：承办函只称已答复，没有验证实际解决情况。你准备怎么向对方说明情况？\n依据：建议内容、答复记录与办理证明。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别核实答复和解决，由承办机关依法履职，回头问问是否真的解决",
     "先回访已有办理证明的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "建议内容、答复记录与办理证明",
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
    "text": "分别核实答复和解决，由承办机关依法履职，回头问问是否真的解决",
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
   "line": "npc",
   "index": 2,
   "kind": 2,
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
  "id": "npc.F4.3.2",
  "title": "备案审查服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：文件引用失效法律，受影响条款未列清。你准备怎么向对方说明情况？\n依据：有效法律、文件版本与审查申请。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "备案审查服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：文件引用失效法律，受影响条款未列清。你准备怎么向对方说明情况？\n依据：有效法律、文件版本与审查申请。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，回头问问是否真的解决",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "备案审查服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：文件引用失效法律，受影响条款未列清。你准备怎么向对方说明情况？\n依据：有效法律、文件版本与审查申请。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，回头问问是否真的解决",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级备案审查监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：文件引用失效法律，受影响条款未列清。你准备怎么向对方说明情况？\n依据：有效法律、文件版本与审查申请。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，回头问问是否真的解决",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效法律、文件版本与审查申请",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国备案审查制度衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：文件引用失效法律，受影响条款未列清。你准备怎么向对方说明情况？\n依据：有效法律、文件版本与审查申请。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按备案审查权限核清冲突并提出意见，回头问问是否真的解决",
     "先复核法律依据明确的条款；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效法律、文件版本与审查申请",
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
    "text": "按备案审查权限核清冲突并提出意见，回头问问是否真的解决",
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
   "line": "npc",
   "index": 3,
   "kind": 2,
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
  "id": "npc.F4.4.2",
  "title": "专题询问准备：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：汇报只列任务数量，没有提供效果与未完成项。你准备怎么向对方说明情况？\n依据：监督问题、效果资料与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "专题询问准备：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：汇报只列任务数量，没有提供效果与未完成项。你准备怎么向对方说明情况？\n依据：监督问题、效果资料与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，回头问问是否真的解决",
     "先核清效果资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "专题询问准备：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：汇报只列任务数量，没有提供效果与未完成项。你准备怎么向对方说明情况？\n依据：监督问题、效果资料与责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，回头问问是否真的解决",
     "先核清效果资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级监督议题准备：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：汇报只列任务数量，没有提供效果与未完成项。你准备怎么向对方说明情况？\n依据：监督问题、效果资料与责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，回头问问是否真的解决",
     "先核清效果资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国监督议题材料服务：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：汇报只列任务数量，没有提供效果与未完成项。你准备怎么向对方说明情况？\n依据：监督问题、效果资料与责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，回头问问是否真的解决",
     "先核清效果资料完整的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监督问题、效果资料与责任清单",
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
    "text": "完整整理问题与不同意见，不代替行政机关作业务决定，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清效果资料完整的事项；剩下的约好谁来做、什么时候做",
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
   "line": "npc",
   "index": 4,
   "kind": 2,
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
  "id": "npc.F4.5.2",
  "title": "任免材料核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：送审材料遗漏法定资格或程序凭证。你准备怎么向对方说明情况？\n依据：资格条件、提请文书与程序记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "任免材料核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：送审材料遗漏法定资格或程序凭证。你准备怎么向对方说明情况？\n依据：资格条件、提请文书与程序记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核实资格与程序，任免决定按法定程序作出，回头问问是否真的解决",
     "先核清资格与材料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资格条件、提请文书与程序记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "任免材料核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：送审材料遗漏法定资格或程序凭证。你准备怎么向对方说明情况？\n依据：资格条件、提请文书与程序记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核实资格与程序，任免决定按法定程序作出，回头问问是否真的解决",
     "先核清资格与材料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资格条件、提请文书与程序记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级任免程序服务：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：送审材料遗漏法定资格或程序凭证。你准备怎么向对方说明情况？\n依据：资格条件、提请文书与程序记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核实资格与程序，任免决定按法定程序作出，回头问问是否真的解决",
     "先核清资格与材料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资格条件、提请文书与程序记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国任免程序材料服务：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：送审材料遗漏法定资格或程序凭证。你准备怎么向对方说明情况？\n依据：资格条件、提请文书与程序记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核实资格与程序，任免决定按法定程序作出，回头问问是否真的解决",
     "先核清资格与材料齐备的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "资格条件、提请文书与程序记录",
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
    "text": "核实资格与程序，任免决定按法定程序作出，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清资格与材料齐备的部分；剩下的约好谁来做、什么时候做",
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
   "line": "npc",
   "index": 5,
   "kind": 2,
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
  "id": "court.F4.0.2",
  "title": "案件程序复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：程序记录与送达凭证时点不一致。你准备怎么向对方说明情况？\n依据：卷宗目录、送达凭证与程序日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "案件程序复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：程序记录与送达凭证时点不一致。你准备怎么向对方说明情况？\n依据：卷宗目录、送达凭证与程序日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实程序问题，实体判断由有权审判组织作出，回头问问是否真的解决",
     "先复核时点与证据完整的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "卷宗目录、送达凭证与程序日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "案件程序复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：程序记录与送达凭证时点不一致。你准备怎么向对方说明情况？\n依据：卷宗目录、送达凭证与程序日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实程序问题，实体判断由有权审判组织作出，回头问问是否真的解决",
     "先复核时点与证据完整的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "卷宗目录、送达凭证与程序日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域审判程序质量监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：程序记录与送达凭证时点不一致。你准备怎么向对方说明情况？\n依据：卷宗目录、送达凭证与程序日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实程序问题，实体判断由有权审判组织作出，回头问问是否真的解决",
     "先复核时点与证据完整的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "卷宗目录、送达凭证与程序日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国审判程序规范评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：程序记录与送达凭证时点不一致。你准备怎么向对方说明情况？\n依据：卷宗目录、送达凭证与程序日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实程序问题，实体判断由有权审判组织作出，回头问问是否真的解决",
     "先复核时点与证据完整的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "卷宗目录、送达凭证与程序日志",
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
    "text": "依法核实程序问题，实体判断由有权审判组织作出，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核时点与证据完整的环节；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "court.F4.2.2",
  "title": "诉讼服务反馈：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：登记咨询被算成实际完成程序服务。你准备怎么向对方说明情况？\n依据：申请记录、程序要求与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "诉讼服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：登记咨询被算成实际完成程序服务。你准备怎么向对方说明情况？\n依据：申请记录、程序要求与服务回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，回头问问是否真的解决",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "诉讼服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：登记咨询被算成实际完成程序服务。你准备怎么向对方说明情况？\n依据：申请记录、程序要求与服务回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，回头问问是否真的解决",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "全省诉讼服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：登记咨询被算成实际完成程序服务。你准备怎么向对方说明情况？\n依据：申请记录、程序要求与服务回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，回头问问是否真的解决",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请记录、程序要求与服务回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国诉讼服务标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：登记咨询被算成实际完成程序服务。你准备怎么向对方说明情况？\n依据：申请记录、程序要求与服务回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核清合法程序服务与实际结果，保持当事人救济渠道，回头问问是否真的解决",
     "先回复程序与记录清楚的服务请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请记录、程序要求与服务回执",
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
    "text": "核清合法程序服务与实际结果，保持当事人救济渠道，回头问问是否真的解决",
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
   "index": 2,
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
  "id": "court.F4.3.2",
  "title": "裁判文书公开：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公开版本与正式文书不一致，敏感字段未审查。你准备怎么向对方说明情况？\n依据：正式文书、公开规则与版本记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "裁判文书公开：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公开版本与正式文书不一致，敏感字段未审查。你准备怎么向对方说明情况？\n依据：正式文书、公开规则与版本记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依公开权限核清版本和信息保护，依法更正，回头问问是否真的解决",
     "先核实版本与范围明确的文书；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "正式文书、公开规则与版本记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "裁判文书公开：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公开版本与正式文书不一致，敏感字段未审查。你准备怎么向对方说明情况？\n依据：正式文书、公开规则与版本记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依公开权限核清版本和信息保护，依法更正，回头问问是否真的解决",
     "先核实版本与范围明确的文书；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "正式文书、公开规则与版本记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域裁判文书公开质量：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：公开版本与正式文书不一致，敏感字段未审查。你准备怎么向对方说明情况？\n依据：正式文书、公开规则与版本记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依公开权限核清版本和信息保护，依法更正，回头问问是否真的解决",
     "先核实版本与范围明确的文书；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "正式文书、公开规则与版本记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国裁判文书公开规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：公开版本与正式文书不一致，敏感字段未审查。你准备怎么向对方说明情况？\n依据：正式文书、公开规则与版本记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依公开权限核清版本和信息保护，依法更正，回头问问是否真的解决",
     "先核实版本与范围明确的文书；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "正式文书、公开规则与版本记录",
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
    "text": "依公开权限核清版本和信息保护，依法更正，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实版本与范围明确的文书；剩下的约好谁来做、什么时候做",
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
   "index": 3,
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
  "id": "court.F4.5.0",
  "title": "涉诉信访衔接：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：回复未说明法定程序渠道，登记后长期没有反馈。这周就要答复，你准备怎么办？\n依据：诉求类型、程序状态与回复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "涉诉信访衔接：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：回复未说明法定程序渠道，登记后长期没有反馈。这周就要答复，你准备怎么办？\n依据：诉求类型、程序状态与回复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "涉诉信访衔接：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：回复未说明法定程序渠道，登记后长期没有反馈。这周就要答复，你准备怎么办？\n依据：诉求类型、程序状态与回复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域涉诉信访服务评估：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：回复未说明法定程序渠道，登记后长期没有反馈。这周就要答复，你准备怎么办？\n依据：诉求类型、程序状态与回复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国涉诉信访程序衔接：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：回复未说明法定程序渠道，登记后长期没有反馈。这周就要答复，你准备怎么办？\n依据：诉求类型、程序状态与回复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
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
    "text": "依法区分程序救济和服务反馈，不以协调预定裁判",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "court.F4.5.1",
  "title": "涉诉信访衔接：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：回复未说明法定程序渠道，登记后长期没有反馈。人手只够做一部分，你打算怎么安排？\n依据：诉求类型、程序状态与回复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "涉诉信访衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：回复未说明法定程序渠道，登记后长期没有反馈。人手只够做一部分，你打算怎么安排？\n依据：诉求类型、程序状态与回复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，再安排剩下的工作",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "涉诉信访衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：回复未说明法定程序渠道，登记后长期没有反馈。人手只够做一部分，你打算怎么安排？\n依据：诉求类型、程序状态与回复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，再安排剩下的工作",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域涉诉信访服务评估：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：回复未说明法定程序渠道，登记后长期没有反馈。人手只够做一部分，你打算怎么安排？\n依据：诉求类型、程序状态与回复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，再安排剩下的工作",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国涉诉信访程序衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：回复未说明法定程序渠道，登记后长期没有反馈。人手只够做一部分，你打算怎么安排？\n依据：诉求类型、程序状态与回复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，再安排剩下的工作",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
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
    "text": "依法区分程序救济和服务反馈，不以协调预定裁判，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "court.F4.5.2",
  "title": "涉诉信访衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：回复未说明法定程序渠道，登记后长期没有反馈。你准备怎么向对方说明情况？\n依据：诉求类型、程序状态与回复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "涉诉信访衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：回复未说明法定程序渠道，登记后长期没有反馈。你准备怎么向对方说明情况？\n依据：诉求类型、程序状态与回复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，回头问问是否真的解决",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "涉诉信访衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：回复未说明法定程序渠道，登记后长期没有反馈。你准备怎么向对方说明情况？\n依据：诉求类型、程序状态与回复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，回头问问是否真的解决",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域涉诉信访服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：回复未说明法定程序渠道，登记后长期没有反馈。你准备怎么向对方说明情况？\n依据：诉求类型、程序状态与回复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，回头问问是否真的解决",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国涉诉信访程序衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：回复未说明法定程序渠道，登记后长期没有反馈。你准备怎么向对方说明情况？\n依据：诉求类型、程序状态与回复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，回头问问是否真的解决",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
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
    "text": "依法区分程序救济和服务反馈，不以协调预定裁判，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "court.F4.5.3",
  "title": "涉诉信访衔接：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：回复未说明法定程序渠道，登记后长期没有反馈。工作卡在这里，等你拿主意。\n依据：诉求类型、程序状态与回复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "涉诉信访衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：回复未说明法定程序渠道，登记后长期没有反馈。工作卡在这里，等你拿主意。\n依据：诉求类型、程序状态与回复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，把双方分歧说清楚",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "涉诉信访衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：回复未说明法定程序渠道，登记后长期没有反馈。工作卡在这里，等你拿主意。\n依据：诉求类型、程序状态与回复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，把双方分歧说清楚",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域涉诉信访服务评估：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：回复未说明法定程序渠道，登记后长期没有反馈。工作卡在这里，等你拿主意。\n依据：诉求类型、程序状态与回复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，把双方分歧说清楚",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国涉诉信访程序衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：回复未说明法定程序渠道，登记后长期没有反馈。工作卡在这里，等你拿主意。\n依据：诉求类型、程序状态与回复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，把双方分歧说清楚",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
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
    "text": "依法区分程序救济和服务反馈，不以协调预定裁判，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "court.F4.5.4",
  "title": "涉诉信访衔接：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：回复未说明法定程序渠道，登记后长期没有反馈。这周还得说明情况，你准备怎么办？\n依据：诉求类型、程序状态与回复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "涉诉信访衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：回复未说明法定程序渠道，登记后长期没有反馈。这周还得说明情况，你准备怎么办？\n依据：诉求类型、程序状态与回复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，如实说明还没弄清的地方",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "涉诉信访衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：回复未说明法定程序渠道，登记后长期没有反馈。这周还得说明情况，你准备怎么办？\n依据：诉求类型、程序状态与回复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，如实说明还没弄清的地方",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域涉诉信访服务评估：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：回复未说明法定程序渠道，登记后长期没有反馈。这周还得说明情况，你准备怎么办？\n依据：诉求类型、程序状态与回复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，如实说明还没弄清的地方",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国涉诉信访程序衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：回复未说明法定程序渠道，登记后长期没有反馈。这周还得说明情况，你准备怎么办？\n依据：诉求类型、程序状态与回复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，如实说明还没弄清的地方",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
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
    "text": "依法区分程序救济和服务反馈，不以协调预定裁判，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "court.F4.5.5",
  "title": "涉诉信访衔接：现在能算办完吗",
  "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：回复未说明法定程序渠道，登记后长期没有反馈。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求类型、程序状态与回复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "涉诉信访衔接：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：回复未说明法定程序渠道，登记后长期没有反馈。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求类型、程序状态与回复记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，没做完就继续处理",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "涉诉信访衔接：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：回复未说明法定程序渠道，登记后长期没有反馈。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求类型、程序状态与回复记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，没做完就继续处理",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域涉诉信访服务评估：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：回复未说明法定程序渠道，登记后长期没有反馈。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求类型、程序状态与回复记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，没做完就继续处理",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国涉诉信访程序衔接：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：回复未说明法定程序渠道，登记后长期没有反馈。有人建议先算完成、以后再补，你会怎么选？\n依据：诉求类型、程序状态与回复记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分程序救济和服务反馈，不以协调预定裁判，没做完就继续处理",
     "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "诉求类型、程序状态与回复记录",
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
    "text": "依法区分程序救济和服务反馈，不以协调预定裁判，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复程序渠道明确的诉求类型；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "proc.F4.0.2",
  "title": "起诉证据复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：关键凭证与同步记录不一致，待核状态未注明。你准备怎么向对方说明情况？\n依据：证据目录、原始记录与鉴定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "起诉证据复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：关键凭证与同步记录不一致，待核状态未注明。你准备怎么向对方说明情况？\n依据：证据目录、原始记录与鉴定状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按法定程序核实证据，起诉等结论由有权办案组织作出，回头问问是否真的解决",
     "先复核证据链完整的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "证据目录、原始记录与鉴定状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "起诉证据复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：关键凭证与同步记录不一致，待核状态未注明。你准备怎么向对方说明情况？\n依据：证据目录、原始记录与鉴定状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按法定程序核实证据，起诉等结论由有权办案组织作出，回头问问是否真的解决",
     "先复核证据链完整的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "证据目录、原始记录与鉴定状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域检察办案质量监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：关键凭证与同步记录不一致，待核状态未注明。你准备怎么向对方说明情况？\n依据：证据目录、原始记录与鉴定状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按法定程序核实证据，起诉等结论由有权办案组织作出，回头问问是否真的解决",
     "先复核证据链完整的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "证据目录、原始记录与鉴定状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国检察证据审查规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：关键凭证与同步记录不一致，待核状态未注明。你准备怎么向对方说明情况？\n依据：证据目录、原始记录与鉴定状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "按法定程序核实证据，起诉等结论由有权办案组织作出，回头问问是否真的解决",
     "先复核证据链完整的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "证据目录、原始记录与鉴定状态",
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
    "text": "按法定程序核实证据，起诉等结论由有权办案组织作出，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核证据链完整的环节；剩下的约好谁来做、什么时候做",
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
   "line": "proc",
   "index": 0,
   "kind": 2,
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
  "id": "proc.F4.1.2",
  "title": "侦查监督衔接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监督回函只称补正，没有证明具体程序问题已纠正。你准备怎么向对方说明情况？\n依据：监督意见、补正记录与程序凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "侦查监督衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监督回函只称补正，没有证明具体程序问题已纠正。你准备怎么向对方说明情况？\n依据：监督意见、补正记录与程序凭证。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，回头问问是否真的解决",
     "先核清已有补正证明的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "侦查监督衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监督回函只称补正，没有证明具体程序问题已纠正。你准备怎么向对方说明情况？\n依据：监督意见、补正记录与程序凭证。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，回头问问是否真的解决",
     "先核清已有补正证明的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域侦查监督协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：监督回函只称补正，没有证明具体程序问题已纠正。你准备怎么向对方说明情况？\n依据：监督意见、补正记录与程序凭证。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，回头问问是否真的解决",
     "先核清已有补正证明的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国侦查监督程序规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：监督回函只称补正，没有证明具体程序问题已纠正。你准备怎么向对方说明情况？\n依据：监督意见、补正记录与程序凭证。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实实际纠正，不用协调代替侦查机关履职，回头问问是否真的解决",
     "先核清已有补正证明的环节；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "监督意见、补正记录与程序凭证",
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
    "text": "依法核实实际纠正，不用协调代替侦查机关履职，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清已有补正证明的环节；剩下的约好谁来做、什么时候做",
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
   "line": "proc",
   "index": 1,
   "kind": 2,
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
  "id": "proc.F4.2.2",
  "title": "公益诉讼线索：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：线索照片与侵害期间不一致，履职事实尚未核明。你准备怎么向对方说明情况？\n依据：线索来源、侵害记录与职责依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "公益诉讼线索：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：线索照片与侵害期间不一致，履职事实尚未核明。你准备怎么向对方说明情况？\n依据：线索来源、侵害记录与职责依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，回头问问是否真的解决",
     "先核查来源与期间清楚的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "公益诉讼线索：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：线索照片与侵害期间不一致，履职事实尚未核明。你准备怎么向对方说明情况？\n依据：线索来源、侵害记录与职责依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，回头问问是否真的解决",
     "先核查来源与期间清楚的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市公益诉讼协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：线索照片与侵害期间不一致，履职事实尚未核明。你准备怎么向对方说明情况？\n依据：线索来源、侵害记录与职责依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，回头问问是否真的解决",
     "先核查来源与期间清楚的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省公益诉讼协作规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：线索照片与侵害期间不一致，履职事实尚未核明。你准备怎么向对方说明情况？\n依据：线索来源、侵害记录与职责依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法查明公益侵害和履职情况，不为立案指标预定结论，回头问问是否真的解决",
     "先核查来源与期间清楚的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "线索来源、侵害记录与职责依据",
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
    "text": "依法查明公益侵害和履职情况，不为立案指标预定结论，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核查来源与期间清楚的线索；剩下的约好谁来做、什么时候做",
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
   "line": "proc",
   "index": 2,
   "kind": 2,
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
  "id": "proc.F4.3.2",
  "title": "羁押审查服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：审查材料未说明事实变化，沿用原评估结论。你准备怎么向对方说明情况？\n依据：案件状态、变化证据与法定条件。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "羁押审查服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：审查材料未说明事实变化，沿用原评估结论。你准备怎么向对方说明情况？\n依据：案件状态、变化证据与法定条件。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实变化和必要性，由有权检察环节提出结论，回头问问是否真的解决",
     "先复核变化与证据完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "案件状态、变化证据与法定条件",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "羁押审查服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：审查材料未说明事实变化，沿用原评估结论。你准备怎么向对方说明情况？\n依据：案件状态、变化证据与法定条件。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实变化和必要性，由有权检察环节提出结论，回头问问是否真的解决",
     "先复核变化与证据完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "案件状态、变化证据与法定条件",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域羁押审查质量评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：审查材料未说明事实变化，沿用原评估结论。你准备怎么向对方说明情况？\n依据：案件状态、变化证据与法定条件。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实变化和必要性，由有权检察环节提出结论，回头问问是否真的解决",
     "先复核变化与证据完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "案件状态、变化证据与法定条件",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国羁押必要性审查规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：审查材料未说明事实变化，沿用原评估结论。你准备怎么向对方说明情况？\n依据：案件状态、变化证据与法定条件。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实变化和必要性，由有权检察环节提出结论，回头问问是否真的解决",
     "先复核变化与证据完整的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "案件状态、变化证据与法定条件",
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
    "text": "依法核实变化和必要性，由有权检察环节提出结论，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核变化与证据完整的部分；剩下的约好谁来做、什么时候做",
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
   "line": "proc",
   "index": 3,
   "kind": 2,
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
  "id": "proc.F4.5.2",
  "title": "检察服务反馈：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈处理只看登记，实际程序答复未验证。你准备怎么向对方说明情况？\n依据：申请内容、程序状态与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "检察服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈处理只看登记，实际程序答复未验证。你准备怎么向对方说明情况？\n依据：申请内容、程序状态与答复回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，回头问问是否真的解决",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "检察服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：反馈处理只看登记，实际程序答复未验证。你准备怎么向对方说明情况？\n依据：申请内容、程序状态与答复回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，回头问问是否真的解决",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域检察服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：反馈处理只看登记，实际程序答复未验证。你准备怎么向对方说明情况？\n依据：申请内容、程序状态与答复回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，回头问问是否真的解决",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请内容、程序状态与答复回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国检察服务标准：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：反馈处理只看登记，实际程序答复未验证。你准备怎么向对方说明情况？\n依据：申请内容、程序状态与答复回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法明确程序渠道与真实结果，保持权利救济，回头问问是否真的解决",
     "先回复程序与材料明确的请求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请内容、程序状态与答复回执",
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
    "text": "依法明确程序渠道与真实结果，保持权利救济，回头问问是否真的解决",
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
   "line": "proc",
   "index": 5,
   "kind": 2,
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
  "id": "superv.F4.0.0",
  "title": "问题线索登记移送：说法对不上",
  "body": "本镇承办机构与县级主管单位送来的两份资料对不上：线索摘要把未核反映写成确定事实。这周就要答复，你准备怎么办？\n依据：反映原件、管辖依据与核实状态。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "问题线索登记移送：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：线索摘要把未核反映写成确定事实。这周就要答复，你准备怎么办？\n依据：反映原件、管辖依据与核实状态。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "问题线索核验：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：线索摘要把未核反映写成确定事实。这周就要答复，你准备怎么办？\n依据：反映原件、管辖依据与核实状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "问题线索核验：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：线索摘要把未核反映写成确定事实。这周就要答复，你准备怎么办？\n依据：反映原件、管辖依据与核实状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域纪检监察线索监督：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：线索摘要把未核反映写成确定事实。这周就要答复，你准备怎么办？\n依据：反映原件、管辖依据与核实状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央纪检监察线索管理：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：线索摘要把未核反映写成确定事实。这周就要答复，你准备怎么办？\n依据：反映原件、管辖依据与核实状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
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
    "text": "区分线索和事实，按管辖与审批程序核查",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "superv.F4.0.1",
  "title": "问题线索登记移送：先做哪一部分",
  "body": "新一轮工作要开始了，却发现：线索摘要把未核反映写成确定事实。人手只够做一部分，你打算怎么安排？\n依据：反映原件、管辖依据与核实状态。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "问题线索登记移送：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线索摘要把未核反映写成确定事实。人手只够做一部分，你打算怎么安排？\n依据：反映原件、管辖依据与核实状态。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，再安排剩下的工作",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "问题线索核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线索摘要把未核反映写成确定事实。人手只够做一部分，你打算怎么安排？\n依据：反映原件、管辖依据与核实状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，再安排剩下的工作",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "问题线索核验：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线索摘要把未核反映写成确定事实。人手只够做一部分，你打算怎么安排？\n依据：反映原件、管辖依据与核实状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，再安排剩下的工作",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域纪检监察线索监督：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线索摘要把未核反映写成确定事实。人手只够做一部分，你打算怎么安排？\n依据：反映原件、管辖依据与核实状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，再安排剩下的工作",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央纪检监察线索管理：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：线索摘要把未核反映写成确定事实。人手只够做一部分，你打算怎么安排？\n依据：反映原件、管辖依据与核实状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，再安排剩下的工作",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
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
    "text": "区分线索和事实，按管辖与审批程序核查，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "superv.F4.0.2",
  "title": "问题线索登记移送：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：线索摘要把未核反映写成确定事实。你准备怎么向对方说明情况？\n依据：反映原件、管辖依据与核实状态。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "问题线索登记移送：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：线索摘要把未核反映写成确定事实。你准备怎么向对方说明情况？\n依据：反映原件、管辖依据与核实状态。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，回头问问是否真的解决",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "问题线索核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：线索摘要把未核反映写成确定事实。你准备怎么向对方说明情况？\n依据：反映原件、管辖依据与核实状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，回头问问是否真的解决",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "问题线索核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：线索摘要把未核反映写成确定事实。你准备怎么向对方说明情况？\n依据：反映原件、管辖依据与核实状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，回头问问是否真的解决",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域纪检监察线索监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：线索摘要把未核反映写成确定事实。你准备怎么向对方说明情况？\n依据：反映原件、管辖依据与核实状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，回头问问是否真的解决",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央纪检监察线索管理：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：线索摘要把未核反映写成确定事实。你准备怎么向对方说明情况？\n依据：反映原件、管辖依据与核实状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，回头问问是否真的解决",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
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
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分线索和事实，按管辖与审批程序核查，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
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
   "line": "superv",
   "index": 0,
   "kind": 2,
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
  "id": "superv.F4.0.3",
  "title": "问题线索登记移送：双方谈不拢",
  "body": "合作双方各信一套资料，谁也说服不了谁：线索摘要把未核反映写成确定事实。工作卡在这里，等你拿主意。\n依据：反映原件、管辖依据与核实状态。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "问题线索登记移送：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线索摘要把未核反映写成确定事实。工作卡在这里，等你拿主意。\n依据：反映原件、管辖依据与核实状态。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，把双方分歧说清楚",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "问题线索核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线索摘要把未核反映写成确定事实。工作卡在这里，等你拿主意。\n依据：反映原件、管辖依据与核实状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，把双方分歧说清楚",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "问题线索核验：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线索摘要把未核反映写成确定事实。工作卡在这里，等你拿主意。\n依据：反映原件、管辖依据与核实状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，把双方分歧说清楚",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域纪检监察线索监督：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线索摘要把未核反映写成确定事实。工作卡在这里，等你拿主意。\n依据：反映原件、管辖依据与核实状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，把双方分歧说清楚",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央纪检监察线索管理：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：线索摘要把未核反映写成确定事实。工作卡在这里，等你拿主意。\n依据：反映原件、管辖依据与核实状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，把双方分歧说清楚",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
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
    "text": "区分线索和事实，按管辖与审批程序核查，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "superv.F4.0.4",
  "title": "问题线索登记移送：又查出了问题",
  "body": "本来准备沿用上次的结果，新资料却显示：线索摘要把未核反映写成确定事实。这周还得说明情况，你准备怎么办？\n依据：反映原件、管辖依据与核实状态。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "问题线索登记移送：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线索摘要把未核反映写成确定事实。这周还得说明情况，你准备怎么办？\n依据：反映原件、管辖依据与核实状态。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，如实说明还没弄清的地方",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "问题线索核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线索摘要把未核反映写成确定事实。这周还得说明情况，你准备怎么办？\n依据：反映原件、管辖依据与核实状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，如实说明还没弄清的地方",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "问题线索核验：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线索摘要把未核反映写成确定事实。这周还得说明情况，你准备怎么办？\n依据：反映原件、管辖依据与核实状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，如实说明还没弄清的地方",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省域纪检监察线索监督：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线索摘要把未核反映写成确定事实。这周还得说明情况，你准备怎么办？\n依据：反映原件、管辖依据与核实状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，如实说明还没弄清的地方",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央纪检监察线索管理：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：线索摘要把未核反映写成确定事实。这周还得说明情况，你准备怎么办？\n依据：反映原件、管辖依据与核实状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，如实说明还没弄清的地方",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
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
    "text": "区分线索和事实，按管辖与审批程序核查，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "superv.F4.0.5",
  "title": "问题线索登记移送：现在能算办完吗",
  "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：线索摘要把未核反映写成确定事实。有人建议先算完成、以后再补，你会怎么选？\n依据：反映原件、管辖依据与核实状态。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "问题线索登记移送：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：线索摘要把未核反映写成确定事实。有人建议先算完成、以后再补，你会怎么选？\n依据：反映原件、管辖依据与核实状态。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，没做完就继续处理",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "问题线索核验：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：线索摘要把未核反映写成确定事实。有人建议先算完成、以后再补，你会怎么选？\n依据：反映原件、管辖依据与核实状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，没做完就继续处理",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "问题线索核验：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：线索摘要把未核反映写成确定事实。有人建议先算完成、以后再补，你会怎么选？\n依据：反映原件、管辖依据与核实状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，没做完就继续处理",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省域纪检监察线索监督：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：线索摘要把未核反映写成确定事实。有人建议先算完成、以后再补，你会怎么选？\n依据：反映原件、管辖依据与核实状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，没做完就继续处理",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央纪检监察线索管理：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：线索摘要把未核反映写成确定事实。有人建议先算完成、以后再补，你会怎么选？\n依据：反映原件、管辖依据与核实状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "区分线索和事实，按管辖与审批程序核查，没做完就继续处理",
     "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "反映原件、管辖依据与核实状态",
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
    "text": "区分线索和事实，按管辖与审批程序核查，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清来源与管辖明确的线索；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "superv.F4.1.2",
  "title": "监督材料移交：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：证据交接时间与保管记录不一致。你准备怎么向对方说明情况？\n依据：原始证据、交接签字与保管日志。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "监督材料移交：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：证据交接时间与保管记录不一致。你准备怎么向对方说明情况？\n依据：原始证据、交接签字与保管日志。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "固定原件并依法核实链条，不为时限预定调查结论，回头问问是否真的解决",
     "先复核记录完整的证据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始证据、交接签字与保管日志",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "调查证据管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：证据交接时间与保管记录不一致。你准备怎么向对方说明情况？\n依据：原始证据、交接签字与保管日志。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "固定原件并依法核实链条，不为时限预定调查结论，回头问问是否真的解决",
     "先复核记录完整的证据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始证据、交接签字与保管日志",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "调查证据管理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：证据交接时间与保管记录不一致。你准备怎么向对方说明情况？\n依据：原始证据、交接签字与保管日志。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "固定原件并依法核实链条，不为时限预定调查结论，回头问问是否真的解决",
     "先复核记录完整的证据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始证据、交接签字与保管日志",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域调查证据质量复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：证据交接时间与保管记录不一致。你准备怎么向对方说明情况？\n依据：原始证据、交接签字与保管日志。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "固定原件并依法核实链条，不为时限预定调查结论，回头问问是否真的解决",
     "先复核记录完整的证据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始证据、交接签字与保管日志",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央调查证据管理规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：证据交接时间与保管记录不一致。你准备怎么向对方说明情况？\n依据：原始证据、交接签字与保管日志。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "固定原件并依法核实链条，不为时限预定调查结论，回头问问是否真的解决",
     "先复核记录完整的证据；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "原始证据、交接签字与保管日志",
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
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "固定原件并依法核实链条，不为时限预定调查结论，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核记录完整的证据；剩下的约好谁来做、什么时候做",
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
   "line": "superv",
   "index": 1,
   "kind": 2,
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
  "id": "superv.F4.3.2",
  "title": "整改监督反馈：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：收文与发文被当成整改，原风险仍未验证。你准备怎么向对方说明情况？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "整改监督反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：收文与发文被当成整改，原风险仍未验证。你准备怎么向对方说明情况？\n依据：建议问题、整改证据与职责边界。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，回头问问是否真的解决",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "监察建议落实：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：收文与发文被当成整改，原风险仍未验证。你准备怎么向对方说明情况？\n依据：建议问题、整改证据与职责边界。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，回头问问是否真的解决",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "监察建议落实：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：收文与发文被当成整改，原风险仍未验证。你准备怎么向对方说明情况？\n依据：建议问题、整改证据与职责边界。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，回头问问是否真的解决",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域监察建议监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：收文与发文被当成整改，原风险仍未验证。你准备怎么向对方说明情况？\n依据：建议问题、整改证据与职责边界。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，回头问问是否真的解决",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "建议问题、整改证据与职责边界",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央监察建议制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：收文与发文被当成整改，原风险仍未验证。你准备怎么向对方说明情况？\n依据：建议问题、整改证据与职责边界。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核实实际效果，建议不代替驻在机关业务决定，回头问问是否真的解决",
     "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "建议问题、整改证据与职责边界",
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
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "核实实际效果，建议不代替驻在机关业务决定，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核有真实整改证据的事项；剩下的约好谁来做、什么时候做",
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
   "line": "superv",
   "index": 3,
   "kind": 2,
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
  "id": "superv.F4.4.2",
  "title": "廉政风险排查：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监督任务与业务审批混在一份清单，权责边界不清。你准备怎么向对方说明情况？\n依据：派驻职责、审批权限与任务记录。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "廉政风险排查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监督任务与业务审批混在一份清单，权责边界不清。你准备怎么向对方说明情况？\n依据：派驻职责、审批权限与任务记录。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，回头问问是否真的解决",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "派驻监督衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监督任务与业务审批混在一份清单，权责边界不清。你准备怎么向对方说明情况？\n依据：派驻职责、审批权限与任务记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，回头问问是否真的解决",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "派驻监督衔接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：监督任务与业务审批混在一份清单，权责边界不清。你准备怎么向对方说明情况？\n依据：派驻职责、审批权限与任务记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，回头问问是否真的解决",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域派驻监督协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：监督任务与业务审批混在一份清单，权责边界不清。你准备怎么向对方说明情况？\n依据：派驻职责、审批权限与任务记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，回头问问是否真的解决",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央派驻监督机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：监督任务与业务审批混在一份清单，权责边界不清。你准备怎么向对方说明情况？\n依据：派驻职责、审批权限与任务记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "分开监督和业务，线索依管辖处理，回头问问是否真的解决",
     "先核清职责明确的监督事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "派驻职责、审批权限与任务记录",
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
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "分开监督和业务，线索依管辖处理，回头问问是否真的解决",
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
   "line": "superv",
   "index": 4,
   "kind": 2,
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
  "id": "superv.F4.5.2",
  "title": "监督资料保管：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移交清单与实际保管状态不符。你准备怎么向对方说明情况？\n依据：财物清单、保管记录与处理依据。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "监督资料保管：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移交清单与实际保管状态不符。你准备怎么向对方说明情况？\n依据：财物清单、保管记录与处理依据。\n边界：超出本镇职责，报县级主管机关。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，回头问问是否真的解决",
     "先核清编号与去向完整的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "涉案财物复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移交清单与实际保管状态不符。你准备怎么向对方说明情况？\n依据：财物清单、保管记录与处理依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，回头问问是否真的解决",
     "先核清编号与去向完整的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "涉案财物复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：移交清单与实际保管状态不符。你准备怎么向对方说明情况？\n依据：财物清单、保管记录与处理依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，回头问问是否真的解决",
     "先核清编号与去向完整的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域纪检监察财物监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：移交清单与实际保管状态不符。你准备怎么向对方说明情况？\n依据：财物清单、保管记录与处理依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，回头问问是否真的解决",
     "先核清编号与去向完整的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "财物清单、保管记录与处理依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央涉案财物管理规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：移交清单与实际保管状态不符。你准备怎么向对方说明情况？\n依据：财物清单、保管记录与处理依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法核实去向与程序，保留权利和责任记录，回头问问是否真的解决",
     "先核清编号与去向完整的财物；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "财物清单、保管记录与处理依据",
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
  "cluster": "justice",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "依法核实去向与程序，保留权利和责任记录，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清编号与去向完整的财物；剩下的约好谁来做、什么时候做",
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
   "line": "superv",
   "index": 5,
   "kind": 2,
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
  "id": "party-lead.F4.0.2",
  "title": "委员会重大事项履责：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：议题未呈现专业意见和重大风险，讨论材料片面。你准备怎么向对方说明情况？\n依据：议题原件、专业意见与责任分工。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "委员会重大事项履责：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：议题未呈现专业意见和重大风险，讨论材料片面。你准备怎么向对方说明情况？\n依据：议题原件、专业意见与责任分工。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，回头问问是否真的解决",
     "先研究事实和权限明确的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "委员会重大事项履责：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：议题未呈现专业意见和重大风险，讨论材料片面。你准备怎么向对方说明情况？\n依据：议题原件、专业意见与责任分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，回头问问是否真的解决",
     "先研究事实和权限明确的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "委员会重大事项履责：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：议题未呈现专业意见和重大风险，讨论材料片面。你准备怎么向对方说明情况？\n依据：议题原件、专业意见与责任分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，回头问问是否真的解决",
     "先研究事实和权限明确的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级委员会重大事项统筹：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：议题未呈现专业意见和重大风险，讨论材料片面。你准备怎么向对方说明情况？\n依据：议题原件、专业意见与责任分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，回头问问是否真的解决",
     "先研究事实和权限明确的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央重大事项议事服务：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：议题未呈现专业意见和重大风险，讨论材料片面。你准备怎么向对方说明情况？\n依据：议题原件、专业意见与责任分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，回头问问是否真的解决",
     "先研究事实和权限明确的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "议题原件、专业意见与责任分工",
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
    "text": "完整研究事实与风险，专业审批和个案处理仍由有权机关，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究事实和权限明确的部分；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "party-lead.F4.1.2",
  "title": "干部任用程序：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：考察材料遗漏待核问题，意见尚未完成核实。你准备怎么向对方说明情况？\n依据：考察记录、资格条件与核实材料。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "干部任用程序：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：考察材料遗漏待核问题，意见尚未完成核实。你准备怎么向对方说明情况？\n依据：考察记录、资格条件与核实材料。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按组织程序核实，完整记录各方意见，不凭私人招呼改程序，回头问问是否真的解决",
     "先研究资格与考察齐备的人选；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "考察记录、资格条件与核实材料",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "干部任用程序：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：考察材料遗漏待核问题，意见尚未完成核实。你准备怎么向对方说明情况？\n依据：考察记录、资格条件与核实材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按组织程序核实，完整记录各方意见，不凭私人招呼改程序，回头问问是否真的解决",
     "先研究资格与考察齐备的人选；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "考察记录、资格条件与核实材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "干部任用程序：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：考察材料遗漏待核问题，意见尚未完成核实。你准备怎么向对方说明情况？\n依据：考察记录、资格条件与核实材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按组织程序核实，完整记录各方意见，不凭私人招呼改程序，回头问问是否真的解决",
     "先研究资格与考察齐备的人选；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "考察记录、资格条件与核实材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级干部任用议事：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：考察材料遗漏待核问题，意见尚未完成核实。你准备怎么向对方说明情况？\n依据：考察记录、资格条件与核实材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按组织程序核实，完整记录各方意见，不凭私人招呼改程序，回头问问是否真的解决",
     "先研究资格与考察齐备的人选；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "考察记录、资格条件与核实材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央干部任用议事：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：考察材料遗漏待核问题，意见尚未完成核实。你准备怎么向对方说明情况？\n依据：考察记录、资格条件与核实材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按组织程序核实，完整记录各方意见，不凭私人招呼改程序，回头问问是否真的解决",
     "先研究资格与考察齐备的人选；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "考察记录、资格条件与核实材料",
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
    "text": "按组织程序核实，完整记录各方意见，不凭私人招呼改程序，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究资格与考察齐备的人选；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "party-lead.F4.2.2",
  "title": "决策落实监督：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：部署数量被当成实际落实效果。你准备怎么向对方说明情况？\n依据：决策清单、责任回报与效果证据。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "决策落实监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：部署数量被当成实际落实效果。你准备怎么向对方说明情况？\n依据：决策清单、责任回报与效果证据。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，回头问问是否真的解决",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "决策落实监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：部署数量被当成实际落实效果。你准备怎么向对方说明情况？\n依据：决策清单、责任回报与效果证据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，回头问问是否真的解决",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "决策落实监督：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：部署数量被当成实际落实效果。你准备怎么向对方说明情况？\n依据：决策清单、责任回报与效果证据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，回头问问是否真的解决",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级委员会决策评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：部署数量被当成实际落实效果。你准备怎么向对方说明情况？\n依据：决策清单、责任回报与效果证据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，回头问问是否真的解决",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策清单、责任回报与效果证据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央重大决策执行评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：部署数量被当成实际落实效果。你准备怎么向对方说明情况？\n依据：决策清单、责任回报与效果证据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按真实效果评估落实，要求责任方依法纠正，回头问问是否真的解决",
     "先复核证据完整的重点任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "决策清单、责任回报与效果证据",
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
    "text": "按真实效果评估落实，要求责任方依法纠正，回头问问是否真的解决",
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
   "index": 2,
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
  "id": "party-lead.F4.3.2",
  "title": "跨机关职责统筹：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协调纪要要求专业机关接受预设结论。你准备怎么向对方说明情况？\n依据：法定职责、协调议题与原始意见。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "跨机关职责统筹：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协调纪要要求专业机关接受预设结论。你准备怎么向对方说明情况？\n依据：法定职责、协调议题与原始意见。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，回头问问是否真的解决",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "跨机关职责统筹：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协调纪要要求专业机关接受预设结论。你准备怎么向对方说明情况？\n依据：法定职责、协调议题与原始意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，回头问问是否真的解决",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "跨机关职责统筹：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协调纪要要求专业机关接受预设结论。你准备怎么向对方说明情况？\n依据：法定职责、协调议题与原始意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，回头问问是否真的解决",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级跨机关协调：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：协调纪要要求专业机关接受预设结论。你准备怎么向对方说明情况？\n依据：法定职责、协调议题与原始意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，回头问问是否真的解决",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "法定职责、协调议题与原始意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央跨部门政策协调：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：协调纪要要求专业机关接受预设结论。你准备怎么向对方说明情况？\n依据：法定职责、协调议题与原始意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "明确协调边界，不代替执法、司法和监察机关作具体结论，回头问问是否真的解决",
     "先协调不涉及实体结论的接口；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "法定职责、协调议题与原始意见",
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
    "text": "明确协调边界，不代替执法、司法和监察机关作具体结论，回头问问是否真的解决",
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
   "index": 3,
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
  "id": "party-lead.F4.5.2",
  "title": "风险信息研判：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：初步线索被写成确定风险，核实来源未说明。你准备怎么向对方说明情况？\n依据：信息来源、专业评估与核实状态。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "风险信息研判：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：初步线索被写成确定风险，核实来源未说明。你准备怎么向对方说明情况？\n依据：信息来源、专业评估与核实状态。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，回头问问是否真的解决",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "county": {
    "title": "风险信息研判：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：初步线索被写成确定风险，核实来源未说明。你准备怎么向对方说明情况？\n依据：信息来源、专业评估与核实状态。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，回头问问是否真的解决",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "风险信息研判：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：初步线索被写成确定风险，核实来源未说明。你准备怎么向对方说明情况？\n依据：信息来源、专业评估与核实状态。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，回头问问是否真的解决",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级重大风险会商：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：初步线索被写成确定风险，核实来源未说明。你准备怎么向对方说明情况？\n依据：信息来源、专业评估与核实状态。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，回头问问是否真的解决",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "信息来源、专业评估与核实状态",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央重大风险研判：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：初步线索被写成确定风险，核实来源未说明。你准备怎么向对方说明情况？\n依据：信息来源、专业评估与核实状态。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分线索和事实，按职责组织研判与依法反馈，回头问问是否真的解决",
     "先研判来源与证据完整的风险；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "信息来源、专业评估与核实状态",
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
    "text": "区分线索和事实，按职责组织研判与依法反馈，回头问问是否真的解决",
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
   "index": 5,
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
  "id": "duty-personnel.F4.0.2",
  "title": "机关人事档案核验：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：档案版本与正式任职记录不一致。你准备怎么向对方说明情况？\n依据：任职文书、档案目录与更正凭证。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "机关人事档案核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：档案版本与正式任职记录不一致。你准备怎么向对方说明情况？\n依据：任职文书、档案目录与更正凭证。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关人事记录，任免与待遇须按相应权限报审，回头问问是否真的解决",
     "先校正有正式依据的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职文书、档案目录与更正凭证",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "county": {
    "title": "机关人事档案核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：档案版本与正式任职记录不一致。你准备怎么向对方说明情况？\n依据：任职文书、档案目录与更正凭证。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关人事记录，任免与待遇须按相应权限报审，回头问问是否真的解决",
     "先校正有正式依据的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职文书、档案目录与更正凭证",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "city": {
    "title": "机关人事档案核验：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：档案版本与正式任职记录不一致。你准备怎么向对方说明情况？\n依据：任职文书、档案目录与更正凭证。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关人事记录，任免与待遇须按相应权限报审，回头问问是否真的解决",
     "先校正有正式依据的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职文书、档案目录与更正凭证",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关人事档案核验：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：档案版本与正式任职记录不一致。你准备怎么向对方说明情况？\n依据：任职文书、档案目录与更正凭证。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关人事记录，任免与待遇须按相应权限报审，回头问问是否真的解决",
     "先校正有正式依据的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职文书、档案目录与更正凭证",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关人事档案核验：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：档案版本与正式任职记录不一致。你准备怎么向对方说明情况？\n依据：任职文书、档案目录与更正凭证。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关人事记录，任免与待遇须按相应权限报审，回头问问是否真的解决",
     "先校正有正式依据的记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任职文书、档案目录与更正凭证",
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
    "text": "核清本机关人事记录，任免与待遇须按相应权限报审，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先校正有正式依据的记录；剩下的约好谁来做、什么时候做",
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
   "line": "duty-personnel",
   "index": 0,
   "kind": 2,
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
  "id": "duty-personnel.F4.2.2",
  "title": "机关岗位交接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：交接清单未明确未完成任务与接手责任。你准备怎么向对方说明情况？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "机关岗位交接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：交接清单未明确未完成任务与接手责任。你准备怎么向对方说明情况？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，回头问问是否真的解决",
     "先交接期限与责任明确的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "county": {
    "title": "机关岗位交接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：交接清单未明确未完成任务与接手责任。你准备怎么向对方说明情况？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，回头问问是否真的解决",
     "先交接期限与责任明确的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "city": {
    "title": "机关岗位交接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：交接清单未明确未完成任务与接手责任。你准备怎么向对方说明情况？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，回头问问是否真的解决",
     "先交接期限与责任明确的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关岗位交接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：交接清单未明确未完成任务与接手责任。你准备怎么向对方说明情况？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，回头问问是否真的解决",
     "先交接期限与责任明确的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任务原件、办理状态与交接签字",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关岗位交接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：交接清单未明确未完成任务与接手责任。你准备怎么向对方说明情况？\n依据：任务原件、办理状态与交接签字。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关接续责任，不替代业务单位作决定，回头问问是否真的解决",
     "先交接期限与责任明确的任务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "任务原件、办理状态与交接签字",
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
    "text": "核清本机关接续责任，不替代业务单位作决定，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先交接期限与责任明确的任务；剩下的约好谁来做、什么时候做",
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
   "line": "duty-personnel",
   "index": 2,
   "kind": 2,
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
  "id": "duty-personnel.F4.3.2",
  "title": "机关考核复核：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：评价摘要遗漏待核事实和不同意见。你准备怎么向对方说明情况？\n依据：考核规则、履职记录与原始意见。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "机关考核复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：评价摘要遗漏待核事实和不同意见。你准备怎么向对方说明情况？\n依据：考核规则、履职记录与原始意见。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "完整提出复核意见，结果按有权机关程序核定，回头问问是否真的解决",
     "先复核依据完整的评价事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "考核规则、履职记录与原始意见",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "county": {
    "title": "机关考核复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：评价摘要遗漏待核事实和不同意见。你准备怎么向对方说明情况？\n依据：考核规则、履职记录与原始意见。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "完整提出复核意见，结果按有权机关程序核定，回头问问是否真的解决",
     "先复核依据完整的评价事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "考核规则、履职记录与原始意见",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "city": {
    "title": "机关考核复核：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：评价摘要遗漏待核事实和不同意见。你准备怎么向对方说明情况？\n依据：考核规则、履职记录与原始意见。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "完整提出复核意见，结果按有权机关程序核定，回头问问是否真的解决",
     "先复核依据完整的评价事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "考核规则、履职记录与原始意见",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关考核复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：评价摘要遗漏待核事实和不同意见。你准备怎么向对方说明情况？\n依据：考核规则、履职记录与原始意见。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "完整提出复核意见，结果按有权机关程序核定，回头问问是否真的解决",
     "先复核依据完整的评价事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "考核规则、履职记录与原始意见",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关考核复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：评价摘要遗漏待核事实和不同意见。你准备怎么向对方说明情况？\n依据：考核规则、履职记录与原始意见。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "完整提出复核意见，结果按有权机关程序核定，回头问问是否真的解决",
     "先复核依据完整的评价事项；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "考核规则、履职记录与原始意见",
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
    "text": "完整提出复核意见，结果按有权机关程序核定，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核依据完整的评价事项；剩下的约好谁来做、什么时候做",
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
   "line": "duty-personnel",
   "index": 3,
   "kind": 2,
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
  "id": "duty-personnel.F4.4.2",
  "title": "机关待遇服务：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：待遇期间与任职生效日不一致。你准备怎么向对方说明情况？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "机关待遇服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：待遇期间与任职生效日不一致。你准备怎么向对方说明情况？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，回头问问是否真的解决",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "county": {
    "title": "机关待遇服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：待遇期间与任职生效日不一致。你准备怎么向对方说明情况？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，回头问问是否真的解决",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "city": {
    "title": "机关待遇服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：待遇期间与任职生效日不一致。你准备怎么向对方说明情况？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，回头问问是否真的解决",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关待遇服务：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：待遇期间与任职生效日不一致。你准备怎么向对方说明情况？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，回头问问是否真的解决",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关待遇服务：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：待遇期间与任职生效日不一致。你准备怎么向对方说明情况？\n依据：待遇规定、任职日期与服务记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按规定核清期间与服务责任，不擅自改变待遇，回头问问是否真的解决",
     "先核验期间与依据一致的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "待遇规定、任职日期与服务记录",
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
    "text": "按规定核清期间与服务责任，不擅自改变待遇，回头问问是否真的解决",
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
   "line": "duty-personnel",
   "index": 4,
   "kind": 2,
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
  "id": "duty-personnel.F4.5.2",
  "title": "机关人事数据权限：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：共享名单包含与接收用途无关的个人字段。你准备怎么向对方说明情况？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "机关人事数据权限：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：共享名单包含与接收用途无关的个人字段。你准备怎么向对方说明情况？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，回头问问是否真的解决",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "county": {
    "title": "机关人事数据权限：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：共享名单包含与接收用途无关的个人字段。你准备怎么向对方说明情况？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，回头问问是否真的解决",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "city": {
    "title": "机关人事数据权限：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：共享名单包含与接收用途无关的个人字段。你准备怎么向对方说明情况？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，回头问问是否真的解决",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关人事数据权限：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：共享名单包含与接收用途无关的个人字段。你准备怎么向对方说明情况？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，回头问问是否真的解决",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "用途依据、字段目录与授权记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关人事数据权限：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：共享名单包含与接收用途无关的个人字段。你准备怎么向对方说明情况？\n依据：用途依据、字段目录与授权记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按必要范围提供本机关资料，保留授权与审计，回头问问是否真的解决",
     "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "用途依据、字段目录与授权记录",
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
    "text": "按必要范围提供本机关资料，保留授权与审计，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先提供用途和权限明确的汇总；剩下的约好谁来做、什么时候做",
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
   "line": "duty-personnel",
   "index": 5,
   "kind": 2,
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
  "id": "duty-office.F4.0.2",
  "title": "机关文电签收：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发送日志没有实际接收回执。你准备怎么向对方说明情况？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "机关文电签收：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发送日志没有实际接收回执。你准备怎么向对方说明情况？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，回头问问是否真的解决",
     "先补足时间敏感的签收；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "county": {
    "title": "机关文电签收：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发送日志没有实际接收回执。你准备怎么向对方说明情况？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，回头问问是否真的解决",
     "先补足时间敏感的签收；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "city": {
    "title": "机关文电签收：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：发送日志没有实际接收回执。你准备怎么向对方说明情况？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，回头问问是否真的解决",
     "先补足时间敏感的签收；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关文电签收：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：发送日志没有实际接收回执。你准备怎么向对方说明情况？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，回头问问是否真的解决",
     "先补足时间敏感的签收；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发文目录、传输日志与签收记录",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关文电签收：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：发送日志没有实际接收回执。你准备怎么向对方说明情况？\n依据：发文目录、传输日志与签收记录。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清本机关送达与备援，不以发送替代签收，回头问问是否真的解决",
     "先补足时间敏感的签收；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "发文目录、传输日志与签收记录",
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
    "text": "核清本机关送达与备援，不以发送替代签收，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先补足时间敏感的签收；剩下的约好谁来做、什么时候做",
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
   "index": 0,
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
  "id": "duty-office.F4.1.2",
  "title": "机关档案交接：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：电子目录有记录但原卷缺失。你准备怎么向对方说明情况？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "机关档案交接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：电子目录有记录但原卷缺失。你准备怎么向对方说明情况？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，回头问问是否真的解决",
     "先接收原件和目录吻合的卷宗；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "county": {
    "title": "机关档案交接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：电子目录有记录但原卷缺失。你准备怎么向对方说明情况？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，回头问问是否真的解决",
     "先接收原件和目录吻合的卷宗；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "city": {
    "title": "机关档案交接：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：电子目录有记录但原卷缺失。你准备怎么向对方说明情况？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，回头问问是否真的解决",
     "先接收原件和目录吻合的卷宗；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关档案交接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：电子目录有记录但原卷缺失。你准备怎么向对方说明情况？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，回头问问是否真的解决",
     "先接收原件和目录吻合的卷宗；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关档案交接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：电子目录有记录但原卷缺失。你准备怎么向对方说明情况？\n依据：档案目录、调阅记录与移交清单。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "追索缺卷并分项签收，不凭目录确认收到原件，回头问问是否真的解决",
     "先接收原件和目录吻合的卷宗；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "档案目录、调阅记录与移交清单",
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
    "text": "追索缺卷并分项签收，不凭目录确认收到原件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先接收原件和目录吻合的卷宗；剩下的约好谁来做、什么时候做",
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
   "index": 1,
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
  "id": "duty-office.F4.4.2",
  "title": "机关服务反馈：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务工单关闭后问题仍未解决。你准备怎么向对方说明情况？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "机关服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务工单关闭后问题仍未解决。你准备怎么向对方说明情况？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，回头问问是否真的解决",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "county": {
    "title": "机关服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务工单关闭后问题仍未解决。你准备怎么向对方说明情况？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，回头问问是否真的解决",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "city": {
    "title": "机关服务反馈：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：服务工单关闭后问题仍未解决。你准备怎么向对方说明情况？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，回头问问是否真的解决",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关服务反馈：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务工单关闭后问题仍未解决。你准备怎么向对方说明情况？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，回头问问是否真的解决",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关服务反馈：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：服务工单关闭后问题仍未解决。你准备怎么向对方说明情况？\n依据：服务合同、工单记录与使用反馈。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核验真实履行，明确保障单位的纠正与复查责任，回头问问是否真的解决",
     "先修复已经确认的关键服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "服务合同、工单记录与使用反馈",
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
    "text": "核验真实履行，明确保障单位的纠正与复查责任，回头问问是否真的解决",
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
   "index": 4,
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
  "id": "duty-office.F4.5.2",
  "title": "机关信息公开审查：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公开件带有超出公开范围的个人信息。你准备怎么向对方说明情况？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "机关信息公开审查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公开件带有超出公开范围的个人信息。你准备怎么向对方说明情况？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，回头问问是否真的解决",
     "先发布范围与依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "county": {
    "title": "机关信息公开审查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公开件带有超出公开范围的个人信息。你准备怎么向对方说明情况？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，回头问问是否真的解决",
     "先发布范围与依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "city": {
    "title": "机关信息公开审查：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公开件带有超出公开范围的个人信息。你准备怎么向对方说明情况？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，回头问问是否真的解决",
     "先发布范围与依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关信息公开审查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：公开件带有超出公开范围的个人信息。你准备怎么向对方说明情况？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，回头问问是否真的解决",
     "先发布范围与依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关信息公开审查：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：公开件带有超出公开范围的个人信息。你准备怎么向对方说明情况？\n依据：公开依据、版本资料与敏感字段。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "按本机关公开权限审查，不扩大对外发布范围，回头问问是否真的解决",
     "先发布范围与依据明确的内容；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "公开依据、版本资料与敏感字段",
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
    "text": "按本机关公开权限审查，不扩大对外发布范围，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发布范围与依据明确的内容；剩下的约好谁来做、什么时候做",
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
   "index": 5,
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
  "id": "dev.FN.competition",
  "title": "市场经营者竞争投诉：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：平台给多家商户发出停止跨平台销售的通知，商户反映合同与实际约束不一致。你准备怎么向对方说明情况？\n依据：合同条款、自主经营记录、投诉回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "市场经营者竞争投诉：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：平台给多家商户发出停止跨平台销售的通知，商户反映合同与实际约束不一致。你准备怎么向对方说明情况？\n依据：合同条款、自主经营记录、投诉回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核清实际限制与管辖后依法处理或移送，保全异议和申辩材料，回头问问是否真的解决",
     "先确认有原始通知和完整合同的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "合同条款、自主经营记录、投诉回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "市场经营者竞争投诉：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：平台给多家商户发出停止跨平台销售的通知，商户反映合同与实际约束不一致。你准备怎么向对方说明情况？\n依据：合同条款、自主经营记录、投诉回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核清实际限制与管辖后依法处理或移送，保全异议和申辩材料，回头问问是否真的解决",
     "先确认有原始通知和完整合同的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "合同条款、自主经营记录、投诉回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域市场竞争线索协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：平台给多家商户发出停止跨平台销售的通知，商户反映合同与实际约束不一致。你准备怎么向对方说明情况？\n依据：合同条款、自主经营记录、投诉回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核清实际限制与管辖后依法处理或移送，保全异议和申辩材料，回头问问是否真的解决",
     "先确认有原始通知和完整合同的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "合同条款、自主经营记录、投诉回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国反垄断执法协调：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：平台给多家商户发出停止跨平台销售的通知，商户反映合同与实际约束不一致。你准备怎么向对方说明情况？\n依据：合同条款、自主经营记录、投诉回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核清实际限制与管辖后依法处理或移送，保全异议和申辩材料，回头问问是否真的解决",
     "先确认有原始通知和完整合同的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "合同条款、自主经营记录、投诉回执",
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
    "text": "核清实际限制与管辖后依法处理或移送，保全异议和申辩材料，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先确认有原始通知和完整合同的线索；剩下的约好谁来做、什么时候做",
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
   "functionKey": "dev.competition",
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
  "id": "edu.FN.student-employment",
  "title": "毕业生实习就业帮扶：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：高校把已推荐岗位当成已就业，部分实习的保障和转正条件没有说明。你准备怎么向对方说明情况？\n依据：推荐记录、实际入职证明、实习权益协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "毕业生实习就业帮扶：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：高校把已推荐岗位当成已就业，部分实习的保障和转正条件没有说明。你准备怎么向对方说明情况？\n依据：推荐记录、实际入职证明、实习权益协议。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分别公布推荐和入职进度，协调补齐实习保障及后续帮扶，回头问问是否真的解决",
     "先回访尚无入职回执的困难学生；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "推荐记录、实际入职证明、实习权益协议",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "毕业生实习就业帮扶：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：高校把已推荐岗位当成已就业，部分实习的保障和转正条件没有说明。你准备怎么向对方说明情况？\n依据：推荐记录、实际入职证明、实习权益协议。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分别公布推荐和入职进度，协调补齐实习保障及后续帮扶，回头问问是否真的解决",
     "先回访尚无入职回执的困难学生；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "推荐记录、实际入职证明、实习权益协议",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域青年学生就业服务：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：高校把已推荐岗位当成已就业，部分实习的保障和转正条件没有说明。你准备怎么向对方说明情况？\n依据：推荐记录、实际入职证明、实习权益协议。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分别公布推荐和入职进度，协调补齐实习保障及后续帮扶，回头问问是否真的解决",
     "先回访尚无入职回执的困难学生；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "推荐记录、实际入职证明、实习权益协议",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国青年就业创业服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：高校把已推荐岗位当成已就业，部分实习的保障和转正条件没有说明。你准备怎么向对方说明情况？\n依据：推荐记录、实际入职证明、实习权益协议。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分别公布推荐和入职进度，协调补齐实习保障及后续帮扶，回头问问是否真的解决",
     "先回访尚无入职回执的困难学生；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "推荐记录、实际入职证明、实习权益协议",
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
    "text": "分别公布推荐和入职进度，协调补齐实习保障及后续帮扶，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访尚无入职回执的困难学生；剩下的约好谁来做、什么时候做",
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
   "functionKey": "edu.student-employment",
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
  "id": "health.FN.reproductive-support",
  "title": "生殖健康咨询和家庭帮扶：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：咨询转介系统把匿名服务记录当成已实名登记，部分家庭实际收不到后续帮助。你准备怎么向对方说明情况？\n依据：同意记录、转介回执、服务可达性反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "生殖健康咨询和家庭帮扶：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：咨询转介系统把匿名服务记录当成已实名登记，部分家庭实际收不到后续帮助。你准备怎么向对方说明情况？\n依据：同意记录、转介回执、服务可达性反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "按最小必要保留服务信息，恢复可自愿使用的咨询和帮扶渠道，回头问问是否真的解决",
     "先续接已经确认接受服务的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "同意记录、转介回执、服务可达性反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "生殖健康咨询和家庭帮扶：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：咨询转介系统把匿名服务记录当成已实名登记，部分家庭实际收不到后续帮助。你准备怎么向对方说明情况？\n依据：同意记录、转介回执、服务可达性反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "按最小必要保留服务信息，恢复可自愿使用的咨询和帮扶渠道，回头问问是否真的解决",
     "先续接已经确认接受服务的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "同意记录、转介回执、服务可达性反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域生育支持服务：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：咨询转介系统把匿名服务记录当成已实名登记，部分家庭实际收不到后续帮助。你准备怎么向对方说明情况？\n依据：同意记录、转介回执、服务可达性反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "按最小必要保留服务信息，恢复可自愿使用的咨询和帮扶渠道，回头问问是否真的解决",
     "先续接已经确认接受服务的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "同意记录、转介回执、服务可达性反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国生育服务与家庭帮扶制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：咨询转介系统把匿名服务记录当成已实名登记，部分家庭实际收不到后续帮助。你准备怎么向对方说明情况？\n依据：同意记录、转介回执、服务可达性反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "按最小必要保留服务信息，恢复可自愿使用的咨询和帮扶渠道，回头问问是否真的解决",
     "先续接已经确认接受服务的紧迫需求；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "同意记录、转介回执、服务可达性反馈",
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
    "text": "按最小必要保留服务信息，恢复可自愿使用的咨询和帮扶渠道，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先续接已经确认接受服务的紧迫需求；剩下的约好谁来做、什么时候做",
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
   "functionKey": "health.reproductive-support",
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
  "id": "fsr.FN.insurance",
  "title": "全国保险理赔与金融消费者保护复核：事情还没解决",
  "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：养老保险产品的宣传页未列出退保扣减条件，批量回复只重复销售口径。你准备怎么向对方说明情况？\n依据：保险合同、销售告知、理赔与申诉记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
  "source": "people",
  "bandScenes": {
   "central": {
    "title": "全国保险理赔与金融消费者保护复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：养老保险产品的宣传页未列出退保扣减条件，批量回复只重复销售口径。你准备怎么向对方说明情况？\n依据：保险合同、销售告知、理赔与申诉记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对合同依据及真实告知，要求机构分别处理已受理和有争议的诉求，回头问问是否真的解决",
     "先复核投诉材料完整的理赔回复；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "保险合同、销售告知、理赔与申诉记录",
    "band": "central",
    "sceneScale": "national",
    "targetBands": [
     "province"
    ],
    "source": "people"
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
    "text": "核对合同依据及真实告知，要求机构分别处理已受理和有争议的诉求，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先复核投诉材料完整的理赔回复；剩下的约好谁来做、什么时候做",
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
   "functionKey": "fsr.insurance",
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
  "id": "mca.FN.marriage",
  "title": "婚姻登记材料纠错：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：预约系统把有异议的历史登记和新申请合在同一记录，窗口的书面答复没有分清事项。你准备怎么向对方说明情况？\n依据：受理记录、历史档案、纠错依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "婚姻登记材料纠错：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：预约系统把有异议的历史登记和新申请合在同一记录，窗口的书面答复没有分清事项。你准备怎么向对方说明情况？\n依据：受理记录、历史档案、纠错依据。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分立申请和异议，按有权登记机关程序核实并告知救济渠道，回头问问是否真的解决",
     "先处理身份和历史档案均已核清的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理记录、历史档案、纠错依据",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "婚姻登记材料纠错：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：预约系统把有异议的历史登记和新申请合在同一记录，窗口的书面答复没有分清事项。你准备怎么向对方说明情况？\n依据：受理记录、历史档案、纠错依据。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分立申请和异议，按有权登记机关程序核实并告知救济渠道，回头问问是否真的解决",
     "先处理身份和历史档案均已核清的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理记录、历史档案、纠错依据",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域婚姻收养信息协同：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：预约系统把有异议的历史登记和新申请合在同一记录，窗口的书面答复没有分清事项。你准备怎么向对方说明情况？\n依据：受理记录、历史档案、纠错依据。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分立申请和异议，按有权登记机关程序核实并告知救济渠道，回头问问是否真的解决",
     "先处理身份和历史档案均已核清的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理记录、历史档案、纠错依据",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国婚姻收养登记服务规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：预约系统把有异议的历史登记和新申请合在同一记录，窗口的书面答复没有分清事项。你准备怎么向对方说明情况？\n依据：受理记录、历史档案、纠错依据。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分立申请和异议，按有权登记机关程序核实并告知救济渠道，回头问问是否真的解决",
     "先处理身份和历史档案均已核清的申请；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "受理记录、历史档案、纠错依据",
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
    "text": "分立申请和异议，按有权登记机关程序核实并告知救济渠道，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理身份和历史档案均已核清的申请；剩下的约好谁来做、什么时候做",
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
   "functionKey": "mca.marriage",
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
  "id": "mca.FN.women-family",
  "title": "妇女儿童家庭服务转介：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：困难家庭因无法在工作时段到场错过支持，绩效报告却将两次电话通知算成完整服务。你准备怎么向对方说明情况？\n依据：接收登记、知情同意、家庭实际服务回访。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "妇女儿童家庭服务转介：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：困难家庭因无法在工作时段到场错过支持，绩效报告却将两次电话通知算成完整服务。你准备怎么向对方说明情况？\n依据：接收登记、知情同意、家庭实际服务回访。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分权益求助与自愿家庭服务，核对实际到达率并安排可及的求助窗口，回头问问是否真的解决",
     "先安排已同意且需求紧迫家庭的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接收登记、知情同意、家庭实际服务回访",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "妇女儿童家庭服务转介：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：困难家庭因无法在工作时段到场错过支持，绩效报告却将两次电话通知算成完整服务。你准备怎么向对方说明情况？\n依据：接收登记、知情同意、家庭实际服务回访。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分权益求助与自愿家庭服务，核对实际到达率并安排可及的求助窗口，回头问问是否真的解决",
     "先安排已同意且需求紧迫家庭的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接收登记、知情同意、家庭实际服务回访",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域家庭服务与权益保障评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：困难家庭因无法在工作时段到场错过支持，绩效报告却将两次电话通知算成完整服务。你准备怎么向对方说明情况？\n依据：接收登记、知情同意、家庭实际服务回访。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分权益求助与自愿家庭服务，核对实际到达率并安排可及的求助窗口，回头问问是否真的解决",
     "先安排已同意且需求紧迫家庭的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接收登记、知情同意、家庭实际服务回访",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国妇女儿童发展服务评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：困难家庭因无法在工作时段到场错过支持，绩效报告却将两次电话通知算成完整服务。你准备怎么向对方说明情况？\n依据：接收登记、知情同意、家庭实际服务回访。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分权益求助与自愿家庭服务，核对实际到达率并安排可及的求助窗口，回头问问是否真的解决",
     "先安排已同意且需求紧迫家庭的服务；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "接收登记、知情同意、家庭实际服务回访",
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
    "text": "区分权益求助与自愿家庭服务，核对实际到达率并安排可及的求助窗口，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先安排已同意且需求紧迫家庭的服务；剩下的约好谁来做、什么时候做",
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
   "functionKey": "mca.women-family",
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
  "id": "housing.FN.municipal-utilities",
  "title": "市政排水设施移交：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一段排水管在移交图上已经接收，养护单位未拿到检查台账导致积水诉求悬空。你准备怎么向对方说明情况？\n依据：竣工图、养护合同、移交签收及积水点记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "市政排水设施移交：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一段排水管在移交图上已经接收，养护单位未拿到检查台账导致积水诉求悬空。你准备怎么向对方说明情况？\n依据：竣工图、养护合同、移交签收及积水点记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对市政设施接收责任与现行养护范围，不代替水利机关作流域调度，回头问问是否真的解决",
     "先清理有明确养护责任的堵点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "竣工图、养护合同、移交签收及积水点记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "市政排水设施移交：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：同一段排水管在移交图上已经接收，养护单位未拿到检查台账导致积水诉求悬空。你准备怎么向对方说明情况？\n依据：竣工图、养护合同、移交签收及积水点记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对市政设施接收责任与现行养护范围，不代替水利机关作流域调度，回头问问是否真的解决",
     "先清理有明确养护责任的堵点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "竣工图、养护合同、移交签收及积水点记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域市政管护监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一段排水管在移交图上已经接收，养护单位未拿到检查台账导致积水诉求悬空。你准备怎么向对方说明情况？\n依据：竣工图、养护合同、移交签收及积水点记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对市政设施接收责任与现行养护范围，不代替水利机关作流域调度，回头问问是否真的解决",
     "先清理有明确养护责任的堵点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "竣工图、养护合同、移交签收及积水点记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国市政公共设施运行评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：同一段排水管在移交图上已经接收，养护单位未拿到检查台账导致积水诉求悬空。你准备怎么向对方说明情况？\n依据：竣工图、养护合同、移交签收及积水点记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对市政设施接收责任与现行养护范围，不代替水利机关作流域调度，回头问问是否真的解决",
     "先清理有明确养护责任的堵点；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "竣工图、养护合同、移交签收及积水点记录",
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
    "text": "核对市政设施接收责任与现行养护范围，不代替水利机关作流域调度，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先清理有明确养护责任的堵点；剩下的约好谁来做、什么时候做",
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
   "functionKey": "housing.municipal-utilities",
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
  "id": "housing.FN.property-services",
  "title": "住宅维修资金使用：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公示称紧急维修已获业主认可，实际征询表未注明金额和可参与表决的范围。你准备怎么向对方说明情况？\n依据：维修事实、业主表决记录、资金管理规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "住宅维修资金使用：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公示称紧急维修已获业主认可，实际征询表未注明金额和可参与表决的范围。你准备怎么向对方说明情况？\n依据：维修事实、业主表决记录、资金管理规则。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分紧急处置和后续资金使用程序，按有权渠道核验公示与支付，回头问问是否真的解决",
     "先处理需要维持安全且已有合法资金依据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "维修事实、业主表决记录、资金管理规则",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "住宅维修资金使用：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：公示称紧急维修已获业主认可，实际征询表未注明金额和可参与表决的范围。你准备怎么向对方说明情况？\n依据：维修事实、业主表决记录、资金管理规则。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分紧急处置和后续资金使用程序，按有权渠道核验公示与支付，回头问问是否真的解决",
     "先处理需要维持安全且已有合法资金依据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "维修事实、业主表决记录、资金管理规则",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域物业服务监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：公示称紧急维修已获业主认可，实际征询表未注明金额和可参与表决的范围。你准备怎么向对方说明情况？\n依据：维修事实、业主表决记录、资金管理规则。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分紧急处置和后续资金使用程序，按有权渠道核验公示与支付，回头问问是否真的解决",
     "先处理需要维持安全且已有合法资金依据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "维修事实、业主表决记录、资金管理规则",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国住宅维修资金使用规则评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：公示称紧急维修已获业主认可，实际征询表未注明金额和可参与表决的范围。你准备怎么向对方说明情况？\n依据：维修事实、业主表决记录、资金管理规则。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分紧急处置和后续资金使用程序，按有权渠道核验公示与支付，回头问问是否真的解决",
     "先处理需要维持安全且已有合法资金依据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "维修事实、业主表决记录、资金管理规则",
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
    "text": "区分紧急处置和后续资金使用程序，按有权渠道核验公示与支付，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先处理需要维持安全且已有合法资金依据的部分；剩下的约好谁来做、什么时候做",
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
   "functionKey": "housing.property-services",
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
  "id": "water.FN.resettlement",
  "title": "水库搬迁后续扶持：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：工程交付清单已列安置完成，移民家庭实际尚未收到后续扶持和公共服务接续安排。你准备怎么向对方说明情况？\n依据：经批准安置方案、家庭签收与服务回执、扶持预算。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "水库搬迁后续扶持：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：工程交付清单已列安置完成，移民家庭实际尚未收到后续扶持和公共服务接续安排。你准备怎么向对方说明情况？\n依据：经批准安置方案、家庭签收与服务回执、扶持预算。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "分核安置结果和后续扶持，按权限由安置机关处理异议并公示期限，回头问问是否真的解决",
     "先核实证明齐备且已经取得服务的家庭；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "经批准安置方案、家庭签收与服务回执、扶持预算",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "水库搬迁后续扶持：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：工程交付清单已列安置完成，移民家庭实际尚未收到后续扶持和公共服务接续安排。你准备怎么向对方说明情况？\n依据：经批准安置方案、家庭签收与服务回执、扶持预算。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "分核安置结果和后续扶持，按权限由安置机关处理异议并公示期限，回头问问是否真的解决",
     "先核实证明齐备且已经取得服务的家庭；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "经批准安置方案、家庭签收与服务回执、扶持预算",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域水库移民安置监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：工程交付清单已列安置完成，移民家庭实际尚未收到后续扶持和公共服务接续安排。你准备怎么向对方说明情况？\n依据：经批准安置方案、家庭签收与服务回执、扶持预算。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "分核安置结果和后续扶持，按权限由安置机关处理异议并公示期限，回头问问是否真的解决",
     "先核实证明齐备且已经取得服务的家庭；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "经批准安置方案、家庭签收与服务回执、扶持预算",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国水利移民权益保障机制评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：工程交付清单已列安置完成，移民家庭实际尚未收到后续扶持和公共服务接续安排。你准备怎么向对方说明情况？\n依据：经批准安置方案、家庭签收与服务回执、扶持预算。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "分核安置结果和后续扶持，按权限由安置机关处理异议并公示期限，回头问问是否真的解决",
     "先核实证明齐备且已经取得服务的家庭；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "经批准安置方案、家庭签收与服务回执、扶持预算",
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
    "text": "分核安置结果和后续扶持，按权限由安置机关处理异议并公示期限，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核实证明齐备且已经取得服务的家庭；剩下的约好谁来做、什么时候做",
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
   "line": "water",
   "functionKey": "water.resettlement",
   "kind": 2,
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
  ]
 },
 {
  "id": "justice.FN.mediation",
  "title": "人民调解协议履行：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：台账标记协议已履行但双方只签了协商纪要，一方提出还有具体事项未解决。你准备怎么向对方说明情况？\n依据：自愿调解记录、书面协议、履行凭据和反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "人民调解协议履行：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：台账标记协议已履行但双方只签了协商纪要，一方提出还有具体事项未解决。你准备怎么向对方说明情况？\n依据：自愿调解记录、书面协议、履行凭据和反馈。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "区分协商、协议和履行，确保当事人保有合法救济路径，回头问问是否真的解决",
     "先回访有独立履行凭据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "自愿调解记录、书面协议、履行凭据和反馈",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "人民调解协议履行：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：台账标记协议已履行但双方只签了协商纪要，一方提出还有具体事项未解决。你准备怎么向对方说明情况？\n依据：自愿调解记录、书面协议、履行凭据和反馈。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "区分协商、协议和履行，确保当事人保有合法救济路径，回头问问是否真的解决",
     "先回访有独立履行凭据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "自愿调解记录、书面协议、履行凭据和反馈",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域调解服务协作：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：台账标记协议已履行但双方只签了协商纪要，一方提出还有具体事项未解决。你准备怎么向对方说明情况？\n依据：自愿调解记录、书面协议、履行凭据和反馈。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "区分协商、协议和履行，确保当事人保有合法救济路径，回头问问是否真的解决",
     "先回访有独立履行凭据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "自愿调解记录、书面协议、履行凭据和反馈",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国基层调解服务规范评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：台账标记协议已履行但双方只签了协商纪要，一方提出还有具体事项未解决。你准备怎么向对方说明情况？\n依据：自愿调解记录、书面协议、履行凭据和反馈。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "区分协商、协议和履行，确保当事人保有合法救济路径，回头问问是否真的解决",
     "先回访有独立履行凭据的部分；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "自愿调解记录、书面协议、履行凭据和反馈",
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
    "text": "区分协商、协议和履行，确保当事人保有合法救济路径，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回访有独立履行凭据的部分；剩下的约好谁来做、什么时候做",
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
   "line": "justice",
   "functionKey": "justice.mediation",
   "kind": 2,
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
  "id": "cyber.FN.unlawful-sites",
  "title": "网站投诉证据受理：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投诉材料引用已经修改的页面，整改结论缺少记录所对应的原始发布版本。你准备怎么向对方说明情况？\n依据：有效投诉记录、页面留存版本、告知回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "网站投诉证据受理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投诉材料引用已经修改的页面，整改结论缺少记录所对应的原始发布版本。你准备怎么向对方说明情况？\n依据：有效投诉记录、页面留存版本、告知回执。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "核对页面版本和实际内容，按权限移交或处理，保留网站申诉渠道，回头问问是否真的解决",
     "先核对有完整留存与告知记录的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效投诉记录、页面留存版本、告知回执",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "网站投诉证据受理：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：投诉材料引用已经修改的页面，整改结论缺少记录所对应的原始发布版本。你准备怎么向对方说明情况？\n依据：有效投诉记录、页面留存版本、告知回执。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "核对页面版本和实际内容，按权限移交或处理，保留网站申诉渠道，回头问问是否真的解决",
     "先核对有完整留存与告知记录的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效投诉记录、页面留存版本、告知回执",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域网站投诉处置复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：投诉材料引用已经修改的页面，整改结论缺少记录所对应的原始发布版本。你准备怎么向对方说明情况？\n依据：有效投诉记录、页面留存版本、告知回执。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "核对页面版本和实际内容，按权限移交或处理，保留网站申诉渠道，回头问问是否真的解决",
     "先核对有完整留存与告知记录的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效投诉记录、页面留存版本、告知回执",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国网站投诉处置与申诉评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：投诉材料引用已经修改的页面，整改结论缺少记录所对应的原始发布版本。你准备怎么向对方说明情况？\n依据：有效投诉记录、页面留存版本、告知回执。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "核对页面版本和实际内容，按权限移交或处理，保留网站申诉渠道，回头问问是否真的解决",
     "先核对有完整留存与告知记录的线索；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "有效投诉记录、页面留存版本、告知回执",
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
    "text": "核对页面版本和实际内容，按权限移交或处理，保留网站申诉渠道，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对有完整留存与告知记录的线索；剩下的约好谁来做、什么时候做",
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
   "line": "cyber",
   "functionKey": "cyber.unlawful-sites",
   "kind": 2,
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
  "id": "court.FN.civil-hearing",
  "title": "民生案件举证期限：说法对不上",
  "body": "本机关承办单位与同级协作机关送来的两份资料对不上：调解未成后的举证通知沿用了之前会谈日期，两方收到的期限不一致。这周就要答复，你准备怎么办？\n依据：送达回证、原庭审安排、两方意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "民生案件举证期限：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：调解未成后的举证通知沿用了之前会谈日期，两方收到的期限不一致。这周就要答复，你准备怎么办？\n依据：送达回证、原庭审安排、两方意见。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核定有效送达和举证期限，由承办法庭依法处理程序异议",
     "先修正经确认的错误通知；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "送达回证、原庭审安排、两方意见",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "民生案件举证期限：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：调解未成后的举证通知沿用了之前会谈日期，两方收到的期限不一致。这周就要答复，你准备怎么办？\n依据：送达回证、原庭审安排、两方意见。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核定有效送达和举证期限，由承办法庭依法处理程序异议",
     "先修正经确认的错误通知；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "送达回证、原庭审安排、两方意见",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省域民生审判程序复核：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：调解未成后的举证通知沿用了之前会谈日期，两方收到的期限不一致。这周就要答复，你准备怎么办？\n依据：送达回证、原庭审安排、两方意见。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核定有效送达和举证期限，由承办法庭依法处理程序异议",
     "先修正经确认的错误通知；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "送达回证、原庭审安排、两方意见",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国民生争议审理程序评估：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：调解未成后的举证通知沿用了之前会谈日期，两方收到的期限不一致。这周就要答复，你准备怎么办？\n依据：送达回证、原庭审安排、两方意见。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核定有效送达和举证期限，由承办法庭依法处理程序异议",
     "先修正经确认的错误通知；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "送达回证、原庭审安排、两方意见",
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
    "text": "核定有效送达和举证期限，由承办法庭依法处理程序异议",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先修正经确认的错误通知；剩下的约好谁来做、什么时候做",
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
   "functionKey": "court.civil-hearing",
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
  "id": "court.FN.compensation",
  "title": "国家赔偿申请材料：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：补充材料到达后没有回填申请日期，答复表却把材料转交算作赔偿决定。你准备怎么向对方说明情况？\n依据：申请登记、签收件、期限及决定文书。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "国家赔偿申请材料：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：补充材料到达后没有回填申请日期，答复表却把材料转交算作赔偿决定。你准备怎么向对方说明情况？\n依据：申请登记、签收件、期限及决定文书。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核对收到材料和有权环节，依法保留程序性救济，回头问问是否真的解决",
     "先恢复确定可核的受理和送达记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请登记、签收件、期限及决定文书",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "国家赔偿申请材料：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：补充材料到达后没有回填申请日期，答复表却把材料转交算作赔偿决定。你准备怎么向对方说明情况？\n依据：申请登记、签收件、期限及决定文书。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核对收到材料和有权环节，依法保留程序性救济，回头问问是否真的解决",
     "先恢复确定可核的受理和送达记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请登记、签收件、期限及决定文书",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域赔偿案件衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：补充材料到达后没有回填申请日期，答复表却把材料转交算作赔偿决定。你准备怎么向对方说明情况？\n依据：申请登记、签收件、期限及决定文书。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核对收到材料和有权环节，依法保留程序性救济，回头问问是否真的解决",
     "先恢复确定可核的受理和送达记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请登记、签收件、期限及决定文书",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国国家赔偿程序保障复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：补充材料到达后没有回填申请日期，答复表却把材料转交算作赔偿决定。你准备怎么向对方说明情况？\n依据：申请登记、签收件、期限及决定文书。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核对收到材料和有权环节，依法保留程序性救济，回头问问是否真的解决",
     "先恢复确定可核的受理和送达记录；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "申请登记、签收件、期限及决定文书",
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
    "text": "核对收到材料和有权环节，依法保留程序性救济，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先恢复确定可核的受理和送达记录；剩下的约好谁来做、什么时候做",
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
   "functionKey": "court.compensation",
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
  "id": "proc.FN.civil-supervision",
  "title": "民事检察监督申请：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：执行监督材料只收录了一方申请，原法院的执行异议答复没有列入审查。你准备怎么向对方说明情况？\n依据：生效裁判、执行记录、异议及检察受理材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "民事检察监督申请：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：执行监督材料只收录了一方申请，原法院的执行异议答复没有列入审查。你准备怎么向对方说明情况？\n依据：生效裁判、执行记录、异议及检察受理材料。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分执行异议和监督申请，按管辖核对，不代替法院作判决，回头问问是否真的解决",
     "先核对申请人已收到的实际书面回复；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "生效裁判、执行记录、异议及检察受理材料",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "民事检察监督申请：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：执行监督材料只收录了一方申请，原法院的执行异议答复没有列入审查。你准备怎么向对方说明情况？\n依据：生效裁判、执行记录、异议及检察受理材料。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分执行异议和监督申请，按管辖核对，不代替法院作判决，回头问问是否真的解决",
     "先核对申请人已收到的实际书面回复；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "生效裁判、执行记录、异议及检察受理材料",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域民事检察履职复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：执行监督材料只收录了一方申请，原法院的执行异议答复没有列入审查。你准备怎么向对方说明情况？\n依据：生效裁判、执行记录、异议及检察受理材料。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分执行异议和监督申请，按管辖核对，不代替法院作判决，回头问问是否真的解决",
     "先核对申请人已收到的实际书面回复；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "生效裁判、执行记录、异议及检察受理材料",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国民事诉讼监督规则评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：执行监督材料只收录了一方申请，原法院的执行异议答复没有列入审查。你准备怎么向对方说明情况？\n依据：生效裁判、执行记录、异议及检察受理材料。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "依法区分执行异议和监督申请，按管辖核对，不代替法院作判决，回头问问是否真的解决",
     "先核对申请人已收到的实际书面回复；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "生效裁判、执行记录、异议及检察受理材料",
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
    "text": "依法区分执行异议和监督申请，按管辖核对，不代替法院作判决，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核对申请人已收到的实际书面回复；剩下的约好谁来做、什么时候做",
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
   "line": "proc",
   "functionKey": "proc.civil-supervision",
   "kind": 2,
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
  "id": "proc.FN.petition-review",
  "title": "控告申诉受理答复：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：{place}一封控告信签收后转了三个部门，受理回执没有出，控告人第三次来电仍问材料到了谁手里。你准备怎么向对方说明情况？\n依据：控告申诉登记、受理回执与答复函。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "控告申诉受理答复：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：{place}一封控告信签收后转了三个部门，受理回执没有出，控告人第三次来电仍问材料到了谁手里。你准备怎么向对方说明情况？\n依据：控告申诉登记、受理回执与答复函。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核对受理与答复环节，按管辖出具书面回执并说明救济渠道，回头问问是否真的解决",
     "先答复受理记录完整的控告申诉件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "控告申诉登记、受理回执与答复函",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "控告申诉受理答复：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：{place}一封控告信签收后转了三个部门，受理回执没有出，控告人第三次来电仍问材料到了谁手里。你准备怎么向对方说明情况？\n依据：控告申诉登记、受理回执与答复函。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核对受理与答复环节，按管辖出具书面回执并说明救济渠道，回头问问是否真的解决",
     "先答复受理记录完整的控告申诉件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "控告申诉登记、受理回执与答复函",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域控申办理复核：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：{place}一封控告信签收后转了三个部门，受理回执没有出，控告人第三次来电仍问材料到了谁手里。你准备怎么向对方说明情况？\n依据：控告申诉登记、受理回执与答复函。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核对受理与答复环节，按管辖出具书面回执并说明救济渠道，回头问问是否真的解决",
     "先答复受理记录完整的控告申诉件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "控告申诉登记、受理回执与答复函",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国控告申诉制度评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：{place}一封控告信签收后转了三个部门，受理回执没有出，控告人第三次来电仍问材料到了谁手里。你准备怎么向对方说明情况？\n依据：控告申诉登记、受理回执与答复函。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核对受理与答复环节，按管辖出具书面回执并说明救济渠道，回头问问是否真的解决",
     "先答复受理记录完整的控告申诉件；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "控告申诉登记、受理回执与答复函",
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
    "text": "核对受理与答复环节，按管辖出具书面回执并说明救济渠道，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先答复受理记录完整的控告申诉件；剩下的约好谁来做、什么时候做",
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
   "line": "proc",
   "functionKey": "proc.petition-review",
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
  "id": "superv.FN.integrity-reply",
  "title": "廉政意见回复与廉政档案：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：{place}一名干部的任用征求意见转到纪委，档案里有一条正在核实的线索，回复却写了不影响使用，核实记录没有附卷。你准备怎么向对方说明情况？\n依据：征求意见函、廉政档案与核实记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "廉政意见回复与廉政档案：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：{place}一名干部的任用征求意见转到纪委，档案里有一条正在核实的线索，回复却写了不影响使用，核实记录没有附卷。你准备怎么向对方说明情况？\n依据：征求意见函、廉政档案与核实记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核对档案与在办线索，按权限出具书面回复并留存根，回头问问是否真的解决",
     "先回复档案与线索都清楚的征求意见函；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "征求意见函、廉政档案与核实记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "廉政意见回复与廉政档案：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：{place}一名干部的任用征求意见转到纪委，档案里有一条正在核实的线索，回复却写了不影响使用，核实记录没有附卷。你准备怎么向对方说明情况？\n依据：征求意见函、廉政档案与核实记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核对档案与在办线索，按权限出具书面回复并留存根，回头问问是否真的解决",
     "先回复档案与线索都清楚的征求意见函；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "征求意见函、廉政档案与核实记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省域廉政档案监督：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：{place}一名干部的任用征求意见转到纪委，档案里有一条正在核实的线索，回复却写了不影响使用，核实记录没有附卷。你准备怎么向对方说明情况？\n依据：征求意见函、廉政档案与核实记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核对档案与在办线索，按权限出具书面回复并留存根，回头问问是否真的解决",
     "先回复档案与线索都清楚的征求意见函；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "征求意见函、廉政档案与核实记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "全国廉政意见回复规范评估：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：{place}一名干部的任用征求意见转到纪委，档案里有一条正在核实的线索，回复却写了不影响使用，核实记录没有附卷。你准备怎么向对方说明情况？\n依据：征求意见函、廉政档案与核实记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "核对档案与在办线索，按权限出具书面回复并留存根，回头问问是否真的解决",
     "先回复档案与线索都清楚的征求意见函；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "征求意见函、廉政档案与核实记录",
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
    "text": "核对档案与在办线索，按权限出具书面回复并留存根，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先回复档案与线索都清楚的征求意见函；剩下的约好谁来做、什么时候做",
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
   "line": "superv",
   "functionKey": "superv.integrity-reply",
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
  "id": "gov.FN.proposal-handling",
  "title": "建议提案办理与交办：事情还没解决",
  "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：代表建议答复写已列入计划，{place}提建议的代表回访时，承办单位拿不出计划文本也没人对接。你准备怎么向对方说明情况？\n依据：建议提案原件、答复函与承办记录。\n边界：超出本镇职责，报县级主管机关。",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "建议提案办理与交办：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：代表建议答复写已列入计划，{place}提建议的代表回访时，承办单位拿不出计划文本也没人对接。你准备怎么向对方说明情况？\n依据：建议提案原件、答复函与承办记录。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "区分已办、在办和未办，由承办单位按期限重新答复并明确对接人，回头问问是否真的解决",
     "先办理承办责任已经明确的建议；剩下的约好谁来做、什么时候做",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "建议提案原件、答复函与承办记录",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   }
  },
  "bandGate": [
   "town"
  ],
  "cluster": "office_affairs",
  "affair": "executive",
  "scope": "external",
  "opts": [
   {
    "act": "verify",
    "text": "区分已办、在办和未办，由承办单位按期限重新答复并明确对接人，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先办理承办责任已经明确的建议；剩下的约好谁来做、什么时候做",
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
   "functionKey": "gov.proposal-handling",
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
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
