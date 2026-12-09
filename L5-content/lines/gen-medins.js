/* ============================================================================
 * L5-content/lines/gen-medins.js —— 4:1:1:2 配平生成模板（10 张）
 * 由 _dev/gen-batch.js 生成：框架 × 线内簇词组合，确定性输出，逐张过 T.check。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.addTemplates([
    {
      "id": "medins.C1.b",
      "line": "medins",
      "affair": "clerical",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "livelihood",
      "source": "own",
      "urgency": 0,
      "priority": 1,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}摸底表两边的数对不上",
      "body": "上级要的{subject}摸底表下班前要报。{dept}报来的数和台账差了一截，经办人说台账是去年的，今年新增的还没录进去。表上还有两个空栏，问就是「不好填」。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "dept": {
          "kind": "dept"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟核实增量后重编摸底表：逐项比对底册，补齐空栏，把差异依据一并报送；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟分列新旧口径报送摸底表：已核数据形成正式表，新增数据另附待核清单，保住报送时点但暂不合并总数；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟转报口径疑点请示：列明台账与来报数的冲突，申请核定依据后再填报；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "伪造当年摸底表：沿用上年数据只改日期，隐瞒今年尚未核实的情况"
        }
      ]
    },
    {
      "id": "medins.C4.b",
      "line": "medins",
      "affair": "clerical",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "livelihood",
      "source": "own",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的材料缺了两样，电话催到第三回",
      "body": "{org}来办{subject}的手续，材料缺了必备的两样。对方说「跑了两趟了」，电话里已经带了火气。窗口按规定退件，人却不走，非要个准话。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "org": {
          "kind": "org"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟实行补件协办后受理：一次列清缺件，帮助调取或网上补齐，齐备当天安排办理；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟实行预约补件办理：出一次性告知单，约定补齐后的受理时间，由申请人补件以保留现有窗口人力；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟依规退回申请：书面说明必备材料缺失及补齐路径，待齐备后重新受理；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "违规收件冒充材料齐备：明知缺少必备材料仍登记受理，把补件责任留给申请人"
        }
      ]
    },
    {
      "id": "medins.C5.a",
      "line": "medins",
      "affair": "clerical",
      "phase": 5,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "livelihood",
      "source": "own",
      "urgency": 0,
      "priority": 1,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{amount}的报销单压了一周",
      "body": "一张{amount}的差旅报销单在你手里压了一周：票据有一张连号，住宿标准超了半档。经办的同事说「大家都这么报」，财务说「你签了字才能过」。",
      "slots": {
        "amount": {
          "kind": "money"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟按核实后的合法金额结报：核减超标住宿，核验连号票据并附说明，确认无误后办理；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟拆分报销申请：先结清票据无疑且符合标准的部分，连号票据单列待核，换取部分款项尽早到账；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟退回报销单复核：书面列明票据疑点和超标项目，待经办补证、财务核验后再办理；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "放行存疑报销：忽略连号票据和住宿超标，按原金额签报支付"
        }
      ]
    },
    {
      "id": "medins.C7.b",
      "line": "medins",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "livelihood",
      "source": "own",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的月报要报，数还没核",
      "body": "{subject}的月报下午四点前要报。{dept}报上来的数比上月猛增一截，电话问，对方说「按领导要求调的」。你核还是不核？",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "dept": {
          "kind": "dept"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟核清异常增量再报月报：逐项追溯原始数据，把调整依据和核验结果附表说明；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟按已核实数据报月报：将异常增量另列待核，保住报送时点但暂不计入本期总数；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟上报数据口径争议：附原报数和异常清单，请主管业务口明确核定标准后补报；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "迁就领导要求虚报增量：照填未经核实的调整数，把纠错留到下月"
        }
      ]
    },
    {
      "id": "medins.D1.a",
      "line": "medins",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "livelihood",
      "source": "own",
      "urgency": 0,
      "priority": 1,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "领导点了{subject}，科室报来两个思路",
      "body": "主要领导在会上点了{subject}，科室连夜报来两个思路：一个求稳，按既有政策打磨；一个求亮点，要出新提法。两个都能写，预算差着一大截。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "推荐经成本论证的实施思路：并列两案成本与风险，明确倾向和资金边界，报主要领导审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "采用既有政策内的稳妥思路：压缩新增投入，把创新提法列入储备，以减少预算压力换取较少亮点"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提请会议研究两案：原样列明分歧和预算差额，暂不确定实施方向"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "揣测领导偏好确定思路：忽略成本论证，只按最后一句讲话的语气包装材料"
        }
      ]
    },
    {
      "id": "medins.D2.a",
      "line": "medins",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "livelihood",
      "source": "own",
      "urgency": 0,
      "priority": 2,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的两个方案，两位分管意见相左",
      "body": "{subject}的两个方案分别得了两位分管领导的认可：一个要快，先干起来；一个要稳，把程序走足。协调会开到一半，谁也没说服谁。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按合法前提确定实施方案：核清两案程序、资金和工期，形成建议并提请有权会议裁定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "选择程序完备方案分段推进：先落实合法前期工作，接受较慢进度换取程序确定性"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提请主要领导协调分歧：将两位分管意见及风险并列报送，获得审定意见前暂缓实施"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按领导级别替代合法性审查：以级别高者的意见改材料，不核程序风险"
        }
      ]
    },
    {
      "id": "medins.M3.b",
      "line": "medins",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "livelihood",
      "source": "cross",
      "urgency": 0,
      "priority": 2,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的牵头权，两个部门都不要",
      "body": "关于{subject}的整治任务，文件里写「相关部门按职责配合」，可真到分工时，两个部门都说主责在对方。任务眼看要砸在手里，只能上会定。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按法定职责确定牵头单位：主责、配合事项和时限逐条入纪要，职责不明部分报上级明确"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "设联合工作组分段承办：两家各负责本职范围内的任务，以增加协调成本换取不让一家承担全部工作"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "上报职责争议请示：附两家职权依据和任务清单，待上级明确主责后再分工"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "推卸整治牵头责任：故意不列主责和时限，等上级点名才应付"
        }
      ]
    },
    {
      "id": "medins.C4.c",
      "line": "medins",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "livelihood",
      "source": "people",
      "urgency": 1,
      "priority": 1,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "服务大厅为{subject}的事吵起来了",
      "body": "上午十点，大厅里为{subject}的事吵了起来，{count}个号还没叫，队伍里先乱了。有人说「昨天就来过，白跑」。保安看着你，等你拿主意。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "count": {
          "kind": "count"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟恢复窗口办理并逐号处理积压：现场核清重复跑件原因，能办即办，不能办的书面告知并留联络方式；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟开临时接待台分流：按事项分类收件，复杂争议预约专门办理，以增加等候环节换取大厅继续运转；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟启动秩序维护程序：登记争议件并报大厅负责人，原窗口按号办理，争议结论待审定；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "谎报设备故障关闭大厅：用卷帘门挡住申请人，把积压和服务责任推到改天"
        }
      ]
    },
    {
      "id": "medins.E5.b",
      "line": "medins",
      "affair": "service",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "livelihood",
      "source": "people",
      "urgency": 2,
      "priority": 1,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "系统瘫了半小时，大厅堵了{count}人",
      "body": "业务系统上午瘫了半小时，{subject}的窗口全停，大厅堵了{count}多人。有人拍桌子，有人录像，说「要发到网上去」。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "count": {
          "kind": "count"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "开启合规人工收件并抢修系统：按号登记材料，保护数据，恢复后依序录入并反馈"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "转入预约办理：公布故障与恢复预估，为群众安排重新办理时段，以延后办件换取避免重复录入风险"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "启动系统故障报告程序：暂停依赖系统的办件，登记等候人员并报技术负责人处置"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按闹事程度插队办件：拒绝建立故障办理秩序，谁吵闹就优先照顾谁"
        }
      ]
    },
    {
      "id": "medins.D6.a",
      "line": "medins",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "livelihood",
      "source": "people",
      "urgency": 1,
      "priority": 2,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "一封{count}人签名的联名信",
      "body": "一封关于{subject}的联名信送到了你办公室，{count}个签名按了红手印。信里说「反映了三次，回音一次比一次短」。落款是{place}。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "count": {
          "kind": "count"
        },
        "place": {
          "kind": "place"
        },
        "dept": {
          "kind": "dept"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "重启联名诉求核查并给出解决路径：约签名代表，核对三次办理记录，形成书面结论和执行时限"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按诉求分项办理：已查清且能解决的先答复，争议部分另列专项核查，以分次反馈换取部分问题尽早处理"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "依程序转交主管部门复核：登记联名信并要求书面情况，待复核结果再作实体答复"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "伪造已处理记录压下联名信：沿用旧答复标记办结，掩盖三次反映仍无结果的事实"
        }
      ]
    }
  ], 'medins');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
