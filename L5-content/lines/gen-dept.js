/* ============================================================================
 * L5-content/lines/gen-dept.js —— 4:1:1:2 配平生成模板（162 张）
 * 由 _dev/gen-batch.js 生成：框架 × 线内簇词组合，确定性输出，逐张过 T.check。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.addTemplates([
    {
      "id": "dept.D6.b",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
    },
    {
      "id": "dept.P6.h",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的积案，拖了{days}没结果",
      "body": "{subject}的群众积案在台账上挂了{days}，两次督办都回了「正在协调」。你把三次办理记录调出来看，问题卡在两个部门互相等。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "明确主责并限期办结积案：当面分清两部门职责，列办理节点，每周核查进度直至办结"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把积案拆成可独立办理的事项：各部门先完成本职部分，交叉争议另行协调，以分段办结换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "批转分管领导协调：附三次办理记录及职责争议，获得审定意见前暂不确定实体处置"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "篡改台账掩盖积案：只把正在协调换成持续推进，虚构办理进展"
        }
      ]
    },
    {
      "id": "dept.C1.d",
      "line": "dept",
      "affair": "clerical",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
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
      "id": "dept.C4.e",
      "line": "dept",
      "affair": "clerical",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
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
      "id": "dept.C5.b",
      "line": "dept",
      "affair": "clerical",
      "phase": 5,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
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
      "id": "dept.C7.b",
      "line": "dept",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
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
      "id": "dept.D1.b",
      "line": "dept",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
      "id": "dept.D2.b",
      "line": "dept",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
      "id": "dept.D4.d",
      "line": "dept",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 1,
      "priority": 1,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": true,
        "corrupt": false,
        "frontline": false
      },
      "title": "一份会签单在你这里卡了{days}",
      "body": "{subject}的会签单在两个科室之间来回踢了{days}：一个说要先看资金，一个说要先看用地。眼看节点要过，谁也不肯先落笔。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "确定依法会签的顺序和节点：核清资金、用地审查的前置关系，各科室书面签意见，逾期报负责人协调"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "并行征集会签意见：两科各审本职事项，分歧单独上报，以增加协调工作换取缩短串行等候"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "转报会签程序争议：附来回退件记录，请负责人确定前置要求，审定前暂不签发"
        },
        {
          "tier": "poor",
          "mods": {
            "overreach": 1
          },
          decide: 'improper', advance: true, "text": "冒签两科室的会签意见：代替有权审核人签字，未经审查就把事项送去实施"
        }
      ]
    },
    {
      "id": "dept.D5.d",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
      "title": "{amount}的资金，三个单位都伸了手",
      "body": "{subject}的{amount}资金盘子就这么多，三个单位报的需求加起来超了一倍。都说是刚需，都有文件依据。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "amount": {
          "kind": "money"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按政策刚性与绩效排序分配资金：核清三家依据和进度，形成方案上会，公示分配理由"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按合规项目的最低可实施规模分批拨付：先保障各家独立可成的部分，以缩减单家当期规模换取多项同时推进"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提请会议裁定资金缺口：并列三家依据和可用盘子，暂不确定各家额度"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "徇情分配资金：谁催得紧就优先给谁，忽略政策标准和其他单位的合理需求"
        }
      ]
    },
    {
      "id": "dept.D6.d",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 1,
      "priority": 2,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}被点了名，整改报告{days}内要报",
      "body": "上级督查把{subject}点了名，整改报告{days}内要报。{dept}的初稿全是「高度重视、立行立改」，具体措施一条没有。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        },
        "dept": {
          "kind": "dept"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按问题清单落实整改：逐条确定责任人、时限与销号证据，形成可核验的报告"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "分期整改并如实报告：先完成可立即纠正的问题，复杂事项列专项计划，以延长全部销号时间换取措施可执行"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回空泛整改稿重报：按督查要求列明缺项，待责任单位提供事实和方案后再报送"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "淡化问题伪装整改：把明确问题改称个别现象，回避责任和销号证据"
        }
      ]
    },
    {
      "id": "dept.E2.b",
      "line": "dept",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
      "title": "上会材料会前一天还没齐",
      "body": "明天上会研究{subject}，材料还缺{dept}的那部分。对方说经办出差了，材料「周五前给」。会期改不得，主要领导等着要结论。",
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
          decide: 'accomplish', "text": "补齐关键材料后依法议决：联系经办远程提供证据，会前分送完整议案供审议"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分议题安排会议：材料齐备的部分按期研究，缺证部分另列待议，以缩小本次议决范围换取会议如期进行"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "申请暂缓该议题：书面说明缺失材料及影响，提请会议主持人决定延期安排"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "隐瞒材料缺项强行议决：用口头许诺代替必需依据，推动会议通过未经论证的事项"
        }
      ]
    },
    {
      "id": "dept.E3.b",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
      "title": "科务会上为{subject}吵起来了",
      "body": "科务会研究{subject}，两位老科员意见相反：一个说按惯例办，一个说按新规定办。新规定是去年发的，惯例是十年的。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按现行规定统一办理：列明新旧差异和合法过渡安排，报分管备案后执行"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "保留现行规则允许的存量过渡：旧案按明确过渡条款处理，新案适用新规，以暂不完全统一换取减少存量调整成本"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提请业务口解释规则适用：附惯例与新规冲突点，确认前暂缓争议案件"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "任意沿用惯例规避新规：明知现行规定已生效，仍按熟悉的旧办法放行"
        }
      ]
    },
    {
      "id": "dept.E5.d",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 1,
      "priority": 0,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "三个人五摊活，{subject}的活没人干",
      "body": "科里三个人五摊活，{subject}的经办休产假，活全压在剩下的人身上。加班到晚上十点，还是漏了一件急件。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "调整分工并申请临时支援：列五摊工作的重要度，落实借调、过渡责任和急件节点"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "压减非必要任务保障急件：将可延期工作申请顺延，由现有人手保住法定时限，以减少当期工作量换取避免持续超负荷"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "上报人员缺口请示安排：附漏件情况和工作清单，按现有职责处理，新增任务待负责人决定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "隐瞒无人承办的工作：不交接也不上报，等任务出问题再把责任推给休假经办人"
        }
      ]
    },
    {
      "id": "dept.E7.b",
      "line": "dept",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的台账入账晚了两个月",
      "body": "{subject}的台账按月该入账，四月起的还没录。经办说「忙忘了」，现在月报要用，历史数和报表对不上。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按原始凭证补录欠账：注明真实补录时间和原因，重核月报并建立月末对账节点"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "分段补录并分列历史差额：先恢复本月账目，历史两月单列专项核对，以延后历史归并换取当前月报可核验"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "上报台账与月报差异：附欠录期间和原始凭证，请业务口确认更正报送程序"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "倒填台账伪造一致：按报表数字补造记录，隐去两个月未入账的事实"
        }
      ]
    },
    {
      "id": "dept.M3.b",
      "line": "dept",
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
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的两个方案摆上会",
      "body": "班子会研究{subject}，两个方案：一个花钱少见效慢，一个投入大但有亮点。分管领导各推各的，列席的科室长都不敢先表态。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "择定经风险和资金论证的方案：核清两案依据，依法集体议决，落选方案转储备并说明理由"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "选择低投入分阶段实施：先保证可独立见效的部分，亮点留作后续扩展，以较慢见效换取较低财政压力"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓议决并要求补充论证：明确两案缺证清单与复议时点，本次不确定实施方案"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按私人亲疏拍板方案：以与分管领导的关系替代风险和资金论证"
        }
      ]
    },
    {
      "id": "dept.M5.b",
      "line": "dept",
      "affair": "deliberative",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的盘子怎么切，等你拍板",
      "body": "{subject}的年度盘子摆上会：保障运转是刚性，创建亮点要加码，偿债支出不能拖。三块加起来超了收入一成。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按法定刚性支出平衡年度盘子：保障运转和偿债，压减一般支出，新增事项落实来源再安排"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把亮点项目转入后续年度：本年只保运转与偿债，以失去当期创建成果换取不形成收入缺口"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提请预算会议研究缺口：并列三块支出与收入约束，审定前暂不签批新增安排"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "承诺无合法来源的全部支出：把当期缺口挪到明年，违规放大支出承诺"
        }
      ]
    },
    {
      "id": "dept.M6.d",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的问责名单，报上来三个人",
      "body": "{subject}出了纰漏，{dept}报来的问责名单是三个基层经办。可你了解，方案是班子定的，经办只是照办。名单签不签？",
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
          decide: 'accomplish', "text": "按决策与执行链条重新定责：核清班子决定和经办执行依据，该上追的依法列入"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "将查实的执行问题与决策责任分案核查：先处理有充分证据的部分，决策环节另行取证，以较晚形成全案结论换取先纠正已明问题"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回问责名单补充调查：列明决策环节遗漏，待有权机构认定责任后再签批"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "让基层替班子担责：明知方案由班子决定仍签批原名单，掩盖决策责任"
        }
      ]
    },
    {
      "id": "dept.P2.b",
      "line": "dept",
      "affair": "deliberative",
      "phase": 2,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}要上会，先过你这一关",
      "body": "{subject}的方案按程序上会前送你把关。材料很厚，但核心的就一条：钱从哪来没落实。分管领导催着排议题。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "补实资金来源再安排议题：退回资金缺口并附替代路径，具备合法实施条件后上会"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "缩减为已落实资金的首期方案：删除无来源投入，以减少本次实施规模换取成熟部分可以上会"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓议题并提请资金论证：将缺口报会议主持人，资金条件明确后重新排期"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "隐去资金缺口强推议决：明知来源未定仍把方案作为成熟议题安排通过"
        }
      ]
    },
    {
      "id": "dept.P3.b",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的议题，会上两种声音",
      "body": "常委会审议{subject}，一种意见要抓紧干，一种意见要再等等看。分管领导讲完，大家都看你。",
      "slots": {
        "subject": {
          "kind": "word", "words": ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']
        , "words": ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']}
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "确定有风险边界的实施方案：核清依据与退出条件，集体议决后明确责任和执行节点"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "选择小范围试点：验证效果后再扩围，以较晚全面见效换取可控投入和风险"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓议决并安排专项调研：列缺证问题和下次会议时点，本次不确定实施方向"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "推给分管领导自行违规实施：回避集体议决，把未经确定的方案直接交其执行"
        }
      ]
    },
    {
      "id": "dept.P6.d",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的问责议题，材料送到你案头",
      "body": "{subject}的问责材料按程序送你审：拟问责两人，其中一人是重要岗位的骨干。分管领导的意见是「往前追一追」。",
      "slots": {
        "subject": {
          "kind": "word", "words": ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按事实与纪法确定问责：核实两人职责和行为，依法履行调查、告知与审议程序"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把查实事项与待核事项分案处理：证据充分的依法先处理，争议部分另行调查，以延后全案结论换取不拖住已明责任"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回问责材料补证：就向前追责的依据提请有权机构复核，结论未定前暂不议决"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "徇私压下骨干问责议题：因岗位重要而遮掩责任，不让依法问责进入审议"
        }
      ]
    },
    {
      "id": "dept.C1.e",
      "line": "dept",
      "affair": "clerical",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "statistics",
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
      "id": "dept.C4.f",
      "line": "dept",
      "affair": "clerical",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "statistics",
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
      "id": "dept.C5.d",
      "line": "dept",
      "affair": "clerical",
      "phase": 5,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "statistics",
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
      "id": "dept.C7.d",
      "line": "dept",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "statistics",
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
      "id": "dept.D1.d",
      "line": "dept",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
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
      "id": "dept.D2.d",
      "line": "dept",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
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
      "id": "dept.D4.e",
      "line": "dept",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "statistics",
      "source": "own",
      "urgency": 1,
      "priority": 1,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": true,
        "corrupt": false,
        "frontline": false
      },
      "title": "一份会签单在你这里卡了{days}",
      "body": "{subject}的会签单在两个科室之间来回踢了{days}：一个说要先看资金，一个说要先看用地。眼看节点要过，谁也不肯先落笔。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "确定依法会签的顺序和节点：核清资金、用地审查的前置关系，各科室书面签意见，逾期报负责人协调"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "并行征集会签意见：两科各审本职事项，分歧单独上报，以增加协调工作换取缩短串行等候"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "转报会签程序争议：附来回退件记录，请负责人确定前置要求，审定前暂不签发"
        },
        {
          "tier": "poor",
          "mods": {
            "overreach": 1
          },
          decide: 'improper', advance: true, "text": "冒签两科室的会签意见：代替有权审核人签字，未经审查就把事项送去实施"
        }
      ]
    },
    {
      "id": "dept.D5.e",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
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
      "title": "{amount}的资金，三个单位都伸了手",
      "body": "{subject}的{amount}资金盘子就这么多，三个单位报的需求加起来超了一倍。都说是刚需，都有文件依据。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "amount": {
          "kind": "money"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按政策刚性与绩效排序分配资金：核清三家依据和进度，形成方案上会，公示分配理由"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按合规项目的最低可实施规模分批拨付：先保障各家独立可成的部分，以缩减单家当期规模换取多项同时推进"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提请会议裁定资金缺口：并列三家依据和可用盘子，暂不确定各家额度"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "徇情分配资金：谁催得紧就优先给谁，忽略政策标准和其他单位的合理需求"
        }
      ]
    },
    {
      "id": "dept.D6.e",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "own",
      "urgency": 1,
      "priority": 2,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}被点了名，整改报告{days}内要报",
      "body": "上级督查把{subject}点了名，整改报告{days}内要报。{dept}的初稿全是「高度重视、立行立改」，具体措施一条没有。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        },
        "dept": {
          "kind": "dept"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按问题清单落实整改：逐条确定责任人、时限与销号证据，形成可核验的报告"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "分期整改并如实报告：先完成可立即纠正的问题，复杂事项列专项计划，以延长全部销号时间换取措施可执行"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回空泛整改稿重报：按督查要求列明缺项，待责任单位提供事实和方案后再报送"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "淡化问题伪装整改：把明确问题改称个别现象，回避责任和销号证据"
        }
      ]
    },
    {
      "id": "dept.E2.d",
      "line": "dept",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "statistics",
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
      "title": "上会材料会前一天还没齐",
      "body": "明天上会研究{subject}，材料还缺{dept}的那部分。对方说经办出差了，材料「周五前给」。会期改不得，主要领导等着要结论。",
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
          decide: 'accomplish', "text": "补齐关键材料后依法议决：联系经办远程提供证据，会前分送完整议案供审议"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分议题安排会议：材料齐备的部分按期研究，缺证部分另列待议，以缩小本次议决范围换取会议如期进行"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "申请暂缓该议题：书面说明缺失材料及影响，提请会议主持人决定延期安排"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "隐瞒材料缺项强行议决：用口头许诺代替必需依据，推动会议通过未经论证的事项"
        }
      ]
    },
    {
      "id": "dept.E3.d",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "statistics",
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
      "title": "科务会上为{subject}吵起来了",
      "body": "科务会研究{subject}，两位老科员意见相反：一个说按惯例办，一个说按新规定办。新规定是去年发的，惯例是十年的。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按现行规定统一办理：列明新旧差异和合法过渡安排，报分管备案后执行"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "保留现行规则允许的存量过渡：旧案按明确过渡条款处理，新案适用新规，以暂不完全统一换取减少存量调整成本"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提请业务口解释规则适用：附惯例与新规冲突点，确认前暂缓争议案件"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "任意沿用惯例规避新规：明知现行规定已生效，仍按熟悉的旧办法放行"
        }
      ]
    },
    {
      "id": "dept.E5.e",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "own",
      "urgency": 1,
      "priority": 0,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "三个人五摊活，{subject}的活没人干",
      "body": "科里三个人五摊活，{subject}的经办休产假，活全压在剩下的人身上。加班到晚上十点，还是漏了一件急件。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "调整分工并申请临时支援：列五摊工作的重要度，落实借调、过渡责任和急件节点"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "压减非必要任务保障急件：将可延期工作申请顺延，由现有人手保住法定时限，以减少当期工作量换取避免持续超负荷"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "上报人员缺口请示安排：附漏件情况和工作清单，按现有职责处理，新增任务待负责人决定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "隐瞒无人承办的工作：不交接也不上报，等任务出问题再把责任推给休假经办人"
        }
      ]
    },
    {
      "id": "dept.E7.d",
      "line": "dept",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的台账入账晚了两个月",
      "body": "{subject}的台账按月该入账，四月起的还没录。经办说「忙忘了」，现在月报要用，历史数和报表对不上。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按原始凭证补录欠账：注明真实补录时间和原因，重核月报并建立月末对账节点"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "分段补录并分列历史差额：先恢复本月账目，历史两月单列专项核对，以延后历史归并换取当前月报可核验"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "上报台账与月报差异：附欠录期间和原始凭证，请业务口确认更正报送程序"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "倒填台账伪造一致：按报表数字补造记录，隐去两个月未入账的事实"
        }
      ]
    },
    {
      "id": "dept.M3.d",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "{subject}的两个方案摆上会",
      "body": "班子会研究{subject}，两个方案：一个花钱少见效慢，一个投入大但有亮点。分管领导各推各的，列席的科室长都不敢先表态。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "择定经风险和资金论证的方案：核清两案依据，依法集体议决，落选方案转储备并说明理由"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "选择低投入分阶段实施：先保证可独立见效的部分，亮点留作后续扩展，以较慢见效换取较低财政压力"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓议决并要求补充论证：明确两案缺证清单与复议时点，本次不确定实施方案"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按私人亲疏拍板方案：以与分管领导的关系替代风险和资金论证"
        }
      ]
    },
    {
      "id": "dept.M5.d",
      "line": "dept",
      "affair": "deliberative",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "{subject}的盘子怎么切，等你拍板",
      "body": "{subject}的年度盘子摆上会：保障运转是刚性，创建亮点要加码，偿债支出不能拖。三块加起来超了收入一成。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按法定刚性支出平衡年度盘子：保障运转和偿债，压减一般支出，新增事项落实来源再安排"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把亮点项目转入后续年度：本年只保运转与偿债，以失去当期创建成果换取不形成收入缺口"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提请预算会议研究缺口：并列三块支出与收入约束，审定前暂不签批新增安排"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "承诺无合法来源的全部支出：把当期缺口挪到明年，违规放大支出承诺"
        }
      ]
    },
    {
      "id": "dept.M6.e",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "{subject}的问责名单，报上来三个人",
      "body": "{subject}出了纰漏，{dept}报来的问责名单是三个基层经办。可你了解，方案是班子定的，经办只是照办。名单签不签？",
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
          decide: 'accomplish', "text": "按决策与执行链条重新定责：核清班子决定和经办执行依据，该上追的依法列入"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "将查实的执行问题与决策责任分案核查：先处理有充分证据的部分，决策环节另行取证，以较晚形成全案结论换取先纠正已明问题"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回问责名单补充调查：列明决策环节遗漏，待有权机构认定责任后再签批"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "让基层替班子担责：明知方案由班子决定仍签批原名单，掩盖决策责任"
        }
      ]
    },
    {
      "id": "dept.P2.d",
      "line": "dept",
      "affair": "deliberative",
      "phase": 2,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "{subject}要上会，先过你这一关",
      "body": "{subject}的方案按程序上会前送你把关。材料很厚，但核心的就一条：钱从哪来没落实。分管领导催着排议题。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "补实资金来源再安排议题：退回资金缺口并附替代路径，具备合法实施条件后上会"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "缩减为已落实资金的首期方案：删除无来源投入，以减少本次实施规模换取成熟部分可以上会"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓议题并提请资金论证：将缺口报会议主持人，资金条件明确后重新排期"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "隐去资金缺口强推议决：明知来源未定仍把方案作为成熟议题安排通过"
        }
      ]
    },
    {
      "id": "dept.P3.d",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "{subject}的议题，会上两种声音",
      "body": "常委会审议{subject}，一种意见要抓紧干，一种意见要再等等看。分管领导讲完，大家都看你。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "确定有风险边界的实施方案：核清依据与退出条件，集体议决后明确责任和执行节点"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "选择小范围试点：验证效果后再扩围，以较晚全面见效换取可控投入和风险"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓议决并安排专项调研：列缺证问题和下次会议时点，本次不确定实施方向"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "推给分管领导自行违规实施：回避集体议决，把未经确定的方案直接交其执行"
        }
      ]
    },
    {
      "id": "dept.P6.e",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "{subject}的问责议题，材料送到你案头",
      "body": "{subject}的问责材料按程序送你审：拟问责两人，其中一人是重要岗位的骨干。分管领导的意见是「往前追一追」。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按事实与纪法确定问责：核实两人职责和行为，依法履行调查、告知与审议程序"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把查实事项与待核事项分案处理：证据充分的依法先处理，争议部分另行调查，以延后全案结论换取不拖住已明责任"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回问责材料补证：就向前追责的依据提请有权机构复核，结论未定前暂不议决"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "徇私压下骨干问责议题：因岗位重要而遮掩责任，不让依法问责进入审议"
        }
      ]
    },
    {
      "id": "dept.C1.f",
      "line": "dept",
      "affair": "clerical",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的初稿被圈了三处",
      "body": "你起草的{subject}初稿转到主任手里，圈了三处：一处要加数，一处要删说法，一处批了「再想想」。下午要报分管领导，改不完就得带着红圈去。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟逐项修改并提出可选方案：三处逐条改，拿不准的那处写两个方案供选，改完先请老同事过一眼再送；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟按明确批注完成修改：拿不准的保留真实疑点请主任复核，以少作判断换取稳妥审稿；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟报请确认争议修改处：附原稿与两种写法，待主任确定后定稿；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "忽略批注重复送原稿：把应补数据与不当说法原样上报，推卸核改责任"
        }
      ]
    },
    {
      "id": "dept.C4.g",
      "line": "dept",
      "affair": "clerical",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的台账和系统对不上",
      "body": "月底对账，{subject}的纸质台账、业务系统、财务报表三个数不一样。系统里有两笔是重复录入，台账上有一笔漏登。谁先错的已经说不清。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟逐笔核三账并留痕纠错：三本账逐笔核对，把重复和漏登的更正留痕，顺手写一条月度对账的流程建议；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟统一业务系统后同步其他账：以核实凭证为准纠正系统，再更新台账与财务，接受同步周期较长；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟提交三账差异复核：附重复与漏登证据，待财务和业务负责人确认调整依据；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "照报表改数掩盖差错：不核凭证，只把台账抹成一致逃检查"
        }
      ]
    },
    {
      "id": "dept.C5.e",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "C"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 0,
      "priority": 1,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的指标只剩三分之一，两边都在催",
      "body": "今年的{subject}指标只剩三分之一，{dept}说重点项目不能停，另一边说民生部分一条不能减。两头都有道理，谁也不肯让。",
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
          decide: 'accomplish', "text": "拟测算刚性需求并提出指标取舍：把指标余量和两个口子的刚性需求列在同一张表上，按轻重缓急排方案报领导定；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟保障最低需求后分期安排重点：基本民生优先，项目按合法余量分段推进，接受重点进度缩小；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟报请审定指标分配两案：列明余量与双方硬需求，请负责人定优先序；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按催促压力分指标：不核任务与剩余额度，谁催凶就先给谁"
        }
      ]
    },
    {
      "id": "dept.C7.e",
      "line": "dept",
      "affair": "clerical",
      "phase": 7,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "年终归档，{subject}的卷宗缺了三页",
      "body": "年终归档，{subject}的卷宗翻出来缺了三页签批单。经手人换了两茬，谁也说不清在哪。档案室说缺页的卷宗验收不过。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟核实缺页来源并如实补档：按经办记录逐笔补齐复印件并注明补档原因，写进归档说明；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟归档现存材料另列追查：经档案规则允许附缺页说明，后续补原件，接受卷宗完整性暂不足；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟报请审查缺页归档：附查找经过与可得复印件，待档案负责人确认补正路径；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "删目录掩盖缺三页：抹去签批单原有条目，伪装卷宗从未缺页"
        }
      ]
    },
    {
      "id": "dept.D1.e",
      "line": "dept",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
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
      "title": "{dept}的请示放了你三天",
      "body": "{dept}请示{subject}的文在你桌上放了三天：按政策能办，但今年口径收了，批了就是开先例。催办的电话已经打到办公室。",
      "slots": {
        "dept": {
          "kind": "dept"
        },
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核政策依据并提出合法办理意见：对照现行法规与口径，说明收紧依据是否合法，条件符合的不以怕开例拒办"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按现行合法标准分项办理：可核准部分正常办，有正式依据的限制部分暂缓，接受事项不能一次全部办成"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报请审查收紧口径依据：附原政策与新要求，请主要负责人审定适用范围"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "跳过必要审核私自批件：未经权限审查直接批准，用事后再谈口径掩盖越权"
        }
      ]
    },
    {
      "id": "dept.D2.e",
      "line": "dept",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的方案里有一条踩了线",
      "body": "{subject}的方案总体可行，但其中一条补助口径越了现行政策半步。起草科室说「别的地方都这么干」。签还是不签？",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "改合规条款并保留合法方案：把越线那一条改成合规口径，附政策依据退回修改，其余部分先过"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "删除补助条款改用服务支持：不突破政策额度，以合法公共服务替代现金补助，接受受益方式变化"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓越线方案上会：提交政策冲突请法制审核，合法修改完成再报"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "明知越线仍签补助：用其他地方也做的说法突破现行政策"
        }
      ]
    },
    {
      "id": "dept.D4.f",
      "line": "dept",
      "affair": "supervisory",
      "phase": 4,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 0,
      "priority": 1,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "现场核查和{dept}报的台账对不上",
      "body": "去现场核查{subject}，台账上写「已完成」，现场还是半拉子。{dept}的陪同人员一直打圆场，说「下个月肯定完」。",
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
          decide: 'accomplish', "text": "按实核查并限期复验：按现场实况写核查记录，要求限期整改并列入下月回头看"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "分段验收已完成部分：以现场证据确认真实成果，未完部分列整改计划，接受整体不能一次销号"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交现场与台账差异复核：附照片和原报表，请负责人审定后更正记录"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "降格表述掩盖半拉子工程：把未完成写成基本完成，让两家都免于解释"
        }
      ]
    },
    {
      "id": "dept.D5.f",
      "line": "dept",
      "affair": "deliberative",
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
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的指标不够分，得先拿方案",
      "body": "{subject}的年度指标缺口两成：按老办法切，两个重点单位明显不够；按新办法排，又怕别的单位有意见。方案得你先拿出来。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按保重点保基本提出指标两案：拟「保重点+保基本」两档方案，把取舍标准写清，提请班子会定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "保障基础后集中重点：各单位保最低需求，余量投成熟重点，接受一般项目延后"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交分配标准集体审议：附缺口和受益明细，待班子定合法比例"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按关系私下定指标：先与亲近单位谈妥，再拿既成分配让会议追认"
        }
      ]
    },
    {
      "id": "dept.D6.f",
      "line": "dept",
      "affair": "executive",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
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
      "title": "考核排名掉了，{subject}是短板",
      "body": "季度考核排名掉了两位，{subject}是主要短板。主要领导要求写说明，{dept}想按「客观因素」写，你看了觉得站不住。",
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
          decide: 'accomplish', "text": "核短板真实原因并定改进动作：把短板拆到具体事项和数，措施写成能考核的动作，报领导审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "集中整改可控事项：用原统计口径说明排名，优先补本部门能解决的短板，接受排名暂不恢复"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "申请考核数据复核：附真实数据与指标疑点，待上级确认后更正，不自行换算法"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "改算法规避掉位：只选有利统计范围制造进步，隐去原排名差距"
        }
      ]
    },
    {
      "id": "dept.E2.e",
      "line": "dept",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "两个会撞在同一天上午",
      "body": "{subject}的专题会和上级的视频会排在同一天上午，主要领导两个都要出席。办公室把排期的矛盾推给了你。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "协调排期并明确主持分工：和上级联系调整视频会时间；调不动就提出「领导出席视频会、专题会委托主持」的方案"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "改专题会到下午：保持上级视频会时间，依法更正通知，接受本部门参会人员调整行程"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报请领导确定参会安排：提交两会时段和授权主持方案，待审定后通知"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "任意让两会都改期：不核上级安排与参会成本，谁催得急就改谁的"
        }
      ]
    },
    {
      "id": "dept.E3.e",
      "line": "dept",
      "affair": "executive",
      "phase": 3,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的活没人想接",
      "body": "{subject}来了件不大不小的活，费时不出彩。科里两个人互相推：一个说手头有报表，一个说马上要下点。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "承接任务并明确两人分工：你先接住，按轻重分给两人搭手，完成后在周例会上把分工说清"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "指定主办配合限时完成：一人主办、另一人提供资料，接受主办负担较重"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "上报任务人力冲突：列两人现有任务与新活时限，待负责人定优先序"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "扣在手里故意拖：既不派人也不办理，把无亮点任务压到过期"
        }
      ]
    },
    {
      "id": "dept.E5.f",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
      "title": "{subject}的经费科目超了",
      "body": "半年还没过完，{subject}的经费科目已经用了八成。财务说超支要写说明，科室说后半年还有三件事等着花钱。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核预算并依法压支调剂：逐笔查已支与后续需求，必要调剂获批后执行，不自行挪科目"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "停缓非急支出保障硬任务：压缩后半年可延事项，必要支出申请合法调剂，接受工作安排减少"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报请审定经费调整：附余额与三件待支任务，请财务批准预算方案"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "把本年支出记到明年：跨期平账掩盖经费不足，伪造年度真实成本"
        }
      ]
    },
    {
      "id": "dept.E7.e",
      "line": "dept",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
      "title": "{subject}的年度总结，两个科室抢功劳",
      "body": "年度总结里{subject}的亮点该归谁？两个科室各写了一版，都说自己是主责。你看了原始分工，其实两家都只干了一半。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按真实分工写协作成果：按原始分工写实，主责配合都列上，总结里把协作机制写一句"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "采用共同成果署名：如实列双方工作，主责争议单列不夸大个人亮点，接受署名不分先后"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交贡献资料待核定：将原始分工和两稿报负责人审查后定总结"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "偏袒先报科室独占功劳：不看另一半贡献，直接用抢先稿压掉协作者"
        }
      ]
    },
    {
      "id": "dept.M3.e",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "临时加塞的{subject}议题",
      "body": "明天班子会的议程排定了，分管领导临时要求加{subject}的议题，材料今晚才送来。办公室问你怎么排。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "安排讨论并完善提前审阅：合法允许列入讨论时发材料供委员审阅，本次只交流意见，正式表决留材料齐备后"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "保留原议程单独安排专题讨论：不临时加塞正式决策，另开合规讨论会，接受处理时间延后"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓临时议题上会：列材料晚到与缺项事实，待会务规则条件齐备再排"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "现看现定跳审议程序：没有必要审阅与完整材料就当天表决"
        }
      ]
    },
    {
      "id": "dept.M5.e",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{amount}的大额支出等你签批",
      "body": "{subject}的一笔{amount}支出按规定要你签批。财务核了形式要件都齐，可你记得这笔事在班子会上没议过。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "amount": {
          "kind": "money"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "补齐集体决策后签支出：先补上会程序再签，让办公室把议题列入下次班子会"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分紧急且授权内支出：仅按制度允许的独立必要事项办理，其余大额支出等会议，接受支付分批"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓签批提交班子会：附形式凭证与缺少决策记录，待合法审议后付款"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "擅签应集体议的大额款：绕开班子决策直接支付，让程序事后补"
        }
      ]
    },
    {
      "id": "dept.M6.f",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "督查组要来，{subject}是必看点",
      "body": "上级督查组下周到，{subject}是必看点位。{dept}问要不要「把墙面先粉一粉」。你记得这块去年刚整过，问题还在。",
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
          decide: 'accomplish', "text": "据实迎检并说明未完整改：按现状迎检，把整改中的事项和时限做成展板讲清楚"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "集中完成可即时整改项：真实修复最急三项，其他按期限展示待办，接受现场仍有未完成"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报送原貌与整改计划待复核：请督查按真实状态检查，不先自行宣告完成"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "粉墙遮丑并虚填完成：只修外观不解决老问题，台账却全部销号"
        }
      ]
    },
    {
      "id": "dept.P2.e",
      "line": "dept",
      "affair": "deliberative",
      "phase": 2,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "office_affairs",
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
      "title": "{subject}的人选，两位候选摆不平",
      "body": "{subject}的负责人空缺，组织部门报来两个人选：一个资历老、稳；一个能力强、有争议。会前的意见已经分成两拨。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核实实绩争议并按程序选任：把两人的实绩和反映逐条核实，按程序先议干部再定，争议点摆到桌面"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "依法安排合格者暂主持：不作正式定任，限期补足考察，接受岗位稳定性延后"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交候选人考察材料会审：把两人真实情况报组织程序，待审定后任用"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按活动勤快程度选负责人：无视能力实绩，把请托关系当任用依据"
        }
      ]
    },
    {
      "id": "dept.P3.e",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "office_affairs",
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
      "title": "上级来了新精神，{subject}要对表",
      "body": "上级新精神下来，{subject}的既定安排有两条要调。班子会前，几位委员先来找你探口风。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "对照新精神依法调整安排：按新精神逐条对表，该调的调，调整理由和影响写清，会上统一后再发文"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "停冲突条款保留合规部分：两条冲突停止，其余继续实施，接受调整分期完成"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交调整影响集体审议：附新旧对照与利益影响，待审定后统一发文"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "明知冲突仍按旧安排干：为省改动继续执行已不符合要求的做法"
        }
      ]
    },
    {
      "id": "dept.P6.f",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "督查汇报会，{subject}排在最后",
      "body": "督查汇报会开了一上午，轮到{subject}时已过饭点。材料念得干巴巴，问题部分一句带过。你打断了汇报。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "直接核问题并明确整改责任：让汇报跳过成绩直接讲问题和整改，当场点名两件拖而未决的事定责任"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "另设短时整改专题汇报：结束常规成绩汇报，专门安排问题与进度核验，接受当日不全部定结论"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回补齐问题材料再审：要求列真实未完项，待补稿后按程序确定措施"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "散会压掉未解决问题：不追问已知未决事项，让空泛成绩代替整改"
        }
      ]
    },
    {
      "id": "dept.C1.g",
      "line": "dept",
      "affair": "clerical",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "statistics",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的初稿被圈了三处",
      "body": "你起草的{subject}初稿转到主任手里，圈了三处：一处要加数，一处要删说法，一处批了「再想想」。下午要报分管领导，改不完就得带着红圈去。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟逐项修改并提出可选方案：三处逐条改，拿不准的那处写两个方案供选，改完先请老同事过一眼再送；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟按明确批注完成修改：拿不准的保留真实疑点请主任复核，以少作判断换取稳妥审稿；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟报请确认争议修改处：附原稿与两种写法，待主任确定后定稿；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "忽略批注重复送原稿：把应补数据与不当说法原样上报，推卸核改责任"
        }
      ]
    },
    {
      "id": "dept.C4.h",
      "line": "dept",
      "affair": "clerical",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "statistics",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的台账和系统对不上",
      "body": "月底对账，{subject}的纸质台账、业务系统、财务报表三个数不一样。系统里有两笔是重复录入，台账上有一笔漏登。谁先错的已经说不清。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟逐笔核三账并留痕纠错：三本账逐笔核对，把重复和漏登的更正留痕，顺手写一条月度对账的流程建议；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟统一业务系统后同步其他账：以核实凭证为准纠正系统，再更新台账与财务，接受同步周期较长；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟提交三账差异复核：附重复与漏登证据，待财务和业务负责人确认调整依据；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "照报表改数掩盖差错：不核凭证，只把台账抹成一致逃检查"
        }
      ]
    },
    {
      "id": "dept.C5.f",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "C"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "own",
      "urgency": 0,
      "priority": 1,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的指标只剩三分之一，两边都在催",
      "body": "今年的{subject}指标只剩三分之一，{dept}说重点项目不能停，另一边说民生部分一条不能减。两头都有道理，谁也不肯让。",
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
          decide: 'accomplish', "text": "拟测算刚性需求并提出指标取舍：把指标余量和两个口子的刚性需求列在同一张表上，按轻重缓急排方案报领导定；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟保障最低需求后分期安排重点：基本民生优先，项目按合法余量分段推进，接受重点进度缩小；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟报请审定指标分配两案：列明余量与双方硬需求，请负责人定优先序；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按催促压力分指标：不核任务与剩余额度，谁催凶就先给谁"
        }
      ]
    },
    {
      "id": "dept.C7.f",
      "line": "dept",
      "affair": "clerical",
      "phase": 7,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "statistics",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "年终归档，{subject}的卷宗缺了三页",
      "body": "年终归档，{subject}的卷宗翻出来缺了三页签批单。经手人换了两茬，谁也说不清在哪。档案室说缺页的卷宗验收不过。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟核实缺页来源并如实补档：按经办记录逐笔补齐复印件并注明补档原因，写进归档说明；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟归档现存材料另列追查：经档案规则允许附缺页说明，后续补原件，接受卷宗完整性暂不足；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟报请审查缺页归档：附查找经过与可得复印件，待档案负责人确认补正路径；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "删目录掩盖缺三页：抹去签批单原有条目，伪装卷宗从未缺页"
        }
      ]
    },
    {
      "id": "dept.D1.f",
      "line": "dept",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "statistics",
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
      "title": "{dept}的请示放了你三天",
      "body": "{dept}请示{subject}的文在你桌上放了三天：按政策能办，但今年口径收了，批了就是开先例。催办的电话已经打到办公室。",
      "slots": {
        "dept": {
          "kind": "dept"
        },
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核政策依据并提出合法办理意见：对照现行法规与口径，说明收紧依据是否合法，条件符合的不以怕开例拒办"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按现行合法标准分项办理：可核准部分正常办，有正式依据的限制部分暂缓，接受事项不能一次全部办成"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报请审查收紧口径依据：附原政策与新要求，请主要负责人审定适用范围"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "跳过必要审核私自批件：未经权限审查直接批准，用事后再谈口径掩盖越权"
        }
      ]
    },
    {
      "id": "dept.D2.f",
      "line": "dept",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "statistics",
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
      "title": "{subject}的方案里有一条踩了线",
      "body": "{subject}的方案总体可行，但其中一条补助口径越了现行政策半步。起草科室说「别的地方都这么干」。签还是不签？",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "改合规条款并保留合法方案：把越线那一条改成合规口径，附政策依据退回修改，其余部分先过"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "删除补助条款改用服务支持：不突破政策额度，以合法公共服务替代现金补助，接受受益方式变化"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓越线方案上会：提交政策冲突请法制审核，合法修改完成再报"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "明知越线仍签补助：用其他地方也做的说法突破现行政策"
        }
      ]
    },
    {
      "id": "dept.D4.g",
      "line": "dept",
      "affair": "supervisory",
      "phase": 4,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "own",
      "urgency": 0,
      "priority": 1,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "现场核查和{dept}报的台账对不上",
      "body": "去现场核查{subject}，台账上写「已完成」，现场还是半拉子。{dept}的陪同人员一直打圆场，说「下个月肯定完」。",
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
          decide: 'accomplish', "text": "按实核查并限期复验：按现场实况写核查记录，要求限期整改并列入下月回头看"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "分段验收已完成部分：以现场证据确认真实成果，未完部分列整改计划，接受整体不能一次销号"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交现场与台账差异复核：附照片和原报表，请负责人审定后更正记录"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "降格表述掩盖半拉子工程：把未完成写成基本完成，让两家都免于解释"
        }
      ]
    },
    {
      "id": "dept.D5.g",
      "line": "dept",
      "affair": "deliberative",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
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
      "title": "{subject}的指标不够分，得先拿方案",
      "body": "{subject}的年度指标缺口两成：按老办法切，两个重点单位明显不够；按新办法排，又怕别的单位有意见。方案得你先拿出来。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按保重点保基本提出指标两案：拟「保重点+保基本」两档方案，把取舍标准写清，提请班子会定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "保障基础后集中重点：各单位保最低需求，余量投成熟重点，接受一般项目延后"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交分配标准集体审议：附缺口和受益明细，待班子定合法比例"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按关系私下定指标：先与亲近单位谈妥，再拿既成分配让会议追认"
        }
      ]
    },
    {
      "id": "dept.D6.g",
      "line": "dept",
      "affair": "executive",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "statistics",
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
      "title": "考核排名掉了，{subject}是短板",
      "body": "季度考核排名掉了两位，{subject}是主要短板。主要领导要求写说明，{dept}想按「客观因素」写，你看了觉得站不住。",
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
          decide: 'accomplish', "text": "核短板真实原因并定改进动作：把短板拆到具体事项和数，措施写成能考核的动作，报领导审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "集中整改可控事项：用原统计口径说明排名，优先补本部门能解决的短板，接受排名暂不恢复"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "申请考核数据复核：附真实数据与指标疑点，待上级确认后更正，不自行换算法"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "改算法规避掉位：只选有利统计范围制造进步，隐去原排名差距"
        }
      ]
    },
    {
      "id": "dept.E2.f",
      "line": "dept",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "两个会撞在同一天上午",
      "body": "{subject}的专题会和上级的视频会排在同一天上午，主要领导两个都要出席。办公室把排期的矛盾推给了你。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "协调排期并明确主持分工：和上级联系调整视频会时间；调不动就提出「领导出席视频会、专题会委托主持」的方案"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "改专题会到下午：保持上级视频会时间，依法更正通知，接受本部门参会人员调整行程"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报请领导确定参会安排：提交两会时段和授权主持方案，待审定后通知"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "任意让两会都改期：不核上级安排与参会成本，谁催得急就改谁的"
        }
      ]
    },
    {
      "id": "dept.E3.f",
      "line": "dept",
      "affair": "executive",
      "phase": 3,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的活没人想接",
      "body": "{subject}来了件不大不小的活，费时不出彩。科里两个人互相推：一个说手头有报表，一个说马上要下点。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "承接任务并明确两人分工：你先接住，按轻重分给两人搭手，完成后在周例会上把分工说清"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "指定主办配合限时完成：一人主办、另一人提供资料，接受主办负担较重"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "上报任务人力冲突：列两人现有任务与新活时限，待负责人定优先序"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "扣在手里故意拖：既不派人也不办理，把无亮点任务压到过期"
        }
      ]
    },
    {
      "id": "dept.E5.g",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "statistics",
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
      "title": "{subject}的经费科目超了",
      "body": "半年还没过完，{subject}的经费科目已经用了八成。财务说超支要写说明，科室说后半年还有三件事等着花钱。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核预算并依法压支调剂：逐笔查已支与后续需求，必要调剂获批后执行，不自行挪科目"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "停缓非急支出保障硬任务：压缩后半年可延事项，必要支出申请合法调剂，接受工作安排减少"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报请审定经费调整：附余额与三件待支任务，请财务批准预算方案"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "把本年支出记到明年：跨期平账掩盖经费不足，伪造年度真实成本"
        }
      ]
    },
    {
      "id": "dept.E7.f",
      "line": "dept",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "statistics",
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
      "title": "{subject}的年度总结，两个科室抢功劳",
      "body": "年度总结里{subject}的亮点该归谁？两个科室各写了一版，都说自己是主责。你看了原始分工，其实两家都只干了一半。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按真实分工写协作成果：按原始分工写实，主责配合都列上，总结里把协作机制写一句"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "采用共同成果署名：如实列双方工作，主责争议单列不夸大个人亮点，接受署名不分先后"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交贡献资料待核定：将原始分工和两稿报负责人审查后定总结"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "偏袒先报科室独占功劳：不看另一半贡献，直接用抢先稿压掉协作者"
        }
      ]
    },
    {
      "id": "dept.M3.f",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "临时加塞的{subject}议题",
      "body": "明天班子会的议程排定了，分管领导临时要求加{subject}的议题，材料今晚才送来。办公室问你怎么排。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "安排讨论并完善提前审阅：合法允许列入讨论时发材料供委员审阅，本次只交流意见，正式表决留材料齐备后"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "保留原议程单独安排专题讨论：不临时加塞正式决策，另开合规讨论会，接受处理时间延后"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓临时议题上会：列材料晚到与缺项事实，待会务规则条件齐备再排"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "现看现定跳审议程序：没有必要审阅与完整材料就当天表决"
        }
      ]
    },
    {
      "id": "dept.M5.f",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "{amount}的大额支出等你签批",
      "body": "{subject}的一笔{amount}支出按规定要你签批。财务核了形式要件都齐，可你记得这笔事在班子会上没议过。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "amount": {
          "kind": "money"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "补齐集体决策后签支出：先补上会程序再签，让办公室把议题列入下次班子会"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分紧急且授权内支出：仅按制度允许的独立必要事项办理，其余大额支出等会议，接受支付分批"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓签批提交班子会：附形式凭证与缺少决策记录，待合法审议后付款"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "擅签应集体议的大额款：绕开班子决策直接支付，让程序事后补"
        }
      ]
    },
    {
      "id": "dept.M6.g",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "督查组要来，{subject}是必看点",
      "body": "上级督查组下周到，{subject}是必看点位。{dept}问要不要「把墙面先粉一粉」。你记得这块去年刚整过，问题还在。",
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
          decide: 'accomplish', "text": "据实迎检并说明未完整改：按现状迎检，把整改中的事项和时限做成展板讲清楚"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "集中完成可即时整改项：真实修复最急三项，其他按期限展示待办，接受现场仍有未完成"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报送原貌与整改计划待复核：请督查按真实状态检查，不先自行宣告完成"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "粉墙遮丑并虚填完成：只修外观不解决老问题，台账却全部销号"
        }
      ]
    },
    {
      "id": "dept.P2.f",
      "line": "dept",
      "affair": "deliberative",
      "phase": 2,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "statistics",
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
      "title": "{subject}的人选，两位候选摆不平",
      "body": "{subject}的负责人空缺，组织部门报来两个人选：一个资历老、稳；一个能力强、有争议。会前的意见已经分成两拨。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核实实绩争议并按程序选任：把两人的实绩和反映逐条核实，按程序先议干部再定，争议点摆到桌面"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "依法安排合格者暂主持：不作正式定任，限期补足考察，接受岗位稳定性延后"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交候选人考察材料会审：把两人真实情况报组织程序，待审定后任用"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按活动勤快程度选负责人：无视能力实绩，把请托关系当任用依据"
        }
      ]
    },
    {
      "id": "dept.P3.f",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "statistics",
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
      "title": "上级来了新精神，{subject}要对表",
      "body": "上级新精神下来，{subject}的既定安排有两条要调。班子会前，几位委员先来找你探口风。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "对照新精神依法调整安排：按新精神逐条对表，该调的调，调整理由和影响写清，会上统一后再发文"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "停冲突条款保留合规部分：两条冲突停止，其余继续实施，接受调整分期完成"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交调整影响集体审议：附新旧对照与利益影响，待审定后统一发文"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "明知冲突仍按旧安排干：为省改动继续执行已不符合要求的做法"
        }
      ]
    },
    {
      "id": "dept.P6.g",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "督查汇报会，{subject}排在最后",
      "body": "督查汇报会开了一上午，轮到{subject}时已过饭点。材料念得干巴巴，问题部分一句带过。你打断了汇报。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "直接核问题并明确整改责任：让汇报跳过成绩直接讲问题和整改，当场点名两件拖而未决的事定责任"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "另设短时整改专题汇报：结束常规成绩汇报，专门安排问题与进度核验，接受当日不全部定结论"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回补齐问题材料再审：要求列真实未完项，待补稿后按程序确定措施"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "散会压掉未解决问题：不追问已知未决事项，让空泛成绩代替整改"
        }
      ]
    },
    {
      "id": "dept.M3.g",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "id": "dept.D5.h",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "cross",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的配套资金，财政和主管部门在等对方",
      "body": "{subject}的上级资金已到，可配套部分财政说「先看部门意见」，主管部门说「先看财政盘子」。项目单位两项材料都交了{days}，工等不起。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "明确配套资金后安排实施：核对财政余量与主管部门依据，形成书面出资方案报有权领导审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按已落实资金缩减首期规模：先做可独立验收的一段，剩余配套另列申请，以缩小当期产出换取开工条件确定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "上报配套资金争议：附两家意见和项目工期，配套未定前暂缓相关实施"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "强令项目单位垫资开工：绕过资金落实和审批条件，要求手续以后补办"
        }
      ]
    },
    {
      "id": "dept.P3.g",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的建议案，两个部门各答各的",
      "body": "关于{subject}的建议案转来两份答复：主管部门说「条件不成熟」，协办部门说「建议很好」。代表那边已经第二次催问办理结果。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "形成统一办理结论答复代表：逐条明确办、缓、不办及依据，协调两部门后当面说明"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分建议分项答复：成熟部分立即交办，争议部分单独列待论证清单，以暂不整体答复换取部分建议落地"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回两部门会商重报：要求就分歧形成联合意见，审定前暂不转发结论"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "把互相矛盾的答复直接转给代表：不作协调也不说明依据，将厘清分歧的责任推给代表"
        }
      ]
    },
    {
      "id": "dept.E5.h",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "cross",
      "urgency": 0,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{dept}的配合函到了，要人要数据",
      "body": "{dept}发来配合函：{subject}的专项要借你科里一人、还要三年内的全套数据，{days}内回函。人本来就紧，数据里还有两块涉敏的。",
      "slots": {
        "dept": {
          "kind": "dept"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按程序借调并提供合规数据：明确借调期限，分类审核共享与脱敏范围，回函写清责任边界"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "用定期数据交付代替整人借调：只提供非敏数据及专题答疑，以较慢协作换取保住本科室承办人力"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "回函申请缩小协作范围：列人员不足与涉敏依据，请双方负责人确认借调和数据授权后再办"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "故意扣压配合函推卸协作：不回函也不上报，等对方反复催促才应付"
        }
      ]
    },
    {
      "id": "dept.M3.h",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "id": "dept.D5.i",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "cross",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的配套资金，财政和主管部门在等对方",
      "body": "{subject}的上级资金已到，可配套部分财政说「先看部门意见」，主管部门说「先看财政盘子」。项目单位两项材料都交了{days}，工等不起。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "明确配套资金后安排实施：核对财政余量与主管部门依据，形成书面出资方案报有权领导审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按已落实资金缩减首期规模：先做可独立验收的一段，剩余配套另列申请，以缩小当期产出换取开工条件确定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "上报配套资金争议：附两家意见和项目工期，配套未定前暂缓相关实施"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "强令项目单位垫资开工：绕过资金落实和审批条件，要求手续以后补办"
        }
      ]
    },
    {
      "id": "dept.P3.h",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "{subject}的建议案，两个部门各答各的",
      "body": "关于{subject}的建议案转来两份答复：主管部门说「条件不成熟」，协办部门说「建议很好」。代表那边已经第二次催问办理结果。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "形成统一办理结论答复代表：逐条明确办、缓、不办及依据，协调两部门后当面说明"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分建议分项答复：成熟部分立即交办，争议部分单独列待论证清单，以暂不整体答复换取部分建议落地"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回两部门会商重报：要求就分歧形成联合意见，审定前暂不转发结论"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "把互相矛盾的答复直接转给代表：不作协调也不说明依据，将厘清分歧的责任推给代表"
        }
      ]
    },
    {
      "id": "dept.E5.i",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "cross",
      "urgency": 0,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{dept}的配合函到了，要人要数据",
      "body": "{dept}发来配合函：{subject}的专项要借你科里一人、还要三年内的全套数据，{days}内回函。人本来就紧，数据里还有两块涉敏的。",
      "slots": {
        "dept": {
          "kind": "dept"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按程序借调并提供合规数据：明确借调期限，分类审核共享与脱敏范围，回函写清责任边界"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "用定期数据交付代替整人借调：只提供非敏数据及专题答疑，以较慢协作换取保住本科室承办人力"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "回函申请缩小协作范围：列人员不足与涉敏依据，请双方负责人确认借调和数据授权后再办"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "故意扣压配合函推卸协作：不回函也不上报，等对方反复催促才应付"
        }
      ]
    },
    {
      "id": "dept.M3.i",
      "line": "dept",
      "affair": "executive",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
      "source": "cross",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}联合行动，进驻名单把不准",
      "body": "{subject}的联合行动定了日子，两家单位的进驻名单对不上：一家要全面查，一家只查重点。行动前一晚，方案还没合成一份。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "依法合并名单并明确重点权限：按「名单合并、重点优先」合成一份，权限内当场定，越权事项一律砍掉"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "缩小首轮为共同重点：先查两家都在权限内的重点对象，其余另核依据，接受覆盖范围减少"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交检查范围争议审核：附两家清单与依据，待联合行动负责人审定后进驻"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "照外单位名单不核权限：明知可能越权仍全部上门，事后将责任推给提供名单者"
        }
      ]
    },
    {
      "id": "dept.D5.j",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
      "source": "cross",
      "urgency": 0,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{org}一个月被查了四回，投诉到了你这里",
      "body": "{org}把投诉信转到了你手上：一个月里四拨人上门检查{subject}，各部门都有依据。企业说「厂门快被查穿了」。",
      "slots": {
        "org": {
          "kind": "org"
        },
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核频次并推进综合查一次：把四家单位的检查依据和频次核一遍，推行「综合查一次」，结果互认"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "合并同类保留必要专查：同项结果互认，法定独立专项依法保留，接受仍可能多次上门"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交重复检查协调请示：附四次依据与时间，待相关部门审定统一计划"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "拿手续齐全拒绝协调：不查重复与扰企问题，只让企业无条件配合"
        }
      ]
    },
    {
      "id": "dept.P3.i",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "office_affairs",
      "source": "cross",
      "urgency": 0,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的联席机制空转半年",
      "body": "{subject}的联席会议制度挂了牌，半年只开过一次会，纪要上的三项任务一项没动。牵头单位说「约不齐人」，你决定在常委会上把这事提一提。",
      "slots": {
        "subject": {
          "kind": "word", "words": ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']
        , "words": ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']}
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "会审空转机制并落实督办：把联席机制运行情况列入常委会议题，定召集频次和追责口径，纪要任务逐项销号"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "缩小会商频次强化任务反馈：保留必要联席会议，以书面节点跟踪取代频繁召集，接受部分协调转线上"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交机制运行监督议题：附未完成纪要与召集障碍，请有权会议审定整改责任"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "包庇机制空转责任：明知半年任务未动仍放弃督办，保留空牌子"
        }
      ]
    },
    {
      "id": "dept.E5.j",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "cross",
      "urgency": 1,
      "priority": 0,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的活被摊到科里，没商量",
      "body": "{subject}的专项整治分解表里，你科里多了三项任务，是牵头部门按「谁相关谁参与」摊来的。科里人手本来就满。",
      "slots": {
        "subject": {
          "kind": "word", "words": ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按职责核任务并据理反馈：按职责把三项理一遍：该接的接，不该接的书面说明依据，别闷头全吞"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "承接授权内任务并申请支援：明确本部门两项可做，超职责项退回协调，接受内部负担增加"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报请审定新增任务分工：列三项职责依据与人员缺口，等待分管确定后执行"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "虚填整治台账：不做实际任务，只把记录填成能对账的完成结果"
        }
      ]
    },
    {
      "id": "dept.M3.j",
      "line": "dept",
      "affair": "executive",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "statistics",
      "source": "cross",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}联合行动，进驻名单把不准",
      "body": "{subject}的联合行动定了日子，两家单位的进驻名单对不上：一家要全面查，一家只查重点。行动前一晚，方案还没合成一份。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "依法合并名单并明确重点权限：按「名单合并、重点优先」合成一份，权限内当场定，越权事项一律砍掉"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "缩小首轮为共同重点：先查两家都在权限内的重点对象，其余另核依据，接受覆盖范围减少"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交检查范围争议审核：附两家清单与依据，待联合行动负责人审定后进驻"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "照外单位名单不核权限：明知可能越权仍全部上门，事后将责任推给提供名单者"
        }
      ]
    },
    {
      "id": "dept.D5.k",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "statistics",
      "source": "cross",
      "urgency": 0,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{org}一个月被查了四回，投诉到了你这里",
      "body": "{org}把投诉信转到了你手上：一个月里四拨人上门检查{subject}，各部门都有依据。企业说「厂门快被查穿了」。",
      "slots": {
        "org": {
          "kind": "org"
        },
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核频次并推进综合查一次：把四家单位的检查依据和频次核一遍，推行「综合查一次」，结果互认"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "合并同类保留必要专查：同项结果互认，法定独立专项依法保留，接受仍可能多次上门"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交重复检查协调请示：附四次依据与时间，待相关部门审定统一计划"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "拿手续齐全拒绝协调：不查重复与扰企问题，只让企业无条件配合"
        }
      ]
    },
    {
      "id": "dept.P3.j",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "statistics",
      "source": "cross",
      "urgency": 0,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的联席机制空转半年",
      "body": "{subject}的联席会议制度挂了牌，半年只开过一次会，纪要上的三项任务一项没动。牵头单位说「约不齐人」，你决定在常委会上把这事提一提。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "会审空转机制并落实督办：把联席机制运行情况列入常委会议题，定召集频次和追责口径，纪要任务逐项销号"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "缩小会商频次强化任务反馈：保留必要联席会议，以书面节点跟踪取代频繁召集，接受部分协调转线上"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提交机制运行监督议题：附未完成纪要与召集障碍，请有权会议审定整改责任"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "包庇机制空转责任：明知半年任务未动仍放弃督办，保留空牌子"
        }
      ]
    },
    {
      "id": "dept.E5.l",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "cross",
      "urgency": 1,
      "priority": 0,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的活被摊到科里，没商量",
      "body": "{subject}的专项整治分解表里，你科里多了三项任务，是牵头部门按「谁相关谁参与」摊来的。科里人手本来就满。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按职责核任务并据理反馈：按职责把三项理一遍：该接的接，不该接的书面说明依据，别闷头全吞"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "承接授权内任务并申请支援：明确本部门两项可做，超职责项退回协调，接受内部负担增加"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报请审定新增任务分工：列三项职责依据与人员缺口，等待分管确定后执行"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "虚填整治台账：不做实际任务，只把记录填成能对账的完成结果"
        }
      ]
    },
    {
      "id": "dept.D6.h",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
    },
    {
      "id": "dept.P6.i",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的积案，拖了{days}没结果",
      "body": "{subject}的群众积案在台账上挂了{days}，两次督办都回了「正在协调」。你把三次办理记录调出来看，问题卡在两个部门互相等。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "明确主责并限期办结积案：当面分清两部门职责，列办理节点，每周核查进度直至办结"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把积案拆成可独立办理的事项：各部门先完成本职部分，交叉争议另行协调，以分段办结换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "批转分管领导协调：附三次办理记录及职责争议，获得审定意见前暂不确定实体处置"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "篡改台账掩盖积案：只把正在协调换成持续推进，虚构办理进展"
        }
      ]
    },
    {
      "id": "dept.D6.i",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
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
    },
    {
      "id": "dept.P6.j",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "{subject}的积案，拖了{days}没结果",
      "body": "{subject}的群众积案在台账上挂了{days}，两次督办都回了「正在协调」。你把三次办理记录调出来看，问题卡在两个部门互相等。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "明确主责并限期办结积案：当面分清两部门职责，列办理节点，每周核查进度直至办结"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把积案拆成可独立办理的事项：各部门先完成本职部分，交叉争议另行协调，以分段办结换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "批转分管领导协调：附三次办理记录及职责争议，获得审定意见前暂不确定实体处置"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "篡改台账掩盖积案：只把正在协调换成持续推进，虚构办理进展"
        }
      ]
    },
    {
      "id": "dept.C4.l",
      "line": "dept",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 1,
      "priority": 0,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{person}的投诉件在你这里超期了",
      "body": "{person}反映{subject}问题的投诉件，按规定{days}内要答复。经办科室报来的答复稿是「已转有关部门研究」，没有结论也没有时限。",
      "slots": {
        "person": {
          "kind": "person"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟重拟有依据的投诉答复：核清事实并写明结论、办理路径和时限，向当事人说明超期原因；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟分次答复投诉事项：已查实部分先作明确答复，未查清部分列补查安排，以暂不全部结论换取先回应可解决的问题；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟退回无结论答复稿复核：书面列出缺失依据，报负责人确认延期和告知程序后再办理；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "把签收当作投诉办结：照发无结论旧稿，未经实质处理就销号"
        }
      ]
    },
    {
      "id": "dept.M5.j",
      "line": "dept",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 2,
      "priority": 2,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "接访日，{count}拨群众堵在门口",
      "body": "接访日一开门，{count}拨群众先后到：都是{subject}的事，诉求一条比一条急。{person}把一面锦旗和一封感谢信放在门口，说「上次的事办好了，这次再帮帮我们」。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "count": {
          "kind": "count"
        },
        "person": {
          "kind": "person"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "当面定可办理事项并跟踪落实：逐拨听取诉求，明确结论、主责和时限，一周内回访"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按诉求类别联合交办：集中同类问题给主管单位处理，以减少逐案面谈换取集中解决共性问题"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "按接访程序登记转办：将材料送有权部门，待其调查后再反馈实体结论"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "指使办公室敷衍接访：隐去本人接访责任，从后门离开不留办理安排"
        }
      ]
    },
    {
      "id": "dept.P6.k",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 2,
      "priority": 2,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{place}的事传到网上了",
      "body": "{place}群众为{subject}的事把现场视频发到了网上，评论区已经带起了节奏。宣传口把截图送来，问你「要不要回应」。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "place": {
          "kind": "place"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "发布事实通报并同步解决诉求：核清现场情况，说明处置进度、反馈渠道和下一次更新时间"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "发布核实范围内的简要说明：争议事实继续调查，以较少当次信息换取避免未经核实的结论"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报请宣传归口审核回应：提交现场材料与风险研判，获授权后按发布程序答复"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "托关系删帖遮掩问题：压下视频热度，不调查也不处理线下诉求"
        }
      ]
    },
    {
      "id": "dept.C4.m",
      "line": "dept",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "statistics",
      "source": "people",
      "urgency": 1,
      "priority": 0,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{person}的投诉件在你这里超期了",
      "body": "{person}反映{subject}问题的投诉件，按规定{days}内要答复。经办科室报来的答复稿是「已转有关部门研究」，没有结论也没有时限。",
      "slots": {
        "person": {
          "kind": "person"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟重拟有依据的投诉答复：核清事实并写明结论、办理路径和时限，向当事人说明超期原因；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟分次答复投诉事项：已查实部分先作明确答复，未查清部分列补查安排，以暂不全部结论换取先回应可解决的问题；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟退回无结论答复稿复核：书面列出缺失依据，报负责人确认延期和告知程序后再办理；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "把签收当作投诉办结：照发无结论旧稿，未经实质处理就销号"
        }
      ]
    },
    {
      "id": "dept.D6.k",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "people",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "12345工单排名，你分管的口垫了底",
      "body": "月度12345工单满意率排名出来，你分管的{subject}口垫了底。主要领导批了四个字「说明原因」。{dept}说「工单里全是无理诉求」。",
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
          decide: 'accomplish', "text": "按差评原因纠正办理流程：抽查回访原工单，分别列可改问题和依法不能满足的诉求，落实整改"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "集中整改重复出现的共性问题：集中改高频流程，个案另列办理安排，以延后部分个案换取更大范围改善"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "责成主管部门复核工单：书面报送责任和政策争议，待复核结论后确定整改措施"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "逼投诉人改满意评价：用反复打电话施压替代问题解决，伪造工单满意率"
        }
      ]
    },
    {
      "id": "dept.M5.k",
      "line": "dept",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "statistics",
      "source": "people",
      "urgency": 2,
      "priority": 2,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "接访日，{count}拨群众堵在门口",
      "body": "接访日一开门，{count}拨群众先后到：都是{subject}的事，诉求一条比一条急。{person}把一面锦旗和一封感谢信放在门口，说「上次的事办好了，这次再帮帮我们」。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "count": {
          "kind": "count"
        },
        "person": {
          "kind": "person"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "当面定可办理事项并跟踪落实：逐拨听取诉求，明确结论、主责和时限，一周内回访"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按诉求类别联合交办：集中同类问题给主管单位处理，以减少逐案面谈换取集中解决共性问题"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "按接访程序登记转办：将材料送有权部门，待其调查后再反馈实体结论"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "指使办公室敷衍接访：隐去本人接访责任，从后门离开不留办理安排"
        }
      ]
    },
    {
      "id": "dept.P6.l",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "statistics",
      "source": "people",
      "urgency": 2,
      "priority": 2,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{place}的事传到网上了",
      "body": "{place}群众为{subject}的事把现场视频发到了网上，评论区已经带起了节奏。宣传口把截图送来，问你「要不要回应」。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "place": {
          "kind": "place"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "发布事实通报并同步解决诉求：核清现场情况，说明处置进度、反馈渠道和下一次更新时间"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "发布核实范围内的简要说明：争议事实继续调查，以较少当次信息换取避免未经核实的结论"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报请宣传归口审核回应：提交现场材料与风险研判，获授权后按发布程序答复"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "托关系删帖遮掩问题：压下视频热度，不调查也不处理线下诉求"
        }
      ]
    },
    {
      "id": "dept.D6.l",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "同一人在问政平台连问三遍{subject}",
      "body": "{person}在问政平台连发三帖问{subject}，措辞一次比一次急：「第一次说转办，第二次说研究，第三次请别再让我等。」平台把三条一并转了过来。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "person": {
          "kind": "person"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核清政策边界后作实体答复：联系当事人，明确能办事项、办理节点及不能办理的书面依据"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分诉求逐项答复：已核明部分先反馈，争议部分另约面谈，以分次回应换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "申请复核前次办理记录：向主管部门转送三次提问，请其核定结论后统一回复"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "套用收悉模板伪装回应：反复重新编号，回避三次提问要求的实体答复"
        }
      ]
    },
    {
      "id": "dept.P6.m",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 1,
      "priority": 2,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{person}的来信摆上案头，批「查实处理」",
      "body": "{person}的群众来信写到上级，转回来附了领导批示「请查实处理」。信里反映{subject}的事，{days}了还没动静。你把信看了三遍。",
      "slots": {
        "person": {
          "kind": "person"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核实来信并分事实责任整改办理：定专人专班核查，事实、责任、整改分开写，办结情况向批示领导书面报告"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按现有承办渠道重点督办：不另设专班，明确负责人限时反馈，接受统筹资源较少"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "按信访程序转有权部门：登记批示与迟办时长，等待核查结论并依法反馈"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "未查就回复基本属实：用正在整改的空话结件，不核事实也不落实措施"
        }
      ]
    },
    {
      "id": "dept.D6.m",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "people",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "同一人在问政平台连问三遍{subject}",
      "body": "{person}在问政平台连发三帖问{subject}，措辞一次比一次急：「第一次说转办，第二次说研究，第三次请别再让我等。」平台把三条一并转了过来。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "person": {
          "kind": "person"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核清政策边界后作实体答复：联系当事人，明确能办事项、办理节点及不能办理的书面依据"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分诉求逐项答复：已核明部分先反馈，争议部分另约面谈，以分次回应换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "申请复核前次办理记录：向主管部门转送三次提问，请其核定结论后统一回复"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "套用收悉模板伪装回应：反复重新编号，回避三次提问要求的实体答复"
        }
      ]
    },
    {
      "id": "dept.P6.n",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "statistics",
      "source": "people",
      "urgency": 1,
      "priority": 2,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{person}的来信摆上案头，批「查实处理」",
      "body": "{person}的群众来信写到上级，转回来附了领导批示「请查实处理」。信里反映{subject}的事，{days}了还没动静。你把信看了三遍。",
      "slots": {
        "person": {
          "kind": "person"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核实来信并分事实责任整改办理：定专人专班核查，事实、责任、整改分开写，办结情况向批示领导书面报告"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按现有承办渠道重点督办：不另设专班，明确负责人限时反馈，接受统筹资源较少"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "按信访程序转有权部门：登记批示与迟办时长，等待核查结论并依法反馈"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "未查就回复基本属实：用正在整改的空话结件，不核事实也不落实措施"
        }
      ]
    },
    {
      "id": "dept.C1.h",
      "line": "dept",
      "affair": "clerical",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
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
      "id": "dept.C4.p",
      "line": "dept",
      "affair": "clerical",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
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
      "id": "dept.C5.g",
      "line": "dept",
      "affair": "clerical",
      "phase": 5,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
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
      "id": "dept.C7.g",
      "line": "dept",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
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
      "id": "dept.D1.g",
      "line": "dept",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
      "id": "dept.D2.g",
      "line": "dept",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
      "id": "dept.D4.h",
      "line": "dept",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 1,
      "priority": 1,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": true,
        "corrupt": false,
        "frontline": false
      },
      "title": "一份会签单在你这里卡了{days}",
      "body": "{subject}的会签单在两个科室之间来回踢了{days}：一个说要先看资金，一个说要先看用地。眼看节点要过，谁也不肯先落笔。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "确定依法会签的顺序和节点：核清资金、用地审查的前置关系，各科室书面签意见，逾期报负责人协调"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "并行征集会签意见：两科各审本职事项，分歧单独上报，以增加协调工作换取缩短串行等候"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "转报会签程序争议：附来回退件记录，请负责人确定前置要求，审定前暂不签发"
        },
        {
          "tier": "poor",
          "mods": {
            "overreach": 1
          },
          decide: 'improper', advance: true, "text": "冒签两科室的会签意见：代替有权审核人签字，未经审查就把事项送去实施"
        }
      ]
    },
    {
      "id": "dept.D5.l",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
      "title": "{amount}的资金，三个单位都伸了手",
      "body": "{subject}的{amount}资金盘子就这么多，三个单位报的需求加起来超了一倍。都说是刚需，都有文件依据。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "amount": {
          "kind": "money"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按政策刚性与绩效排序分配资金：核清三家依据和进度，形成方案上会，公示分配理由"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按合规项目的最低可实施规模分批拨付：先保障各家独立可成的部分，以缩减单家当期规模换取多项同时推进"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提请会议裁定资金缺口：并列三家依据和可用盘子，暂不确定各家额度"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "徇情分配资金：谁催得紧就优先给谁，忽略政策标准和其他单位的合理需求"
        }
      ]
    },
    {
      "id": "dept.D6.n",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 1,
      "priority": 2,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}被点了名，整改报告{days}内要报",
      "body": "上级督查把{subject}点了名，整改报告{days}内要报。{dept}的初稿全是「高度重视、立行立改」，具体措施一条没有。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        },
        "dept": {
          "kind": "dept"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按问题清单落实整改：逐条确定责任人、时限与销号证据，形成可核验的报告"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "分期整改并如实报告：先完成可立即纠正的问题，复杂事项列专项计划，以延长全部销号时间换取措施可执行"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回空泛整改稿重报：按督查要求列明缺项，待责任单位提供事实和方案后再报送"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "淡化问题伪装整改：把明确问题改称个别现象，回避责任和销号证据"
        }
      ]
    },
    {
      "id": "dept.E2.g",
      "line": "dept",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
      "title": "上会材料会前一天还没齐",
      "body": "明天上会研究{subject}，材料还缺{dept}的那部分。对方说经办出差了，材料「周五前给」。会期改不得，主要领导等着要结论。",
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
          decide: 'accomplish', "text": "补齐关键材料后依法议决：联系经办远程提供证据，会前分送完整议案供审议"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分议题安排会议：材料齐备的部分按期研究，缺证部分另列待议，以缩小本次议决范围换取会议如期进行"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "申请暂缓该议题：书面说明缺失材料及影响，提请会议主持人决定延期安排"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "隐瞒材料缺项强行议决：用口头许诺代替必需依据，推动会议通过未经论证的事项"
        }
      ]
    },
    {
      "id": "dept.E3.g",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
      "title": "科务会上为{subject}吵起来了",
      "body": "科务会研究{subject}，两位老科员意见相反：一个说按惯例办，一个说按新规定办。新规定是去年发的，惯例是十年的。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按现行规定统一办理：列明新旧差异和合法过渡安排，报分管备案后执行"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "保留现行规则允许的存量过渡：旧案按明确过渡条款处理，新案适用新规，以暂不完全统一换取减少存量调整成本"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提请业务口解释规则适用：附惯例与新规冲突点，确认前暂缓争议案件"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "任意沿用惯例规避新规：明知现行规定已生效，仍按熟悉的旧办法放行"
        }
      ]
    },
    {
      "id": "dept.E5.s",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 1,
      "priority": 0,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "三个人五摊活，{subject}的活没人干",
      "body": "科里三个人五摊活，{subject}的经办休产假，活全压在剩下的人身上。加班到晚上十点，还是漏了一件急件。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "调整分工并申请临时支援：列五摊工作的重要度，落实借调、过渡责任和急件节点"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "压减非必要任务保障急件：将可延期工作申请顺延，由现有人手保住法定时限，以减少当期工作量换取避免持续超负荷"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "上报人员缺口请示安排：附漏件情况和工作清单，按现有职责处理，新增任务待负责人决定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "隐瞒无人承办的工作：不交接也不上报，等任务出问题再把责任推给休假经办人"
        }
      ]
    },
    {
      "id": "dept.E7.g",
      "line": "dept",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "own",
      "urgency": 0,
      "priority": 0,
      "decay": 1,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的台账入账晚了两个月",
      "body": "{subject}的台账按月该入账，四月起的还没录。经办说「忙忘了」，现在月报要用，历史数和报表对不上。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按原始凭证补录欠账：注明真实补录时间和原因，重核月报并建立月末对账节点"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "分段补录并分列历史差额：先恢复本月账目，历史两月单列专项核对，以延后历史归并换取当前月报可核验"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "上报台账与月报差异：附欠录期间和原始凭证，请业务口确认更正报送程序"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "倒填台账伪造一致：按报表数字补造记录，隐去两个月未入账的事实"
        }
      ]
    },
    {
      "id": "dept.M3.k",
      "line": "dept",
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
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的两个方案摆上会",
      "body": "班子会研究{subject}，两个方案：一个花钱少见效慢，一个投入大但有亮点。分管领导各推各的，列席的科室长都不敢先表态。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "择定经风险和资金论证的方案：核清两案依据，依法集体议决，落选方案转储备并说明理由"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "选择低投入分阶段实施：先保证可独立见效的部分，亮点留作后续扩展，以较慢见效换取较低财政压力"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓议决并要求补充论证：明确两案缺证清单与复议时点，本次不确定实施方案"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按私人亲疏拍板方案：以与分管领导的关系替代风险和资金论证"
        }
      ]
    },
    {
      "id": "dept.M5.n",
      "line": "dept",
      "affair": "deliberative",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的盘子怎么切，等你拍板",
      "body": "{subject}的年度盘子摆上会：保障运转是刚性，创建亮点要加码，偿债支出不能拖。三块加起来超了收入一成。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按法定刚性支出平衡年度盘子：保障运转和偿债，压减一般支出，新增事项落实来源再安排"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把亮点项目转入后续年度：本年只保运转与偿债，以失去当期创建成果换取不形成收入缺口"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "提请预算会议研究缺口：并列三块支出与收入约束，审定前暂不签批新增安排"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "承诺无合法来源的全部支出：把当期缺口挪到明年，违规放大支出承诺"
        }
      ]
    },
    {
      "id": "dept.M6.h",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的问责名单，报上来三个人",
      "body": "{subject}出了纰漏，{dept}报来的问责名单是三个基层经办。可你了解，方案是班子定的，经办只是照办。名单签不签？",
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
          decide: 'accomplish', "text": "按决策与执行链条重新定责：核清班子决定和经办执行依据，该上追的依法列入"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "将查实的执行问题与决策责任分案核查：先处理有充分证据的部分，决策环节另行取证，以较晚形成全案结论换取先纠正已明问题"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回问责名单补充调查：列明决策环节遗漏，待有权机构认定责任后再签批"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "让基层替班子担责：明知方案由班子决定仍签批原名单，掩盖决策责任"
        }
      ]
    },
    {
      "id": "dept.P2.g",
      "line": "dept",
      "affair": "deliberative",
      "phase": 2,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}要上会，先过你这一关",
      "body": "{subject}的方案按程序上会前送你把关。材料很厚，但核心的就一条：钱从哪来没落实。分管领导催着排议题。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "补实资金来源再安排议题：退回资金缺口并附替代路径，具备合法实施条件后上会"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "缩减为已落实资金的首期方案：删除无来源投入，以减少本次实施规模换取成熟部分可以上会"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓议题并提请资金论证：将缺口报会议主持人，资金条件明确后重新排期"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "隐去资金缺口强推议决：明知来源未定仍把方案作为成熟议题安排通过"
        }
      ]
    },
    {
      "id": "dept.P3.k",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的议题，会上两种声音",
      "body": "常委会审议{subject}，一种意见要抓紧干，一种意见要再等等看。分管领导讲完，大家都看你。",
      "slots": {
        "subject": {
          "kind": "word", "words": ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']
        , "words": ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']}
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "确定有风险边界的实施方案：核清依据与退出条件，集体议决后明确责任和执行节点"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "选择小范围试点：验证效果后再扩围，以较晚全面见效换取可控投入和风险"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓议决并安排专项调研：列缺证问题和下次会议时点，本次不确定实施方向"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "推给分管领导自行违规实施：回避集体议决，把未经确定的方案直接交其执行"
        }
      ]
    },
    {
      "id": "dept.P6.o",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的问责议题，材料送到你案头",
      "body": "{subject}的问责材料按程序送你审：拟问责两人，其中一人是重要岗位的骨干。分管领导的意见是「往前追一追」。",
      "slots": {
        "subject": {
          "kind": "word", "words": ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按事实与纪法确定问责：核实两人职责和行为，依法履行调查、告知与审议程序"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把查实事项与待核事项分案处理：证据充分的依法先处理，争议部分另行调查，以延后全案结论换取不拖住已明责任"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回问责材料补证：就向前追责的依据提请有权机构复核，结论未定前暂不议决"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "徇私压下骨干问责议题：因岗位重要而遮掩责任，不让依法问责进入审议"
        }
      ]
    },
    {
      "id": "dept.M3.l",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "id": "dept.D5.m",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "cross",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{subject}的配套资金，财政和主管部门在等对方",
      "body": "{subject}的上级资金已到，可配套部分财政说「先看部门意见」，主管部门说「先看财政盘子」。项目单位两项材料都交了{days}，工等不起。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "明确配套资金后安排实施：核对财政余量与主管部门依据，形成书面出资方案报有权领导审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按已落实资金缩减首期规模：先做可独立验收的一段，剩余配套另列申请，以缩小当期产出换取开工条件确定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "上报配套资金争议：附两家意见和项目工期，配套未定前暂缓相关实施"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', advance: true, "text": "强令项目单位垫资开工：绕过资金落实和审批条件，要求手续以后补办"
        }
      ]
    },
    {
      "id": "dept.P3.l",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的建议案，两个部门各答各的",
      "body": "关于{subject}的建议案转来两份答复：主管部门说「条件不成熟」，协办部门说「建议很好」。代表那边已经第二次催问办理结果。",
      "slots": {
        "subject": {
          "kind": "word"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "形成统一办理结论答复代表：逐条明确办、缓、不办及依据，协调两部门后当面说明"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分建议分项答复：成熟部分立即交办，争议部分单独列待论证清单，以暂不整体答复换取部分建议落地"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回两部门会商重报：要求就分歧形成联合意见，审定前暂不转发结论"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "把互相矛盾的答复直接转给代表：不作协调也不说明依据，将厘清分歧的责任推给代表"
        }
      ]
    },
    {
      "id": "dept.E5.t",
      "line": "dept",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "cross",
      "urgency": 0,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{dept}的配合函到了，要人要数据",
      "body": "{dept}发来配合函：{subject}的专项要借你科里一人、还要三年内的全套数据，{days}内回函。人本来就紧，数据里还有两块涉敏的。",
      "slots": {
        "dept": {
          "kind": "dept"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按程序借调并提供合规数据：明确借调期限，分类审核共享与脱敏范围，回函写清责任边界"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "用定期数据交付代替整人借调：只提供非敏数据及专题答疑，以较慢协作换取保住本科室承办人力"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "回函申请缩小协作范围：列人员不足与涉敏依据，请双方负责人确认借调和数据授权后再办"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "故意扣压配合函推卸协作：不回函也不上报，等对方反复催促才应付"
        }
      ]
    },
    {
      "id": "dept.M3.m",
      "line": "dept",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "id": "dept.D6.o",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
    },
    {
      "id": "dept.P6.p",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的积案，拖了{days}没结果",
      "body": "{subject}的群众积案在台账上挂了{days}，两次督办都回了「正在协调」。你把三次办理记录调出来看，问题卡在两个部门互相等。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "明确主责并限期办结积案：当面分清两部门职责，列办理节点，每周核查进度直至办结"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把积案拆成可独立办理的事项：各部门先完成本职部分，交叉争议另行协调，以分段办结换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "批转分管领导协调：附三次办理记录及职责争议，获得审定意见前暂不确定实体处置"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "篡改台账掩盖积案：只把正在协调换成持续推进，虚构办理进展"
        }
      ]
    },
    {
      "id": "dept.D6.p",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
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
    },
    {
      "id": "dept.P6.q",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "{subject}的积案，拖了{days}没结果",
      "body": "{subject}的群众积案在台账上挂了{days}，两次督办都回了「正在协调」。你把三次办理记录调出来看，问题卡在两个部门互相等。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "明确主责并限期办结积案：当面分清两部门职责，列办理节点，每周核查进度直至办结"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把积案拆成可独立办理的事项：各部门先完成本职部分，交叉争议另行协调，以分段办结换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "批转分管领导协调：附三次办理记录及职责争议，获得审定意见前暂不确定实体处置"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "篡改台账掩盖积案：只把正在协调换成持续推进，虚构办理进展"
        }
      ]
    },
    {
      "id": "dept.C4.s",
      "line": "dept",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 1,
      "priority": 0,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{person}的投诉件在你这里超期了",
      "body": "{person}反映{subject}问题的投诉件，按规定{days}内要答复。经办科室报来的答复稿是「已转有关部门研究」，没有结论也没有时限。",
      "slots": {
        "person": {
          "kind": "person"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟重拟有依据的投诉答复：核清事实并写明结论、办理路径和时限，向当事人说明超期原因；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟分次答复投诉事项：已查实部分先作明确答复，未查清部分列补查安排，以暂不全部结论换取先回应可解决的问题；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟退回无结论答复稿复核：书面列出缺失依据，报负责人确认延期和告知程序后再办理；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "把签收当作投诉办结：照发无结论旧稿，未经实质处理就销号"
        }
      ]
    },
    {
      "id": "dept.C4.i",
      "line": "dept",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 1,
      "priority": 0,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{person}的投诉件在你这里超期了",
      "body": "{person}反映{subject}问题的投诉件，按规定{days}内要答复。经办科室报来的答复稿是「已转有关部门研究」，没有结论也没有时限。",
      "slots": {
        "person": {
          "kind": "person"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟重拟有依据的投诉答复：核清事实并写明结论、办理路径和时限，向当事人说明超期原因；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟分次答复投诉事项：已查实部分先作明确答复，未查清部分列补查安排，以暂不全部结论换取先回应可解决的问题；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟退回无结论答复稿复核：书面列出缺失依据，报负责人确认延期和告知程序后再办理；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "把签收当作投诉办结：照发无结论旧稿，未经实质处理就销号"
        }
      ]
    },
    {
      "id": "dept.D6.j",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
    },
    {
      "id": "dept.M5.g",
      "line": "dept",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 2,
      "priority": 2,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "接访日，{count}拨群众堵在门口",
      "body": "接访日一开门，{count}拨群众先后到：都是{subject}的事，诉求一条比一条急。{person}把一面锦旗和一封感谢信放在门口，说「上次的事办好了，这次再帮帮我们」。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "count": {
          "kind": "count"
        },
        "person": {
          "kind": "person"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "当面定可办理事项并跟踪落实：逐拨听取诉求，明确结论、主责和时限，一周内回访"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按诉求类别联合交办：集中同类问题给主管单位处理，以减少逐案面谈换取集中解决共性问题"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "按接访程序登记转办：将材料送有权部门，待其调查后再反馈实体结论"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "指使办公室敷衍接访：隐去本人接访责任，从后门离开不留办理安排"
        }
      ]
    },
    {
      "id": "dept.P6.r",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的积案，拖了{days}没结果",
      "body": "{subject}的群众积案在台账上挂了{days}，两次督办都回了「正在协调」。你把三次办理记录调出来看，问题卡在两个部门互相等。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "明确主责并限期办结积案：当面分清两部门职责，列办理节点，每周核查进度直至办结"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把积案拆成可独立办理的事项：各部门先完成本职部分，交叉争议另行协调，以分段办结换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "批转分管领导协调：附三次办理记录及职责争议，获得审定意见前暂不确定实体处置"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "篡改台账掩盖积案：只把正在协调换成持续推进，虚构办理进展"
        }
      ]
    },
    {
      "id": "dept.C4.j",
      "line": "dept",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "statistics",
      "source": "people",
      "urgency": 1,
      "priority": 0,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{person}的投诉件在你这里超期了",
      "body": "{person}反映{subject}问题的投诉件，按规定{days}内要答复。经办科室报来的答复稿是「已转有关部门研究」，没有结论也没有时限。",
      "slots": {
        "person": {
          "kind": "person"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟重拟有依据的投诉答复：核清事实并写明结论、办理路径和时限，向当事人说明超期原因；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟分次答复投诉事项：已查实部分先作明确答复，未查清部分列补查安排，以暂不全部结论换取先回应可解决的问题；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟退回无结论答复稿复核：书面列出缺失依据，报负责人确认延期和告知程序后再办理；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "把签收当作投诉办结：照发无结论旧稿，未经实质处理就销号"
        }
      ]
    },
    {
      "id": "dept.D6.q",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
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
    },
    {
      "id": "dept.M5.h",
      "line": "dept",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "statistics",
      "source": "people",
      "urgency": 2,
      "priority": 2,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "接访日，{count}拨群众堵在门口",
      "body": "接访日一开门，{count}拨群众先后到：都是{subject}的事，诉求一条比一条急。{person}把一面锦旗和一封感谢信放在门口，说「上次的事办好了，这次再帮帮我们」。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "count": {
          "kind": "count"
        },
        "person": {
          "kind": "person"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "当面定可办理事项并跟踪落实：逐拨听取诉求，明确结论、主责和时限，一周内回访"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按诉求类别联合交办：集中同类问题给主管单位处理，以减少逐案面谈换取集中解决共性问题"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "按接访程序登记转办：将材料送有权部门，待其调查后再反馈实体结论"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "指使办公室敷衍接访：隐去本人接访责任，从后门离开不留办理安排"
        }
      ]
    },
    {
      "id": "dept.P6.s",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "{subject}的积案，拖了{days}没结果",
      "body": "{subject}的群众积案在台账上挂了{days}，两次督办都回了「正在协调」。你把三次办理记录调出来看，问题卡在两个部门互相等。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "明确主责并限期办结积案：当面分清两部门职责，列办理节点，每周核查进度直至办结"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把积案拆成可独立办理的事项：各部门先完成本职部分，交叉争议另行协调，以分段办结换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "批转分管领导协调：附三次办理记录及职责争议，获得审定意见前暂不确定实体处置"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "篡改台账掩盖积案：只把正在协调换成持续推进，虚构办理进展"
        }
      ]
    },
    {
      "id": "dept.D6.r",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "people",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "12345工单排名，你分管的口垫了底",
      "body": "月度12345工单满意率排名出来，你分管的{subject}口垫了底。主要领导批了四个字「说明原因」。{dept}说「工单里全是无理诉求」。",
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
          decide: 'accomplish', "text": "按差评原因纠正办理流程：抽查回访原工单，分别列可改问题和依法不能满足的诉求，落实整改"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "集中整改重复出现的共性问题：集中改高频流程，个案另列办理安排，以延后部分个案换取更大范围改善"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "责成主管部门复核工单：书面报送责任和政策争议，待复核结论后确定整改措施"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "逼投诉人改满意评价：用反复打电话施压替代问题解决，伪造工单满意率"
        }
      ]
    },
    {
      "id": "dept.P6.t",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 2,
      "priority": 2,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{place}的事传到网上了",
      "body": "{place}群众为{subject}的事把现场视频发到了网上，评论区已经带起了节奏。宣传口把截图送来，问你「要不要回应」。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "place": {
          "kind": "place"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "发布事实通报并同步解决诉求：核清现场情况，说明处置进度、反馈渠道和下一次更新时间"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "发布核实范围内的简要说明：争议事实继续调查，以较少当次信息换取避免未经核实的结论"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报请宣传归口审核回应：提交现场材料与风险研判，获授权后按发布程序答复"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "托关系删帖遮掩问题：压下视频热度，不调查也不处理线下诉求"
        }
      ]
    },
    {
      "id": "dept.D6.s",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "同一人在问政平台连问三遍{subject}",
      "body": "{person}在问政平台连发三帖问{subject}，措辞一次比一次急：「第一次说转办，第二次说研究，第三次请别再让我等。」平台把三条一并转了过来。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "person": {
          "kind": "person"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核清政策边界后作实体答复：联系当事人，明确能办事项、办理节点及不能办理的书面依据"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分诉求逐项答复：已核明部分先反馈，争议部分另约面谈，以分次回应换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "申请复核前次办理记录：向主管部门转送三次提问，请其核定结论后统一回复"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "套用收悉模板伪装回应：反复重新编号，回避三次提问要求的实体答复"
        }
      ]
    },
    {
      "id": "dept.P6.u",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "statistics",
      "source": "people",
      "urgency": 2,
      "priority": 2,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{place}的事传到网上了",
      "body": "{place}群众为{subject}的事把现场视频发到了网上，评论区已经带起了节奏。宣传口把截图送来，问你「要不要回应」。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "place": {
          "kind": "place"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "发布事实通报并同步解决诉求：核清现场情况，说明处置进度、反馈渠道和下一次更新时间"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "发布核实范围内的简要说明：争议事实继续调查，以较少当次信息换取避免未经核实的结论"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "报请宣传归口审核回应：提交现场材料与风险研判，获授权后按发布程序答复"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "托关系删帖遮掩问题：压下视频热度，不调查也不处理线下诉求"
        }
      ]
    },
    {
      "id": "dept.D6.t",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "people",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "同一人在问政平台连问三遍{subject}",
      "body": "{person}在问政平台连发三帖问{subject}，措辞一次比一次急：「第一次说转办，第二次说研究，第三次请别再让我等。」平台把三条一并转了过来。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "person": {
          "kind": "person"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核清政策边界后作实体答复：联系当事人，明确能办事项、办理节点及不能办理的书面依据"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分诉求逐项答复：已核明部分先反馈，争议部分另约面谈，以分次回应换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "申请复核前次办理记录：向主管部门转送三次提问，请其核定结论后统一回复"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "套用收悉模板伪装回应：反复重新编号，回避三次提问要求的实体答复"
        }
      ]
    },
    {
      "id": "dept.P6.v",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 1,
      "priority": 2,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{person}的来信摆上案头，批「查实处理」",
      "body": "{person}的群众来信写到上级，转回来附了领导批示「请查实处理」。信里反映{subject}的事，{days}了还没动静。你把信看了三遍。",
      "slots": {
        "person": {
          "kind": "person"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核实来信并分事实责任整改办理：定专人专班核查，事实、责任、整改分开写，办结情况向批示领导书面报告"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按现有承办渠道重点督办：不另设专班，明确负责人限时反馈，接受统筹资源较少"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "按信访程序转有权部门：登记批示与迟办时长，等待核查结论并依法反馈"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "未查就回复基本属实：用正在整改的空话结件，不核事实也不落实措施"
        }
      ]
    },
    {
      "id": "dept.P6.w",
      "line": "dept",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "statistics",
      "source": "people",
      "urgency": 1,
      "priority": 2,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{person}的来信摆上案头，批「查实处理」",
      "body": "{person}的群众来信写到上级，转回来附了领导批示「请查实处理」。信里反映{subject}的事，{days}了还没动静。你把信看了三遍。",
      "slots": {
        "person": {
          "kind": "person"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "核实来信并分事实责任整改办理：定专人专班核查，事实、责任、整改分开写，办结情况向批示领导书面报告"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按现有承办渠道重点督办：不另设专班，明确负责人限时反馈，接受统筹资源较少"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "按信访程序转有权部门：登记批示与迟办时长，等待核查结论并依法反馈"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "未查就回复基本属实：用正在整改的空话结件，不核事实也不落实措施"
        }
      ]
    },
    {
      "id": "dept.C4.k",
      "line": "dept",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 1,
      "priority": 0,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{person}的投诉件在你这里超期了",
      "body": "{person}反映{subject}问题的投诉件，按规定{days}内要答复。经办科室报来的答复稿是「已转有关部门研究」，没有结论也没有时限。",
      "slots": {
        "person": {
          "kind": "person"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟重拟有依据的投诉答复：核清事实并写明结论、办理路径和时限，向当事人说明超期原因；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟分次答复投诉事项：已查实部分先作明确答复，未查清部分列补查安排，以暂不全部结论换取先回应可解决的问题；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟退回无结论答复稿复核：书面列出缺失依据，报负责人确认延期和告知程序后再办理；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "把签收当作投诉办结：照发无结论旧稿，未经实质处理就销号"
        }
      ]
    },
    {
      "id": "dept.D6.u",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "office_affairs",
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
    },
    {
      "id": "dept.M5.i",
      "line": "dept",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
      "source": "people",
      "urgency": 2,
      "priority": 2,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "接访日，{count}拨群众堵在门口",
      "body": "接访日一开门，{count}拨群众先后到：都是{subject}的事，诉求一条比一条急。{person}把一面锦旗和一封感谢信放在门口，说「上次的事办好了，这次再帮帮我们」。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "count": {
          "kind": "count"
        },
        "person": {
          "kind": "person"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "当面定可办理事项并跟踪落实：逐拨听取诉求，明确结论、主责和时限，一周内回访"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按诉求类别联合交办：集中同类问题给主管单位处理，以减少逐案面谈换取集中解决共性问题"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "按接访程序登记转办：将材料送有权部门，待其调查后再反馈实体结论"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "指使办公室敷衍接访：隐去本人接访责任，从后门离开不留办理安排"
        }
      ]
    },
    {
      "id": "dept.P6.x",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "office_affairs",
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
      "title": "{subject}的积案，拖了{days}没结果",
      "body": "{subject}的群众积案在台账上挂了{days}，两次督办都回了「正在协调」。你把三次办理记录调出来看，问题卡在两个部门互相等。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "明确主责并限期办结积案：当面分清两部门职责，列办理节点，每周核查进度直至办结"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把积案拆成可独立办理的事项：各部门先完成本职部分，交叉争议另行协调，以分段办结换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "批转分管领导协调：附三次办理记录及职责争议，获得审定意见前暂不确定实体处置"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "篡改台账掩盖积案：只把正在协调换成持续推进，虚构办理进展"
        }
      ]
    },
    {
      "id": "dept.C4.n",
      "line": "dept",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "statistics",
      "source": "people",
      "urgency": 1,
      "priority": 0,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "{person}的投诉件在你这里超期了",
      "body": "{person}反映{subject}问题的投诉件，按规定{days}内要答复。经办科室报来的答复稿是「已转有关部门研究」，没有结论也没有时限。",
      "slots": {
        "person": {
          "kind": "person"
        },
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "拟重拟有依据的投诉答复：核清事实并写明结论、办理路径和时限，向当事人说明超期原因；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟分次答复投诉事项：已查实部分先作明确答复，未查清部分列补查安排，以暂不全部结论换取先回应可解决的问题；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟退回无结论答复稿复核：书面列出缺失依据，报负责人确认延期和告知程序后再办理；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "把签收当作投诉办结：照发无结论旧稿，未经实质处理就销号"
        }
      ]
    },
    {
      "id": "dept.D6.v",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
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
    },
    {
      "id": "dept.M5.l",
      "line": "dept",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "statistics",
      "source": "people",
      "urgency": 2,
      "priority": 2,
      "decay": 1,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "接访日，{count}拨群众堵在门口",
      "body": "接访日一开门，{count}拨群众先后到：都是{subject}的事，诉求一条比一条急。{person}把一面锦旗和一封感谢信放在门口，说「上次的事办好了，这次再帮帮我们」。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "count": {
          "kind": "count"
        },
        "person": {
          "kind": "person"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "当面定可办理事项并跟踪落实：逐拨听取诉求，明确结论、主责和时限，一周内回访"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按诉求类别联合交办：集中同类问题给主管单位处理，以减少逐案面谈换取集中解决共性问题"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "按接访程序登记转办：将材料送有权部门，待其调查后再反馈实体结论"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "指使办公室敷衍接访：隐去本人接访责任，从后门离开不留办理安排"
        }
      ]
    },
    {
      "id": "dept.P6.y",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "statistics",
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
      "title": "{subject}的积案，拖了{days}没结果",
      "body": "{subject}的群众积案在台账上挂了{days}，两次督办都回了「正在协调」。你把三次办理记录调出来看，问题卡在两个部门互相等。",
      "slots": {
        "subject": {
          "kind": "word"
        },
        "days": {
          "kind": "days"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "明确主责并限期办结积案：当面分清两部门职责，列办理节点，每周核查进度直至办结"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "把积案拆成可独立办理的事项：各部门先完成本职部分，交叉争议另行协调，以分段办结换取不再整体等待"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "批转分管领导协调：附三次办理记录及职责争议，获得审定意见前暂不确定实体处置"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "篡改台账掩盖积案：只把正在协调换成持续推进，虚构办理进展"
        }
      ]
    },
    {
      "id": "dept.D6.w",
      "line": "dept",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
      "source": "people",
      "urgency": 1,
      "priority": 1,
      "decay": 0,
      "scope": "external",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "12345工单排名，你分管的口垫了底",
      "body": "月度12345工单满意率排名出来，你分管的{subject}口垫了底。主要领导批了四个字「说明原因」。{dept}说「工单里全是无理诉求」。",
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
          decide: 'accomplish', "text": "按差评原因纠正办理流程：抽查回访原工单，分别列可改问题和依法不能满足的诉求，落实整改"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "集中整改重复出现的共性问题：集中改高频流程，个案另列办理安排，以延后部分个案换取更大范围改善"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "责成主管部门复核工单：书面报送责任和政策争议，待复核结论后确定整改措施"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "逼投诉人改满意评价：用反复打电话施压替代问题解决，伪造工单满意率"
        }
      ]
    }
  ], 'dept');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
