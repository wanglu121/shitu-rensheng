/* 由 _dev/_style_migrate.cjs 生成：骨架化迁移产物（2026-12-12 一次性切换）。
 * 包内不再保存整段正文（body 已退出），改存 facts 骨架：
 *   issue 卡点 / basis 依据 / rule 规则约束（备查） / origin 来历 / stake 分量。
 * 正文由语料层按 genre（文种）渲染；槽位沿用 slots 声明，运行时填实数。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.harvest = ST.content.harvest || {};  ST.content.harvest["deliberation"] =
[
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
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核实资本金与配套条件，商请财政和司法提供书面意见，形成不承诺无依据回购的本部门投资意见"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "删去无依据回购与兜底条件，只保留政策与预算允许的配套建议，接受投资规模下降"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "保留投资、财政和合法性异议，提交有权环节研究，未获相应批准不承诺实施"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "隐去财政与合法性异议，未经政府批准就承诺固定收益回购并要求实施"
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
   "issue": "{org}拟在{place}实施{project}，要求政府承诺配套与固定收益回购。财政、自然资源和司法意见尚有分歧。本机关须形成投资与风险意见，政府承诺及专业许可各按相应程序决定。",
   "basis": "",
   "rule": "",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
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
  "title": "已发生的超概算支出包含未批变更",
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核对工程量、涨价依据和变更记录，报原审批机关审查调整"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "先报已经核实且在批准范围内的部分，新增变更另行审查"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交原图、支出和变更记录，等待原审批机关审定"
   },
   {
    "act": "push",
    "mods": {
     "overreach": 1
    },
    "advance": true,
    "text": "未等变更审查就批准调增，让工程续建，手续以后补"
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
   "issue": "{project}已发生{amount}的超概算支出，部分对应未经批准的变更。项目单位希望把这笔支出补进原概算，工程量和变更记录还没核对清楚。",
   "basis": "",
   "rule": "",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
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
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "核人口就医与债务后依法选址：按人口分布、就医半径和债务承受能力做测算，规模分期建，选址结论上会并公开理由"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "分期按现需建规模：先解决现有服务缺口，二期依法留扩展空间，接受新城增量延后"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交选址成本与需求会审：附两案债务和就医半径，待有权会议审定"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "按请托频次定新院区：不核真实人口与可承担投资，抢立项满足关系"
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
   "issue": "{place}拟建院区，投资{amount}。两处备选址分别有就诊可达性与扩展空间优势，持续运行费用和真实需求尚需核实。卫健形成专业方案，用地、投资与预算分别按有权程序决定。",
   "basis": "",
   "rule": "",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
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
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "督促核公共设施缺口后再议调规：把公共设施缺口补齐再上会：让编制单位算清片区缺口，缺就先补；同意签字逐份核实，意见写成书面材料交会"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "同意合法前期并设置补建前提：同意调规方向，但把补建公共设施作为前置条件写进上会材料"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交调规材料集体审议：原始同意签字与设施缺口一并交会，按法定程序再定"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "放行调规后拖公共服务补建：点头放行：调规对片区发展有利，先同意，公共服务的事以后再补"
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
   "issue": "一处公共服务预留地拟改为经营性用途，申请方仅提交周边签字，未证明公共服务需求已经消失。自然资源机关议事研究专业意见，法定规划调整另行报批。",
   "basis": "",
   "rule": "",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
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
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "督促依法分别核土地补偿与社保：根据适用政策重新听证公示，代表意见书面答复，不自造社保分配标准"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "依法设置社保安置过渡方案：在政策允许范围照顾失地困难户，公开系数后分期实施"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提交社保名额争议政策复核：附两部门依据与代表意见，获审定后再过会"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "抢过会再让村里任意分名额：名额的事让村里自己分，方案先过会推进度"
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
   "issue": "{place}征地安置方案的货币标准已有依据，社会保障资格和名额口径仍有分歧。自然资源须同人社核清事实、记录当事人意见，方案批准和待遇认定由各有权机关办理。",
   "basis": "",
   "rule": "",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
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
  "opts": [
   {
    "act": "verify",
    "mods": {},
    "text": "督促核清环评与防护前置条件：让园区把规划环评和防护距离内住户核清，环评不修编、距离不达标就不上会，意见书面交会"
   },
   {
    "act": "condition",
    "mods": {},
    "text": "同意合规前期研究并设开工前提：原则同意做前期，把环评修编和搬迁方案作为前置条件"
   },
   {
    "act": "defer",
    "mods": {},
    "text": "提请专题会审规划与住户问题：只审合法前期安排，条件未具备不作落地同意"
   },
   {
    "act": "push",
    "mods": {},
    "advance": true,
    "text": "同意项目边干边补环评搬迁：项目难得先点头，环评和搬迁边干边补"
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
   "issue": "拟入园项目的建设范围与有效规划环评不同，防护范围内存在实际居住需求。生态环境机关研究专业意见，环境许可与搬迁等事项分别依法办理，不用会前表态预定批准。",
   "basis": "",
   "rule": "",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "officenew.C4.secret",
  "source": "own",
  "cluster": "office_affairs",
  "title": "会议纪要的公开版带着密件附件",
  "opts": [
   {
    "act": "verify",
    "text": "将公开正文与密件附件分卷，核对定密和分发对象后制作留痕版",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先发已审定正文，附件另核，接受部分单位晚收到细节",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "暂停整包发送，封存拟发记录，提请保密负责人核清密级",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "去掉封面密级，把整包按公开件发送",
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
   "issue": "秘书核过正文，扫描件尾页却附有单列定密表。公开稿今天就要下发。",
   "basis": "",
   "rule": "",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "policynew.C4.quote",
  "source": "own",
  "cluster": "office_affairs",
  "title": "会议报告里那句商户原话只有二手摘录",
  "opts": [
   {
    "act": "verify",
    "text": "追回原访谈和时间点，核对引用授权并按实际意见改稿",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先删直接引语，保留可独立验证的共性问题",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "提交两版文字请总稿负责人复核出处和引用方式",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "把二手引语送回受访人补签，作为原采访证据",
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
   "issue": "采访员没有找到录音，原始记录写的其实是对延迟的担忧。",
   "basis": "",
   "rule": "",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "partyleadnew.C4.report",
  "source": "own",
  "cluster": "office_affairs",
  "title": "落实会议决定的两个单位只回了任务摘要",
  "opts": [
   {
    "act": "verify",
    "text": "逐项复核会议决定和落实证据，明确接口责任，限期在下次会上复报",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先督办临近节点，余项列下一轮，但本次结果只报核实部分",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "退回两份摘要，要求先核出责任与待办清单",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "将两份摘要合成落实报告，按决定全部完成登记",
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
   "issue": "摘要遗漏办结标准和责任交接，会议记录明确要求书面反馈实际结果。",
   "basis": "",
   "rule": "",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "dutyofficenew.C4.meeting",
  "source": "own",
  "cluster": "office_affairs",
  "title": "会议排期冲突，只有一间房能提供远程发言",
  "opts": [
   {
    "act": "verify",
    "text": "重排议程、核验无障碍和远程需求，分场安排并通知",
    "advance": false,
    "mods": {}
   },
   {
    "act": "condition",
    "text": "优先保必须远程发言的议程，另一场调整时段及场地",
    "advance": false,
    "mods": {}
   },
   {
    "act": "defer",
    "text": "登记两场需求，请主持人确认能否换期",
    "advance": false,
    "mods": {}
   },
   {
    "act": "push",
    "text": "照旧保留两场预约，对外称都具备参会条件",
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
   "issue": "一个会有外地参会人，另一个会需要无障碍入场。",
   "basis": "",
   "rule": "",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "polaff.F4.0.0",
  "title": "政法协作程序：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政法协作程序：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：协调纪要夹带预定案件结论，法定职责边界未写清。这周就要答复，你准备怎么办？\n依据：协调议题、法定职责与会议原始记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出",
     "先协调不涉及实体结论的程序接口；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政法协作程序：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：协调纪要夹带预定案件结论，法定职责边界未写清。这周就要答复，你准备怎么办？\n依据：协调议题、法定职责与会议原始记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出",
     "先协调不涉及实体结论的程序接口；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市政法协作机制：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：协调纪要夹带预定案件结论，法定职责边界未写清。这周就要答复，你准备怎么办？\n依据：协调议题、法定职责与会议原始记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出",
     "先协调不涉及实体结论的程序接口；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省政法协作规范：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：协调纪要夹带预定案件结论，法定职责边界未写清。这周就要答复，你准备怎么办？\n依据：协调议题、法定职责与会议原始记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出",
     "先协调不涉及实体结论的程序接口；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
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
    "text": "限定协调为程序和职责衔接，实体结论由办案机关依法作出",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不涉及实体结论的程序接口；余项立台账，逐项写明责任人和节点",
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
   "index": 0,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：协调纪要夹带预定案件结论，法定职责边界未写清。这周就要答复，你准备怎么办？",
   "basis": "协调议题、法定职责与会议原始记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "polaff.F4.0.1",
  "title": "政法协作程序：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "政法协作程序：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协调纪要夹带预定案件结论，法定职责边界未写清。人手只够做一部分，你打算怎么安排？\n依据：协调议题、法定职责与会议原始记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，再安排剩下的工作",
     "先协调不涉及实体结论的程序接口；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "政法协作程序：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协调纪要夹带预定案件结论，法定职责边界未写清。人手只够做一部分，你打算怎么安排？\n依据：协调议题、法定职责与会议原始记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，再安排剩下的工作",
     "先协调不涉及实体结论的程序接口；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "跨市政法协作机制：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协调纪要夹带预定案件结论，法定职责边界未写清。人手只够做一部分，你打算怎么安排？\n依据：协调议题、法定职责与会议原始记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，再安排剩下的工作",
     "先协调不涉及实体结论的程序接口；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "跨省政法协作规范：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：协调纪要夹带预定案件结论，法定职责边界未写清。人手只够做一部分，你打算怎么安排？\n依据：协调议题、法定职责与会议原始记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，再安排剩下的工作",
     "先协调不涉及实体结论的程序接口；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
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
    "text": "限定协调为程序和职责衔接，实体结论由办案机关依法作出，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不涉及实体结论的程序接口；余项立台账，逐项写明责任人和节点",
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
   "index": 0,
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：协调纪要夹带预定案件结论，法定职责边界未写清。人手只够做一部分，你打算怎么安排？",
   "basis": "协调议题、法定职责与会议原始记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "polaff.F4.0.2",
  "title": "政法协作程序：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "政法协作程序：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协调纪要夹带预定案件结论，法定职责边界未写清。你准备怎么向对方说明情况？\n依据：协调议题、法定职责与会议原始记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，回头问问是否真的解决",
     "先协调不涉及实体结论的程序接口；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "政法协作程序：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协调纪要夹带预定案件结论，法定职责边界未写清。你准备怎么向对方说明情况？\n依据：协调议题、法定职责与会议原始记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，回头问问是否真的解决",
     "先协调不涉及实体结论的程序接口；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "跨市政法协作机制：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：协调纪要夹带预定案件结论，法定职责边界未写清。你准备怎么向对方说明情况？\n依据：协调议题、法定职责与会议原始记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，回头问问是否真的解决",
     "先协调不涉及实体结论的程序接口；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "跨省政法协作规范：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：协调纪要夹带预定案件结论，法定职责边界未写清。你准备怎么向对方说明情况？\n依据：协调议题、法定职责与会议原始记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，回头问问是否真的解决",
     "先协调不涉及实体结论的程序接口；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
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
    "text": "限定协调为程序和职责衔接，实体结论由办案机关依法作出，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不涉及实体结论的程序接口；余项立台账，逐项写明责任人和节点",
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
   "index": 0,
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
  ],
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：协调纪要夹带预定案件结论，法定职责边界未写清。你准备怎么向对方说明情况？",
   "basis": "协调议题、法定职责与会议原始记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "polaff.F4.0.3",
  "title": "政法协作程序：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "政法协作程序：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协调纪要夹带预定案件结论，法定职责边界未写清。工作卡在这里，等你拿主意。\n依据：协调议题、法定职责与会议原始记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，把双方分歧说清楚",
     "先协调不涉及实体结论的程序接口；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "政法协作程序：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协调纪要夹带预定案件结论，法定职责边界未写清。工作卡在这里，等你拿主意。\n依据：协调议题、法定职责与会议原始记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，把双方分歧说清楚",
     "先协调不涉及实体结论的程序接口；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "跨市政法协作机制：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协调纪要夹带预定案件结论，法定职责边界未写清。工作卡在这里，等你拿主意。\n依据：协调议题、法定职责与会议原始记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，把双方分歧说清楚",
     "先协调不涉及实体结论的程序接口；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "跨省政法协作规范：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：协调纪要夹带预定案件结论，法定职责边界未写清。工作卡在这里，等你拿主意。\n依据：协调议题、法定职责与会议原始记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，把双方分歧说清楚",
     "先协调不涉及实体结论的程序接口；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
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
    "text": "限定协调为程序和职责衔接，实体结论由办案机关依法作出，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不涉及实体结论的程序接口；余项立台账，逐项写明责任人和节点",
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
   "index": 0,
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：协调纪要夹带预定案件结论，法定职责边界未写清。工作卡在这里，等你拿主意。",
   "basis": "协调议题、法定职责与会议原始记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "polaff.F4.0.4",
  "title": "政法协作程序：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "政法协作程序：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协调纪要夹带预定案件结论，法定职责边界未写清。这周还得说明情况，你准备怎么办？\n依据：协调议题、法定职责与会议原始记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，如实说明还没弄清的地方",
     "先协调不涉及实体结论的程序接口；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "政法协作程序：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协调纪要夹带预定案件结论，法定职责边界未写清。这周还得说明情况，你准备怎么办？\n依据：协调议题、法定职责与会议原始记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，如实说明还没弄清的地方",
     "先协调不涉及实体结论的程序接口；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "跨市政法协作机制：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协调纪要夹带预定案件结论，法定职责边界未写清。这周还得说明情况，你准备怎么办？\n依据：协调议题、法定职责与会议原始记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，如实说明还没弄清的地方",
     "先协调不涉及实体结论的程序接口；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "跨省政法协作规范：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：协调纪要夹带预定案件结论，法定职责边界未写清。这周还得说明情况，你准备怎么办？\n依据：协调议题、法定职责与会议原始记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，如实说明还没弄清的地方",
     "先协调不涉及实体结论的程序接口；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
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
    "text": "限定协调为程序和职责衔接，实体结论由办案机关依法作出，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不涉及实体结论的程序接口；余项立台账，逐项写明责任人和节点",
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
   "index": 0,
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：协调纪要夹带预定案件结论，法定职责边界未写清。这周还得说明情况，你准备怎么办？",
   "basis": "协调议题、法定职责与会议原始记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "polaff.F4.0.5",
  "title": "政法协作程序：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "政法协作程序：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：协调纪要夹带预定案件结论，法定职责边界未写清。有人建议先算完成、以后再补，你会怎么选？\n依据：协调议题、法定职责与会议原始记录。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，没做完就继续处理",
     "先协调不涉及实体结论的程序接口；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "政法协作程序：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：协调纪要夹带预定案件结论，法定职责边界未写清。有人建议先算完成、以后再补，你会怎么选？\n依据：协调议题、法定职责与会议原始记录。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，没做完就继续处理",
     "先协调不涉及实体结论的程序接口；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "跨市政法协作机制：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：协调纪要夹带预定案件结论，法定职责边界未写清。有人建议先算完成、以后再补，你会怎么选？\n依据：协调议题、法定职责与会议原始记录。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，没做完就继续处理",
     "先协调不涉及实体结论的程序接口；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "跨省政法协作规范：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：协调纪要夹带预定案件结论，法定职责边界未写清。有人建议先算完成、以后再补，你会怎么选？\n依据：协调议题、法定职责与会议原始记录。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。案件按管辖与法定程序办理，不能预定个案实体结论。",
    "actions": [
     "限定协调为程序和职责衔接，实体结论由办案机关依法作出，没做完就继续处理",
     "先协调不涉及实体结论的程序接口；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "协调议题、法定职责与会议原始记录",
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
    "text": "限定协调为程序和职责衔接，实体结论由办案机关依法作出，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先协调不涉及实体结论的程序接口；余项立台账，逐项写明责任人和节点",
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
   "index": 0,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：协调纪要夹带预定案件结论，法定职责边界未写清。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "协调议题、法定职责与会议原始记录。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。案件按管辖与法定程序办理，不能预定个案实体结论。",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "office.F4.2.0",
  "title": "会议议程服务：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "会议议程服务：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：议题材料遗漏关键不同意见，会议难以判断实际争点。这周就要答复，你准备怎么办？\n依据：议题原件、意见记录与送审要求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定",
     "先整理已经核清的共同事实；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "会议议程服务：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：议题材料遗漏关键不同意见，会议难以判断实际争点。这周就要答复，你准备怎么办？\n依据：议题原件、意见记录与送审要求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定",
     "先整理已经核清的共同事实；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级委员会议程衔接：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：议题材料遗漏关键不同意见，会议难以判断实际争点。这周就要答复，你准备怎么办？\n依据：议题原件、意见记录与送审要求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定",
     "先整理已经核清的共同事实；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央议事协调议程服务：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：议题材料遗漏关键不同意见，会议难以判断实际争点。这周就要答复，你准备怎么办？\n依据：议题原件、意见记录与送审要求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定",
     "先整理已经核清的共同事实；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "议题原件、意见记录与送审要求",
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
    "text": "完整呈现事实和分歧，程序服务不代替会议决定",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理已经核清的共同事实；剩余事项排好先后，责任落到具体的人",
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
   "index": 2,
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
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：议题材料遗漏关键不同意见，会议难以判断实际争点。这周就要答复，你准备怎么办？",
   "basis": "议题原件、意见记录与送审要求。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "office.F4.2.1",
  "title": "会议议程服务：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "会议议程服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：议题材料遗漏关键不同意见，会议难以判断实际争点。人手只够做一部分，你打算怎么安排？\n依据：议题原件、意见记录与送审要求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，再安排剩下的工作",
     "先整理已经核清的共同事实；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "会议议程服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：议题材料遗漏关键不同意见，会议难以判断实际争点。人手只够做一部分，你打算怎么安排？\n依据：议题原件、意见记录与送审要求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，再安排剩下的工作",
     "先整理已经核清的共同事实；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级委员会议程衔接：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：议题材料遗漏关键不同意见，会议难以判断实际争点。人手只够做一部分，你打算怎么安排？\n依据：议题原件、意见记录与送审要求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，再安排剩下的工作",
     "先整理已经核清的共同事实；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央议事协调议程服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：议题材料遗漏关键不同意见，会议难以判断实际争点。人手只够做一部分，你打算怎么安排？\n依据：议题原件、意见记录与送审要求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，再安排剩下的工作",
     "先整理已经核清的共同事实；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "议题原件、意见记录与送审要求",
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
    "text": "完整呈现事实和分歧，程序服务不代替会议决定，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理已经核清的共同事实；剩余事项排好先后，责任落到具体的人",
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
   "index": 2,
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
   "issue": "新一轮工作要开始了，却发现：议题材料遗漏关键不同意见，会议难以判断实际争点。人手只够做一部分，你打算怎么安排？",
   "basis": "议题原件、意见记录与送审要求。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "office.F4.2.2",
  "title": "会议议程服务：事情还没解决",
  "source": "people",
  "bandScenes": {
   "county": {
    "title": "会议议程服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：议题材料遗漏关键不同意见，会议难以判断实际争点。你准备怎么向对方说明情况？\n依据：议题原件、意见记录与送审要求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，回头问问是否真的解决",
     "先整理已经核清的共同事实；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "city": {
    "title": "会议议程服务：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：议题材料遗漏关键不同意见，会议难以判断实际争点。你准备怎么向对方说明情况？\n依据：议题原件、意见记录与送审要求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，回头问问是否真的解决",
     "先整理已经核清的共同事实；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级委员会议程衔接：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：议题材料遗漏关键不同意见，会议难以判断实际争点。你准备怎么向对方说明情况？\n依据：议题原件、意见记录与送审要求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，回头问问是否真的解决",
     "先整理已经核清的共同事实；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央议事协调议程服务：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：议题材料遗漏关键不同意见，会议难以判断实际争点。你准备怎么向对方说明情况？\n依据：议题原件、意见记录与送审要求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，回头问问是否真的解决",
     "先整理已经核清的共同事实；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "议题原件、意见记录与送审要求",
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
    "text": "完整呈现事实和分歧，程序服务不代替会议决定，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理已经核清的共同事实；余项立台账，逐项写明责任人和节点",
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
   "index": 2,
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
  ],
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：议题材料遗漏关键不同意见，会议难以判断实际争点。你准备怎么向对方说明情况？",
   "basis": "议题原件、意见记录与送审要求。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "office.F4.2.3",
  "title": "会议议程服务：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "会议议程服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：议题材料遗漏关键不同意见，会议难以判断实际争点。工作卡在这里，等你拿主意。\n依据：议题原件、意见记录与送审要求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，把双方分歧说清楚",
     "先整理已经核清的共同事实；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "会议议程服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：议题材料遗漏关键不同意见，会议难以判断实际争点。工作卡在这里，等你拿主意。\n依据：议题原件、意见记录与送审要求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，把双方分歧说清楚",
     "先整理已经核清的共同事实；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级委员会议程衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：议题材料遗漏关键不同意见，会议难以判断实际争点。工作卡在这里，等你拿主意。\n依据：议题原件、意见记录与送审要求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，把双方分歧说清楚",
     "先整理已经核清的共同事实；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央议事协调议程服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：议题材料遗漏关键不同意见，会议难以判断实际争点。工作卡在这里，等你拿主意。\n依据：议题原件、意见记录与送审要求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，把双方分歧说清楚",
     "先整理已经核清的共同事实；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "议题原件、意见记录与送审要求",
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
    "text": "完整呈现事实和分歧，程序服务不代替会议决定，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理已经核清的共同事实；剩余事项排好先后，责任落到具体的人",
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
   "index": 2,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：议题材料遗漏关键不同意见，会议难以判断实际争点。工作卡在这里，等你拿主意。",
   "basis": "议题原件、意见记录与送审要求。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "office.F4.2.4",
  "title": "会议议程服务：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "会议议程服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：议题材料遗漏关键不同意见，会议难以判断实际争点。这周还得说明情况，你准备怎么办？\n依据：议题原件、意见记录与送审要求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，如实说明还没弄清的地方",
     "先整理已经核清的共同事实；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "会议议程服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：议题材料遗漏关键不同意见，会议难以判断实际争点。这周还得说明情况，你准备怎么办？\n依据：议题原件、意见记录与送审要求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，如实说明还没弄清的地方",
     "先整理已经核清的共同事实；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级委员会议程衔接：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：议题材料遗漏关键不同意见，会议难以判断实际争点。这周还得说明情况，你准备怎么办？\n依据：议题原件、意见记录与送审要求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，如实说明还没弄清的地方",
     "先整理已经核清的共同事实；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央议事协调议程服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：议题材料遗漏关键不同意见，会议难以判断实际争点。这周还得说明情况，你准备怎么办？\n依据：议题原件、意见记录与送审要求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，如实说明还没弄清的地方",
     "先整理已经核清的共同事实；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "议题原件、意见记录与送审要求",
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
    "text": "完整呈现事实和分歧，程序服务不代替会议决定，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理已经核清的共同事实；剩余事项排好先后，责任落到具体的人",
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
   "index": 2,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：议题材料遗漏关键不同意见，会议难以判断实际争点。这周还得说明情况，你准备怎么办？",
   "basis": "议题原件、意见记录与送审要求。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "office.F4.2.5",
  "title": "会议议程服务：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "会议议程服务：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：议题材料遗漏关键不同意见，会议难以判断实际争点。有人建议先算完成、以后再补，你会怎么选？\n依据：议题原件、意见记录与送审要求。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，没做完就继续处理",
     "先整理已经核清的共同事实；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "会议议程服务：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：议题材料遗漏关键不同意见，会议难以判断实际争点。有人建议先算完成、以后再补，你会怎么选？\n依据：议题原件、意见记录与送审要求。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，没做完就继续处理",
     "先整理已经核清的共同事实；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级委员会议程衔接：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：议题材料遗漏关键不同意见，会议难以判断实际争点。有人建议先算完成、以后再补，你会怎么选？\n依据：议题原件、意见记录与送审要求。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，没做完就继续处理",
     "先整理已经核清的共同事实；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "议题原件、意见记录与送审要求",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央议事协调议程服务：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：议题材料遗漏关键不同意见，会议难以判断实际争点。有人建议先算完成、以后再补，你会怎么选？\n依据：议题原件、意见记录与送审要求。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整呈现事实和分歧，程序服务不代替会议决定，没做完就继续处理",
     "先整理已经核清的共同事实；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "议题原件、意见记录与送审要求",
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
    "text": "完整呈现事实和分歧，程序服务不代替会议决定，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先整理已经核清的共同事实；余项立台账，逐项写明责任人和节点",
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
   "index": 2,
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
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：议题材料遗漏关键不同意见，会议难以判断实际争点。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "议题原件、意见记录与送审要求。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "npc.F4.1.0",
  "title": "法规审议材料：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "法规审议材料：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：条款说明遗漏不同意见，尚未说明与上位法关系。这周就要答复，你准备怎么办？\n依据：条款对照、征求意见与有效法律。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果",
     "先核清依据与意见完整的条款；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "法规审议材料：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：条款说明遗漏不同意见，尚未说明与上位法关系。这周就要答复，你准备怎么办？\n依据：条款对照、征求意见与有效法律。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果",
     "先核清依据与意见完整的条款；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级地方立法审议：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：条款说明遗漏不同意见，尚未说明与上位法关系。这周就要答复，你准备怎么办？\n依据：条款对照、征求意见与有效法律。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果",
     "先核清依据与意见完整的条款；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国立法审议材料服务：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：条款说明遗漏不同意见，尚未说明与上位法关系。这周就要答复，你准备怎么办？\n依据：条款对照、征求意见与有效法律。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果",
     "先核清依据与意见完整的条款；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "条款对照、征求意见与有效法律",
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
    "text": "如实呈现争点并核清法律依据，不预定审议结果",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清依据与意见完整的条款；未完成部分约好交接时间和经办人",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：条款说明遗漏不同意见，尚未说明与上位法关系。这周就要答复，你准备怎么办？",
   "basis": "条款对照、征求意见与有效法律。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "npc.F4.1.1",
  "title": "法规审议材料：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "法规审议材料：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：条款说明遗漏不同意见，尚未说明与上位法关系。人手只够做一部分，你打算怎么安排？\n依据：条款对照、征求意见与有效法律。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，再安排剩下的工作",
     "先核清依据与意见完整的条款；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "法规审议材料：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：条款说明遗漏不同意见，尚未说明与上位法关系。人手只够做一部分，你打算怎么安排？\n依据：条款对照、征求意见与有效法律。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，再安排剩下的工作",
     "先核清依据与意见完整的条款；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级地方立法审议：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：条款说明遗漏不同意见，尚未说明与上位法关系。人手只够做一部分，你打算怎么安排？\n依据：条款对照、征求意见与有效法律。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，再安排剩下的工作",
     "先核清依据与意见完整的条款；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国立法审议材料服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：条款说明遗漏不同意见，尚未说明与上位法关系。人手只够做一部分，你打算怎么安排？\n依据：条款对照、征求意见与有效法律。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，再安排剩下的工作",
     "先核清依据与意见完整的条款；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "条款对照、征求意见与有效法律",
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
    "text": "如实呈现争点并核清法律依据，不预定审议结果，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清依据与意见完整的条款；余下部分定好承办人和完成时限",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：条款说明遗漏不同意见，尚未说明与上位法关系。人手只够做一部分，你打算怎么安排？",
   "basis": "条款对照、征求意见与有效法律。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "npc.F4.1.3",
  "title": "法规审议材料：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "法规审议材料：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：条款说明遗漏不同意见，尚未说明与上位法关系。工作卡在这里，等你拿主意。\n依据：条款对照、征求意见与有效法律。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，把双方分歧说清楚",
     "先核清依据与意见完整的条款；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "法规审议材料：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：条款说明遗漏不同意见，尚未说明与上位法关系。工作卡在这里，等你拿主意。\n依据：条款对照、征求意见与有效法律。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，把双方分歧说清楚",
     "先核清依据与意见完整的条款；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级地方立法审议：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：条款说明遗漏不同意见，尚未说明与上位法关系。工作卡在这里，等你拿主意。\n依据：条款对照、征求意见与有效法律。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，把双方分歧说清楚",
     "先核清依据与意见完整的条款；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国立法审议材料服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：条款说明遗漏不同意见，尚未说明与上位法关系。工作卡在这里，等你拿主意。\n依据：条款对照、征求意见与有效法律。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，把双方分歧说清楚",
     "先核清依据与意见完整的条款；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "条款对照、征求意见与有效法律",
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
    "text": "如实呈现争点并核清法律依据，不预定审议结果，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清依据与意见完整的条款；余下部分定好承办人和完成时限",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：条款说明遗漏不同意见，尚未说明与上位法关系。工作卡在这里，等你拿主意。",
   "basis": "条款对照、征求意见与有效法律。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "npc.F4.1.4",
  "title": "法规审议材料：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "法规审议材料：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：条款说明遗漏不同意见，尚未说明与上位法关系。这周还得说明情况，你准备怎么办？\n依据：条款对照、征求意见与有效法律。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，如实说明还没弄清的地方",
     "先核清依据与意见完整的条款；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "法规审议材料：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：条款说明遗漏不同意见，尚未说明与上位法关系。这周还得说明情况，你准备怎么办？\n依据：条款对照、征求意见与有效法律。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，如实说明还没弄清的地方",
     "先核清依据与意见完整的条款；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级地方立法审议：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：条款说明遗漏不同意见，尚未说明与上位法关系。这周还得说明情况，你准备怎么办？\n依据：条款对照、征求意见与有效法律。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，如实说明还没弄清的地方",
     "先核清依据与意见完整的条款；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国立法审议材料服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：条款说明遗漏不同意见，尚未说明与上位法关系。这周还得说明情况，你准备怎么办？\n依据：条款对照、征求意见与有效法律。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，如实说明还没弄清的地方",
     "先核清依据与意见完整的条款；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "条款对照、征求意见与有效法律",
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
    "text": "如实呈现争点并核清法律依据，不预定审议结果，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清依据与意见完整的条款；剩下的分期推进，每期定死时限",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：条款说明遗漏不同意见，尚未说明与上位法关系。这周还得说明情况，你准备怎么办？",
   "basis": "条款对照、征求意见与有效法律。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "npc.F4.1.5",
  "title": "法规审议材料：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "法规审议材料：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：条款说明遗漏不同意见，尚未说明与上位法关系。有人建议先算完成、以后再补，你会怎么选？\n依据：条款对照、征求意见与有效法律。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，没做完就继续处理",
     "先核清依据与意见完整的条款；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "法规审议材料：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：条款说明遗漏不同意见，尚未说明与上位法关系。有人建议先算完成、以后再补，你会怎么选？\n依据：条款对照、征求意见与有效法律。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，没做完就继续处理",
     "先核清依据与意见完整的条款；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级地方立法审议：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：条款说明遗漏不同意见，尚未说明与上位法关系。有人建议先算完成、以后再补，你会怎么选？\n依据：条款对照、征求意见与有效法律。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，没做完就继续处理",
     "先核清依据与意见完整的条款；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "条款对照、征求意见与有效法律",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国立法审议材料服务：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：条款说明遗漏不同意见，尚未说明与上位法关系。有人建议先算完成、以后再补，你会怎么选？\n依据：条款对照、征求意见与有效法律。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "如实呈现争点并核清法律依据，不预定审议结果，没做完就继续处理",
     "先核清依据与意见完整的条款；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "条款对照、征求意见与有效法律",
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
    "text": "如实呈现争点并核清法律依据，不预定审议结果，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清依据与意见完整的条款；剩余事项排好先后，责任落到具体的人",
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
   "index": 1,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：条款说明遗漏不同意见，尚未说明与上位法关系。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "条款对照、征求意见与有效法律。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "npc.F4.4.0",
  "title": "专题询问准备：说法对不上",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "专题询问准备：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：汇报只列任务数量，没有提供效果与未完成项。这周就要答复，你准备怎么办？\n依据：监督问题、效果资料与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定",
     "先核清效果资料完整的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "专题询问准备：说法对不上",
    "body": "相关县级主管单位与本级承办环节送来的两份资料对不上：汇报只列任务数量，没有提供效果与未完成项。这周就要答复，你准备怎么办？\n依据：监督问题、效果资料与责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定",
     "先核清效果资料完整的事项；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级监督议题准备：说法对不上",
    "body": "相关市级主管单位与本级承办环节送来的两份资料对不上：汇报只列任务数量，没有提供效果与未完成项。这周就要答复，你准备怎么办？\n依据：监督问题、效果资料与责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定",
     "先核清效果资料完整的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国监督议题材料服务：说法对不上",
    "body": "相关省级主管单位与本级承办环节送来的两份资料对不上：汇报只列任务数量，没有提供效果与未完成项。这周就要答复，你准备怎么办？\n依据：监督问题、效果资料与责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定",
     "先核清效果资料完整的事项；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "监督问题、效果资料与责任清单",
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
    "text": "完整整理问题与不同意见，不代替行政机关作业务决定",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清效果资料完整的事项；余下部分定好承办人和完成时限",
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
   "index": 4,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关送来的两份资料对不上：汇报只列任务数量，没有提供效果与未完成项。这周就要答复，你准备怎么办？",
   "basis": "监督问题、效果资料与责任清单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "npc.F4.4.1",
  "title": "专题询问准备：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "county": {
    "title": "专题询问准备：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：汇报只列任务数量，没有提供效果与未完成项。人手只够做一部分，你打算怎么安排？\n依据：监督问题、效果资料与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，再安排剩下的工作",
     "先核清效果资料完整的事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "专题询问准备：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：汇报只列任务数量，没有提供效果与未完成项。人手只够做一部分，你打算怎么安排？\n依据：监督问题、效果资料与责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，再安排剩下的工作",
     "先核清效果资料完整的事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级监督议题准备：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：汇报只列任务数量，没有提供效果与未完成项。人手只够做一部分，你打算怎么安排？\n依据：监督问题、效果资料与责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，再安排剩下的工作",
     "先核清效果资料完整的事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "全国监督议题材料服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：汇报只列任务数量，没有提供效果与未完成项。人手只够做一部分，你打算怎么安排？\n依据：监督问题、效果资料与责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，再安排剩下的工作",
     "先核清效果资料完整的事项；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "监督问题、效果资料与责任清单",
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
    "text": "完整整理问题与不同意见，不代替行政机关作业务决定，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清效果资料完整的事项；余下部分定好承办人和完成时限",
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
   "index": 4,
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：汇报只列任务数量，没有提供效果与未完成项。人手只够做一部分，你打算怎么安排？",
   "basis": "监督问题、效果资料与责任清单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "npc.F4.4.3",
  "title": "专题询问准备：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "专题询问准备：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：汇报只列任务数量，没有提供效果与未完成项。工作卡在这里，等你拿主意。\n依据：监督问题、效果资料与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，把双方分歧说清楚",
     "先核清效果资料完整的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "专题询问准备：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：汇报只列任务数量，没有提供效果与未完成项。工作卡在这里，等你拿主意。\n依据：监督问题、效果资料与责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，把双方分歧说清楚",
     "先核清效果资料完整的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级监督议题准备：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：汇报只列任务数量，没有提供效果与未完成项。工作卡在这里，等你拿主意。\n依据：监督问题、效果资料与责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，把双方分歧说清楚",
     "先核清效果资料完整的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "全国监督议题材料服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：汇报只列任务数量，没有提供效果与未完成项。工作卡在这里，等你拿主意。\n依据：监督问题、效果资料与责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，把双方分歧说清楚",
     "先核清效果资料完整的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "监督问题、效果资料与责任清单",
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
    "text": "完整整理问题与不同意见，不代替行政机关作业务决定，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清效果资料完整的事项；余下部分定好承办人和完成时限",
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
   "index": 4,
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：汇报只列任务数量，没有提供效果与未完成项。工作卡在这里，等你拿主意。",
   "basis": "监督问题、效果资料与责任清单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "npc.F4.4.4",
  "title": "专题询问准备：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "county": {
    "title": "专题询问准备：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：汇报只列任务数量，没有提供效果与未完成项。这周还得说明情况，你准备怎么办？\n依据：监督问题、效果资料与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，如实说明还没弄清的地方",
     "先核清效果资料完整的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "专题询问准备：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：汇报只列任务数量，没有提供效果与未完成项。这周还得说明情况，你准备怎么办？\n依据：监督问题、效果资料与责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，如实说明还没弄清的地方",
     "先核清效果资料完整的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级监督议题准备：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：汇报只列任务数量，没有提供效果与未完成项。这周还得说明情况，你准备怎么办？\n依据：监督问题、效果资料与责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，如实说明还没弄清的地方",
     "先核清效果资料完整的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "全国监督议题材料服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：汇报只列任务数量，没有提供效果与未完成项。这周还得说明情况，你准备怎么办？\n依据：监督问题、效果资料与责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，如实说明还没弄清的地方",
     "先核清效果资料完整的事项；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "监督问题、效果资料与责任清单",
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
    "text": "完整整理问题与不同意见，不代替行政机关作业务决定，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清效果资料完整的事项；余下部分定好承办人和完成时限",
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
   "index": 4,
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：汇报只列任务数量，没有提供效果与未完成项。这周还得说明情况，你准备怎么办？",
   "basis": "监督问题、效果资料与责任清单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "npc.F4.4.5",
  "title": "专题询问准备：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "county": {
    "title": "专题询问准备：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：汇报只列任务数量，没有提供效果与未完成项。有人建议先算完成、以后再补，你会怎么选？\n依据：监督问题、效果资料与责任清单。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，没做完就继续处理",
     "先核清效果资料完整的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "专题询问准备：现在能算办完吗",
    "body": "相关县级主管单位与本级承办环节说事情已经办完，你却发现：汇报只列任务数量，没有提供效果与未完成项。有人建议先算完成、以后再补，你会怎么选？\n依据：监督问题、效果资料与责任清单。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，没做完就继续处理",
     "先核清效果资料完整的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级监督议题准备：现在能算办完吗",
    "body": "相关市级主管单位与本级承办环节说事情已经办完，你却发现：汇报只列任务数量，没有提供效果与未完成项。有人建议先算完成、以后再补，你会怎么选？\n依据：监督问题、效果资料与责任清单。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，没做完就继续处理",
     "先核清效果资料完整的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "监督问题、效果资料与责任清单",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "全国监督议题材料服务：现在能算办完吗",
    "body": "相关省级主管单位与本级承办环节说事情已经办完，你却发现：汇报只列任务数量，没有提供效果与未完成项。有人建议先算完成、以后再补，你会怎么选？\n依据：监督问题、效果资料与责任清单。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整整理问题与不同意见，不代替行政机关作业务决定，没做完就继续处理",
     "先核清效果资料完整的事项；剩余事项排好先后，责任落到具体的人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "监督问题、效果资料与责任清单",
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
    "text": "完整整理问题与不同意见，不代替行政机关作业务决定，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先核清效果资料完整的事项；没办完的列张清单，写明谁接手、何时交",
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
   "index": 4,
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
  ],
  "facts": {
   "issue": "本机关承办单位与同级协作机关说事情已经办完，你却发现：汇报只列任务数量，没有提供效果与未完成项。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "监督问题、效果资料与责任清单。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "party-lead.F4.0.0",
  "title": "委员会重大事项履责：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "委员会重大事项履责：说法对不上",
    "body": "本镇承办机构与县级主管单位送来的两份资料对不上：议题未呈现专业意见和重大风险，讨论材料片面。这周就要答复，你准备怎么办？\n依据：议题原件、专业意见与责任分工。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关",
     "先研究事实和权限明确的部分；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "委员会重大事项履责：说法对不上",
    "body": "本机关承办单位与同级协作机关送来的两份资料对不上：议题未呈现专业意见和重大风险，讨论材料片面。这周就要答复，你准备怎么办？\n依据：议题原件、专业意见与责任分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关",
     "先研究事实和权限明确的部分；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "委员会重大事项履责：说法对不上",
    "body": "相关县级同系统机关与本级承办环节送来的两份资料对不上：议题未呈现专业意见和重大风险，讨论材料片面。这周就要答复，你准备怎么办？\n依据：议题原件、专业意见与责任分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关",
     "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级委员会重大事项统筹：说法对不上",
    "body": "相关市级同系统机关与本级承办环节送来的两份资料对不上：议题未呈现专业意见和重大风险，讨论材料片面。这周就要答复，你准备怎么办？\n依据：议题原件、专业意见与责任分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关",
     "先研究事实和权限明确的部分；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央重大事项议事服务：说法对不上",
    "body": "相关省级同系统机关与本级承办环节送来的两份资料对不上：议题未呈现专业意见和重大风险，讨论材料片面。这周就要答复，你准备怎么办？\n依据：议题原件、专业意见与责任分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关",
     "先研究事实和权限明确的部分；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "议题原件、专业意见与责任分工",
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
    "text": "完整研究事实与风险，专业审批和个案处理仍由有权机关",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究事实和权限明确的部分；余下部分定好承办人和完成时限",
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
   "index": 0,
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
  ],
  "facts": {
   "issue": "本镇承办机构与县级主管单位送来的两份资料对不上：议题未呈现专业意见和重大风险，讨论材料片面。这周就要答复，你准备怎么办？",
   "basis": "议题原件、专业意见与责任分工。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "party-lead.F4.0.1",
  "title": "委员会重大事项履责：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "委员会重大事项履责：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：议题未呈现专业意见和重大风险，讨论材料片面。人手只够做一部分，你打算怎么安排？\n依据：议题原件、专业意见与责任分工。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，再安排剩下的工作",
     "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "county": {
    "title": "委员会重大事项履责：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：议题未呈现专业意见和重大风险，讨论材料片面。人手只够做一部分，你打算怎么安排？\n依据：议题原件、专业意见与责任分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，再安排剩下的工作",
     "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "city": {
    "title": "委员会重大事项履责：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：议题未呈现专业意见和重大风险，讨论材料片面。人手只够做一部分，你打算怎么安排？\n依据：议题原件、专业意见与责任分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，再安排剩下的工作",
     "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级委员会重大事项统筹：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：议题未呈现专业意见和重大风险，讨论材料片面。人手只够做一部分，你打算怎么安排？\n依据：议题原件、专业意见与责任分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，再安排剩下的工作",
     "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央重大事项议事服务：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：议题未呈现专业意见和重大风险，讨论材料片面。人手只够做一部分，你打算怎么安排？\n依据：议题原件、专业意见与责任分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，再安排剩下的工作",
     "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "议题原件、专业意见与责任分工",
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
    "text": "完整研究事实与风险，专业审批和个案处理仍由有权机关，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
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
   "index": 0,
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
  ],
  "facts": {
   "issue": "新一轮工作要开始了，却发现：议题未呈现专业意见和重大风险，讨论材料片面。人手只够做一部分，你打算怎么安排？",
   "basis": "议题原件、专业意见与责任分工。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "party-lead.F4.0.3",
  "title": "委员会重大事项履责：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "委员会重大事项履责：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：议题未呈现专业意见和重大风险，讨论材料片面。工作卡在这里，等你拿主意。\n依据：议题原件、专业意见与责任分工。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，把双方分歧说清楚",
     "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "county": {
    "title": "委员会重大事项履责：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：议题未呈现专业意见和重大风险，讨论材料片面。工作卡在这里，等你拿主意。\n依据：议题原件、专业意见与责任分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，把双方分歧说清楚",
     "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "委员会重大事项履责：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：议题未呈现专业意见和重大风险，讨论材料片面。工作卡在这里，等你拿主意。\n依据：议题原件、专业意见与责任分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，把双方分歧说清楚",
     "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级委员会重大事项统筹：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：议题未呈现专业意见和重大风险，讨论材料片面。工作卡在这里，等你拿主意。\n依据：议题原件、专业意见与责任分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，把双方分歧说清楚",
     "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央重大事项议事服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：议题未呈现专业意见和重大风险，讨论材料片面。工作卡在这里，等你拿主意。\n依据：议题原件、专业意见与责任分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，把双方分歧说清楚",
     "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "议题原件、专业意见与责任分工",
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
    "text": "完整研究事实与风险，专业审批和个案处理仍由有权机关，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究事实和权限明确的部分；剩下的分期推进，每期定死时限",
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
   "index": 0,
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：议题未呈现专业意见和重大风险，讨论材料片面。工作卡在这里，等你拿主意。",
   "basis": "议题原件、专业意见与责任分工。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "party-lead.F4.0.4",
  "title": "委员会重大事项履责：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "委员会重大事项履责：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：议题未呈现专业意见和重大风险，讨论材料片面。这周还得说明情况，你准备怎么办？\n依据：议题原件、专业意见与责任分工。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，如实说明还没弄清的地方",
     "先研究事实和权限明确的部分；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "委员会重大事项履责：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：议题未呈现专业意见和重大风险，讨论材料片面。这周还得说明情况，你准备怎么办？\n依据：议题原件、专业意见与责任分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，如实说明还没弄清的地方",
     "先研究事实和权限明确的部分；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "委员会重大事项履责：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：议题未呈现专业意见和重大风险，讨论材料片面。这周还得说明情况，你准备怎么办？\n依据：议题原件、专业意见与责任分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，如实说明还没弄清的地方",
     "先研究事实和权限明确的部分；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级委员会重大事项统筹：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：议题未呈现专业意见和重大风险，讨论材料片面。这周还得说明情况，你准备怎么办？\n依据：议题原件、专业意见与责任分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，如实说明还没弄清的地方",
     "先研究事实和权限明确的部分；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央重大事项议事服务：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：议题未呈现专业意见和重大风险，讨论材料片面。这周还得说明情况，你准备怎么办？\n依据：议题原件、专业意见与责任分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，如实说明还没弄清的地方",
     "先研究事实和权限明确的部分；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "议题原件、专业意见与责任分工",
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
    "text": "完整研究事实与风险，专业审批和个案处理仍由有权机关，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究事实和权限明确的部分；余下部分定好承办人和完成时限",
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
   "index": 0,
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
  ],
  "facts": {
   "issue": "本来准备沿用上次的结果，新资料却显示：议题未呈现专业意见和重大风险，讨论材料片面。这周还得说明情况，你准备怎么办？",
   "basis": "议题原件、专业意见与责任分工。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "party-lead.F4.0.5",
  "title": "委员会重大事项履责：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "委员会重大事项履责：现在能算办完吗",
    "body": "本镇承办机构与县级主管单位说事情已经办完，你却发现：议题未呈现专业意见和重大风险，讨论材料片面。有人建议先算完成、以后再补，你会怎么选？\n依据：议题原件、专业意见与责任分工。\n边界：超出本镇职责，报县级主管机关。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，没做完就继续处理",
     "先研究事实和权限明确的部分；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "town",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "county": {
    "title": "委员会重大事项履责：现在能算办完吗",
    "body": "本机关承办单位与同级协作机关说事情已经办完，你却发现：议题未呈现专业意见和重大风险，讨论材料片面。有人建议先算完成、以后再补，你会怎么选？\n依据：议题原件、专业意见与责任分工。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，没做完就继续处理",
     "先研究事实和权限明确的部分；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "city": {
    "title": "委员会重大事项履责：现在能算办完吗",
    "body": "相关县级同系统机关与本级承办环节说事情已经办完，你却发现：议题未呈现专业意见和重大风险，讨论材料片面。有人建议先算完成、以后再补，你会怎么选？\n依据：议题原件、专业意见与责任分工。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，没做完就继续处理",
     "先研究事实和权限明确的部分；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级委员会重大事项统筹：现在能算办完吗",
    "body": "相关市级同系统机关与本级承办环节说事情已经办完，你却发现：议题未呈现专业意见和重大风险，讨论材料片面。有人建议先算完成、以后再补，你会怎么选？\n依据：议题原件、专业意见与责任分工。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，没做完就继续处理",
     "先研究事实和权限明确的部分；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "议题原件、专业意见与责任分工",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央重大事项议事服务：现在能算办完吗",
    "body": "相关省级同系统机关与本级承办环节说事情已经办完，你却发现：议题未呈现专业意见和重大风险，讨论材料片面。有人建议先算完成、以后再补，你会怎么选？\n依据：议题原件、专业意见与责任分工。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "完整研究事实与风险，专业审批和个案处理仍由有权机关，没做完就继续处理",
     "先研究事实和权限明确的部分；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "议题原件、专业意见与责任分工",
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
    "text": "完整研究事实与风险，专业审批和个案处理仍由有权机关，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先研究事实和权限明确的部分；余项立台账，逐项写明责任人和节点",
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
   "index": 0,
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
  ],
  "facts": {
   "issue": "本镇承办机构与县级主管单位说事情已经办完，你却发现：议题未呈现专业意见和重大风险，讨论材料片面。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "议题原件、专业意见与责任分工。",
   "rule": "超出本镇职责，报县级主管机关。",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "duty-office.F4.2.0",
  "title": "机关会议材料：说法对不上",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关会议材料：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：正式议题包混入未审定版本。这周就要答复，你准备怎么办？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件",
     "先分发已确认有效的正文；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关会议材料：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：正式议题包混入未审定版本。这周就要答复，你准备怎么办？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件",
     "先分发已确认有效的正文；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关会议材料：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：正式议题包混入未审定版本。这周就要答复，你准备怎么办？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件",
     "先分发已确认有效的正文；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关会议材料：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：正式议题包混入未审定版本。这周就要答复，你准备怎么办？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件",
     "先分发已确认有效的正文；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关会议材料：说法对不上",
    "body": "本机关有关承办环节送来的两份资料对不上：正式议题包混入未审定版本。这周就要答复，你准备怎么办？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件",
     "先分发已确认有效的正文；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "删掉对不上的记录，按汇总表答复已经没有问题"
    ],
    "evidence": "审定稿、附件目录与分发范围",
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
    "text": "核清版本与权限，按审定范围制作会议件",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分发已确认有效的正文；余项立台账，逐项写明责任人和节点",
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
   "index": 2,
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
   "issue": "本机关有关承办环节送来的两份资料对不上：正式议题包混入未审定版本。这周就要答复，你准备怎么办？",
   "basis": "审定稿、附件目录与分发范围。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "duty-office.F4.2.1",
  "title": "机关会议材料：先做哪一部分",
  "source": "own",
  "bandScenes": {
   "town": {
    "title": "机关会议材料：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：正式议题包混入未审定版本。人手只够做一部分，你打算怎么安排？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，再安排剩下的工作",
     "先分发已确认有效的正文；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "own"
   },
   "county": {
    "title": "机关会议材料：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：正式议题包混入未审定版本。人手只够做一部分，你打算怎么安排？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，再安排剩下的工作",
     "先分发已确认有效的正文；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "own"
   },
   "city": {
    "title": "机关会议材料：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：正式议题包混入未审定版本。人手只够做一部分，你打算怎么安排？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，再安排剩下的工作",
     "先分发已确认有效的正文；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "own"
   },
   "province": {
    "title": "省级机关会议材料：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：正式议题包混入未审定版本。人手只够做一部分，你打算怎么安排？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，再安排剩下的工作",
     "先分发已确认有效的正文；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "own"
   },
   "central": {
    "title": "中央机关会议材料：先做哪一部分",
    "body": "新一轮工作要开始了，却发现：正式议题包混入未审定版本。人手只够做一部分，你打算怎么安排？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，再安排剩下的工作",
     "先分发已确认有效的正文；余项立台账，逐项写明责任人和节点",
     "把原件和不同意见交给能作决定的人，先等回复",
     "把没做的也算完成，不说明人手和时间缺口"
    ],
    "evidence": "审定稿、附件目录与分发范围",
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
    "text": "核清版本与权限，按审定范围制作会议件，再安排剩下的工作",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分发已确认有效的正文；余下部分定好承办人和完成时限",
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
   "index": 2,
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
   "issue": "新一轮工作要开始了，却发现：正式议题包混入未审定版本。人手只够做一部分，你打算怎么安排？",
   "basis": "审定稿、附件目录与分发范围。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "duty-office.F4.2.2",
  "title": "机关会议材料：事情还没解决",
  "source": "people",
  "bandScenes": {
   "town": {
    "title": "机关会议材料：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：正式议题包混入未审定版本。你准备怎么向对方说明情况？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，回头问问是否真的解决",
     "先分发已确认有效的正文；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "people"
   },
   "county": {
    "title": "机关会议材料：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：正式议题包混入未审定版本。你准备怎么向对方说明情况？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，回头问问是否真的解决",
     "先分发已确认有效的正文；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "people"
   },
   "city": {
    "title": "机关会议材料：事情还没解决",
    "body": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：正式议题包混入未审定版本。你准备怎么向对方说明情况？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，回头问问是否真的解决",
     "先分发已确认有效的正文；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "people"
   },
   "province": {
    "title": "省级机关会议材料：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：正式议题包混入未审定版本。你准备怎么向对方说明情况？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，回头问问是否真的解决",
     "先分发已确认有效的正文；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "people"
   },
   "central": {
    "title": "中央机关会议材料：事情还没解决",
    "body": "好几个地方都反映，事情没有报告里说的那么顺利。这次发现：正式议题包混入未审定版本。你准备怎么向对方说明情况？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，回头问问是否真的解决",
     "先分发已确认有效的正文；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "有回复就算解决，不再理会对方的追问"
    ],
    "evidence": "审定稿、附件目录与分发范围",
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
    "text": "核清版本与权限，按审定范围制作会议件，回头问问是否真的解决",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分发已确认有效的正文；剩下的分期推进，每期定死时限",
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
   "index": 2,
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
  ],
  "facts": {
   "issue": "对方又来反映，事情并没有像上次回复说的那样解决。这次发现：正式议题包混入未审定版本。你准备怎么向对方说明情况？",
   "basis": "审定稿、附件目录与分发范围。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "duty-office.F4.2.3",
  "title": "机关会议材料：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "town": {
    "title": "机关会议材料：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：正式议题包混入未审定版本。工作卡在这里，等你拿主意。\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，把双方分歧说清楚",
     "先分发已确认有效的正文；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "county": {
    "title": "机关会议材料：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：正式议题包混入未审定版本。工作卡在这里，等你拿主意。\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，把双方分歧说清楚",
     "先分发已确认有效的正文；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "city": {
    "title": "机关会议材料：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：正式议题包混入未审定版本。工作卡在这里，等你拿主意。\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，把双方分歧说清楚",
     "先分发已确认有效的正文；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省级机关会议材料：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：正式议题包混入未审定版本。工作卡在这里，等你拿主意。\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，把双方分歧说清楚",
     "先分发已确认有效的正文；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央机关会议材料：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：正式议题包混入未审定版本。工作卡在这里，等你拿主意。\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，把双方分歧说清楚",
     "先分发已确认有效的正文；没办完的列张清单，写明谁接手、何时交",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "审定稿、附件目录与分发范围",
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
    "text": "核清版本与权限，按审定范围制作会议件，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分发已确认有效的正文；剩余事项排好先后，责任落到具体的人",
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
   "index": 2,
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
   "issue": "合作双方各信一套资料，谁也说服不了谁：正式议题包混入未审定版本。工作卡在这里，等你拿主意。",
   "basis": "审定稿、附件目录与分发范围。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "材料是本周新收到的，会前已送各位传阅。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "duty-office.F4.2.4",
  "title": "机关会议材料：又查出了问题",
  "source": "bureau",
  "bandScenes": {
   "town": {
    "title": "机关会议材料：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：正式议题包混入未审定版本。这周还得说明情况，你准备怎么办？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，如实说明还没弄清的地方",
     "先分发已确认有效的正文；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "bureau"
   },
   "county": {
    "title": "机关会议材料：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：正式议题包混入未审定版本。这周还得说明情况，你准备怎么办？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，如实说明还没弄清的地方",
     "先分发已确认有效的正文；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "bureau"
   },
   "city": {
    "title": "机关会议材料：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：正式议题包混入未审定版本。这周还得说明情况，你准备怎么办？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，如实说明还没弄清的地方",
     "先分发已确认有效的正文；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "bureau"
   },
   "province": {
    "title": "省级机关会议材料：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：正式议题包混入未审定版本。这周还得说明情况，你准备怎么办？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，如实说明还没弄清的地方",
     "先分发已确认有效的正文；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "bureau"
   },
   "central": {
    "title": "中央机关会议材料：又查出了问题",
    "body": "本来准备沿用上次的结果，新资料却显示：正式议题包混入未审定版本。这周还得说明情况，你准备怎么办？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，如实说明还没弄清的地方",
     "先分发已确认有效的正文；余下部分定好承办人和完成时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "照搬上次结果，不写新发现的问题"
    ],
    "evidence": "审定稿、附件目录与分发范围",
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
    "text": "核清版本与权限，按审定范围制作会议件，如实说明还没弄清的地方",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分发已确认有效的正文；剩余事项排好先后，责任落到具体的人",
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
   "index": 2,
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
   "issue": "本来准备沿用上次的结果，新资料却显示：正式议题包混入未审定版本。这周还得说明情况，你准备怎么办？",
   "basis": "审定稿、附件目录与分发范围。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "议题由分管领导点名上会，要求本次给出明确意见。",
   "stake": "拍板越权，记录在案；议题搁置，下次例会优先重议。"
  },
  "genre": "meeting"
 },
 {
  "id": "duty-office.F4.2.5",
  "title": "机关会议材料：现在能算办完吗",
  "source": "key",
  "bandScenes": {
   "town": {
    "title": "机关会议材料：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：正式议题包混入未审定版本。有人建议先算完成、以后再补，你会怎么选？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，没做完就继续处理",
     "先分发已确认有效的正文；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "town",
    "sceneScale": "unit",
    "targetBands": [
     "town"
    ],
    "source": "key"
   },
   "county": {
    "title": "机关会议材料：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：正式议题包混入未审定版本。有人建议先算完成、以后再补，你会怎么选？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，没做完就继续处理",
     "先分发已确认有效的正文；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "county",
    "sceneScale": "unit",
    "targetBands": [
     "county"
    ],
    "source": "key"
   },
   "city": {
    "title": "机关会议材料：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：正式议题包混入未审定版本。有人建议先算完成、以后再补，你会怎么选？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，没做完就继续处理",
     "先分发已确认有效的正文；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "city",
    "sceneScale": "unit",
    "targetBands": [
     "city"
    ],
    "source": "key"
   },
   "province": {
    "title": "省级机关会议材料：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：正式议题包混入未审定版本。有人建议先算完成、以后再补，你会怎么选？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，没做完就继续处理",
     "先分发已确认有效的正文；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审定稿、附件目录与分发范围",
    "band": "province",
    "sceneScale": "unit",
    "targetBands": [
     "province"
    ],
    "source": "key"
   },
   "central": {
    "title": "中央机关会议材料：现在能算办完吗",
    "body": "本机关有关承办环节说事情已经办完，你却发现：正式议题包混入未审定版本。有人建议先算完成、以后再补，你会怎么选？\n依据：审定稿、附件目录与分发范围。\n边界：仅办本机关资料、组织与保障；业务决定交有权机关。",
    "actions": [
     "核清版本与权限，按审定范围制作会议件，没做完就继续处理",
     "先分发已确认有效的正文；未完成部分约好交接时间和经办人",
     "把原件和不同意见交给能作决定的人，先等回复",
     "先算办完，再把补材料的日期写到前面"
    ],
    "evidence": "审定稿、附件目录与分发范围",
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
    "text": "核清版本与权限，按审定范围制作会议件，没做完就继续处理",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先分发已确认有效的正文；余下部分定好承办人和完成时限",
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
   "index": 2,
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
   "issue": "本机关有关承办环节说事情已经办完，你却发现：正式议题包混入未审定版本。有人建议先算完成、以后再补，你会怎么选？",
   "basis": "审定稿、附件目录与分发范围。",
   "rule": "仅办本机关资料、组织与保障；业务决定交有权机关。",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 },
 {
  "id": "office.FN.legislative-service",
  "title": "规范文件会签与立法衔接：双方谈不拢",
  "source": "cross",
  "bandScenes": {
   "county": {
    "title": "规范文件会签与立法衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：讨论稿把一条需经法定程序确定的制度写成已经通过，配发版本没有注明约束范围。工作卡在这里，等你拿主意。\n依据：会签意见、程序清单、送审版本。\n边界：跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
    "actions": [
     "厘清委员会内部规则与国家立法的适用范围，按权限报请会签，不替代法定审议，把双方分歧说清楚",
     "先更正确认为程序错置的标注；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "会签意见、程序清单、送审版本",
    "band": "county",
    "sceneScale": "local",
    "targetBands": [
     "town"
    ],
    "source": "cross"
   },
   "city": {
    "title": "规范文件会签与立法衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：讨论稿把一条需经法定程序确定的制度写成已经通过，配发版本没有注明约束范围。工作卡在这里，等你拿主意。\n依据：会签意见、程序清单、送审版本。\n边界：下级落实对接县级政府或同系统主管机关，不越级指挥村镇。",
    "actions": [
     "厘清委员会内部规则与国家立法的适用范围，按权限报请会签，不替代法定审议，把双方分歧说清楚",
     "先更正确认为程序错置的标注；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "会签意见、程序清单、送审版本",
    "band": "city",
    "sceneScale": "local",
    "targetBands": [
     "county"
    ],
    "source": "cross"
   },
   "province": {
    "title": "省域重要文件程序衔接：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：讨论稿把一条需经法定程序确定的制度写成已经通过，配发版本没有注明约束范围。工作卡在这里，等你拿主意。\n依据：会签意见、程序清单、送审版本。\n边界：地方落实对接市级政府或同系统主管机关，再衔接县级。",
    "actions": [
     "厘清委员会内部规则与国家立法的适用范围，按权限报请会签，不替代法定审议，把双方分歧说清楚",
     "先更正确认为程序错置的标注；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "会签意见、程序清单、送审版本",
    "band": "province",
    "sceneScale": "regional",
    "targetBands": [
     "city"
    ],
    "source": "cross"
   },
   "central": {
    "title": "中央委员会内部法规与国家立法协调服务：双方谈不拢",
    "body": "合作双方各信一套资料，谁也说服不了谁：讨论稿把一条需经法定程序确定的制度写成已经通过，配发版本没有注明约束范围。工作卡在这里，等你拿主意。\n依据：会签意见、程序清单、送审版本。\n边界：地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。",
    "actions": [
     "厘清委员会内部规则与国家立法的适用范围，按权限报请会签，不替代法定审议，把双方分歧说清楚",
     "先更正确认为程序错置的标注；剩下的分期推进，每期定死时限",
     "把原件和不同意见交给能作决定的人，先等回复",
     "采用一方说法，删去另一方意见，记录为双方同意"
    ],
    "evidence": "会签意见、程序清单、送审版本",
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
    "text": "厘清委员会内部规则与国家立法的适用范围，按权限报请会签，不替代法定审议，把双方分歧说清楚",
    "mods": {}
   },
   {
    "act": "condition",
    "text": "先更正确认为程序错置的标注；余下部分定好承办人和完成时限",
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
   "functionKey": "office.legislative-service",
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
  ],
  "facts": {
   "issue": "合作双方各信一套资料，谁也说服不了谁：讨论稿把一条需经法定程序确定的制度写成已经通过，配发版本没有注明约束范围。工作卡在这里，等你拿主意。",
   "basis": "会签意见、程序清单、送审版本。",
   "rule": "跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。",
   "origin": "该议题上次例会讨论过，因意见分歧暂缓表决。",
   "stake": "会上定调即成纪要，事后翻改须说明理由；议而不决，问题继续挂账。"
  },
  "genre": "meeting"
 }
];
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
