/* ============================================================================
 * L5-content/lines/gen-fin.js —— 4:1:1:2 配平生成模板（88 张）
 * 由 _dev/gen-batch.js 生成：框架 × 线内簇词组合，确定性输出，逐张过 T.check。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.addTemplates([
    {
      "id": "fin.C1.g",
      "line": "fin",
      "affair": "clerical",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "commerce_soe",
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
      "id": "fin.C4.h",
      "line": "fin",
      "affair": "clerical",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "commerce_soe",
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
      "id": "fin.C5.g",
      "line": "fin",
      "affair": "clerical",
      "phase": 5,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "commerce_soe",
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
      "id": "fin.C7.g",
      "line": "fin",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "commerce_soe",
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
      "id": "fin.D1.f",
      "line": "fin",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.D2.e",
      "line": "fin",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.D4.e",
      "line": "fin",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "commerce_soe",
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
      "id": "fin.D5.e",
      "line": "fin",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.D6.b",
      "line": "fin",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.E2.d",
      "line": "fin",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.E3.d",
      "line": "fin",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.E5.e",
      "line": "fin",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.E7.d",
      "line": "fin",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.M3.d",
      "line": "fin",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "commerce_soe",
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
      "id": "fin.M5.d",
      "line": "fin",
      "affair": "deliberative",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "commerce_soe",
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
      "id": "fin.M6.d",
      "line": "fin",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "commerce_soe",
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
      "id": "fin.P2.d",
      "line": "fin",
      "affair": "deliberative",
      "phase": 2,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "commerce_soe",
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
      "id": "fin.P3.d",
      "line": "fin",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "commerce_soe",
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
      "id": "fin.P6.e",
      "line": "fin",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "commerce_soe",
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
      "id": "fin.C1.h",
      "line": "fin",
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
      "id": "fin.C4.i",
      "line": "fin",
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
      "id": "fin.C5.h",
      "line": "fin",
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
      "id": "fin.C7.h",
      "line": "fin",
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
      "id": "fin.D1.g",
      "line": "fin",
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
      "id": "fin.D2.f",
      "line": "fin",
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
      "id": "fin.D4.f",
      "line": "fin",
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
      "id": "fin.D5.f",
      "line": "fin",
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
      "id": "fin.D6.f",
      "line": "fin",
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
      "id": "fin.E2.e",
      "line": "fin",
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
      "id": "fin.E3.e",
      "line": "fin",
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
      "id": "fin.E5.f",
      "line": "fin",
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
      "id": "fin.E7.e",
      "line": "fin",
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
      "id": "fin.M3.e",
      "line": "fin",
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
      "id": "fin.M5.e",
      "line": "fin",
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
      "id": "fin.M6.e",
      "line": "fin",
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
      "id": "fin.P2.e",
      "line": "fin",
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
      "id": "fin.P3.e",
      "line": "fin",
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
      "id": "fin.P6.f",
      "line": "fin",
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
      "id": "fin.C1.i",
      "line": "fin",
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
      "id": "fin.C4.j",
      "line": "fin",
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
      "id": "fin.C5.i",
      "line": "fin",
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
      "id": "fin.C7.i",
      "line": "fin",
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
      "id": "fin.M3.f",
      "line": "fin",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "commerce_soe",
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
      "id": "fin.D5.g",
      "line": "fin",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.P3.f",
      "line": "fin",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "commerce_soe",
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
      "id": "fin.E5.g",
      "line": "fin",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.M3.g",
      "line": "fin",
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
      "id": "fin.D5.h",
      "line": "fin",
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
      "id": "fin.P3.g",
      "line": "fin",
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
      "id": "fin.E5.h",
      "line": "fin",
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
      "id": "fin.M3.h",
      "line": "fin",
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
      "id": "fin.D5.i",
      "line": "fin",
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
      "id": "fin.P3.h",
      "line": "fin",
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
      "id": "fin.E5.i",
      "line": "fin",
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
      "id": "fin.M3.i",
      "line": "fin",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "urban",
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
      "id": "fin.D5.j",
      "line": "fin",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "urban",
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
      "id": "fin.C4.k",
      "line": "fin",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "commerce_soe",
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
      "id": "fin.E5.j",
      "line": "fin",
      "affair": "service",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.D6.g",
      "line": "fin",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.P6.g",
      "line": "fin",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "commerce_soe",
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
      "id": "fin.D6.h",
      "line": "fin",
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
      "id": "fin.P6.h",
      "line": "fin",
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
      "id": "fin.D6.i",
      "line": "fin",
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
      "id": "fin.P6.i",
      "line": "fin",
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
      "id": "fin.C4.n",
      "line": "fin",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "urban",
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
      "id": "fin.E5.m",
      "line": "fin",
      "affair": "service",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "urban",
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
      "id": "fin.D6.j",
      "line": "fin",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "urban",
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
      "id": "fin.M5.i",
      "line": "fin",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "urban",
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
      "title": "{subject}的补偿标准，两拨群众等信",
      "body": "{subject}的补偿方案上会，{place}两拨群众的代表都在等信：按户籍算还是按实际居住算，差出一大截。会上两派意见僵住了。",
      "slots": {
        "subject": {
          "kind": "word",
          "words": [
            "征地拆迁",
            "房屋征收",
            "库区移民搬迁",
            "滩区居民迁建",
            "养殖场退养",
            "企业搬迁",
            "苗圃林木移栽"
          ]
        },
        "place": {
          "kind": "place"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按合法资格条件分类确定补偿：核对户籍与实际居住，特殊情形依法听证，公示标准后实施"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按现行户籍规则先办理无争议户：居住资格争议单列依法复核，以延后部分补偿换取已明事项先结清"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓补偿标准议决：提请法制审查和听证，依据明确后再上会确定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按闹事程度决定补偿档次：谁先施压就按谁的口径算，破坏同类同标准"
        }
      ]
    },
    {
      "id": "fin.P6.j",
      "line": "fin",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "urban",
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
      "id": "fin.C4.o",
      "line": "fin",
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
      "id": "fin.E5.n",
      "line": "fin",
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
      "id": "fin.D6.k",
      "line": "fin",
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
    },
    {
      "id": "fin.P6.k",
      "line": "fin",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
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
      "id": "fin.C4.p",
      "line": "fin",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "agri_water",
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
      "id": "fin.E5.o",
      "line": "fin",
      "affair": "service",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "agri_water",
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
      "id": "fin.D6.l",
      "line": "fin",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "agri_water",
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
      "id": "fin.M5.k",
      "line": "fin",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "agri_water",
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
      "title": "{subject}的补偿标准，两拨群众等信",
      "body": "{subject}的补偿方案上会，{place}两拨群众的代表都在等信：按户籍算还是按实际居住算，差出一大截。会上两派意见僵住了。",
      "slots": {
        "subject": {
          "kind": "word",
          "words": [
            "征地拆迁",
            "房屋征收",
            "库区移民搬迁",
            "滩区居民迁建",
            "养殖场退养",
            "企业搬迁",
            "苗圃林木移栽"
          ]
        },
        "place": {
          "kind": "place"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按合法资格条件分类确定补偿：核对户籍与实际居住，特殊情形依法听证，公示标准后实施"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按现行户籍规则先办理无争议户：居住资格争议单列依法复核，以延后部分补偿换取已明事项先结清"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓补偿标准议决：提请法制审查和听证，依据明确后再上会确定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按闹事程度决定补偿档次：谁先施压就按谁的口径算，破坏同类同标准"
        }
      ]
    },
    {
      "id": "fin.P6.l",
      "line": "fin",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "agri_water",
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
      "id": "fin.C4.q",
      "line": "fin",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "commerce_soe",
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
      "id": "fin.C4.l",
      "line": "fin",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "commerce_soe",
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
      "id": "fin.E5.k",
      "line": "fin",
      "affair": "service",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.D6.m",
      "line": "fin",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
      "id": "fin.M5.f",
      "line": "fin",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "urban",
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
      "title": "{subject}的补偿标准，两拨群众等信",
      "body": "{subject}的补偿方案上会，{place}两拨群众的代表都在等信：按户籍算还是按实际居住算，差出一大截。会上两派意见僵住了。",
      "slots": {
        "subject": {
          "kind": "word",
          "words": [
            "征地拆迁",
            "房屋征收",
            "库区移民搬迁",
            "滩区居民迁建",
            "养殖场退养",
            "企业搬迁",
            "苗圃林木移栽"
          ]
        },
        "place": {
          "kind": "place"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按合法资格条件分类确定补偿：核对户籍与实际居住，特殊情形依法听证，公示标准后实施"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按现行户籍规则先办理无争议户：居住资格争议单列依法复核，以延后部分补偿换取已明事项先结清"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓补偿标准议决：提请法制审查和听证，依据明确后再上会确定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按闹事程度决定补偿档次：谁先施压就按谁的口径算，破坏同类同标准"
        }
      ]
    },
    {
      "id": "fin.P6.m",
      "line": "fin",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "commerce_soe",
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
      "id": "fin.C4.m",
      "line": "fin",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "urban",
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
      "id": "fin.E5.l",
      "line": "fin",
      "affair": "service",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "urban",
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
      "id": "fin.D6.n",
      "line": "fin",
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
      "id": "fin.M5.g",
      "line": "fin",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "agri_water",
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
      "title": "{subject}的补偿标准，两拨群众等信",
      "body": "{subject}的补偿方案上会，{place}两拨群众的代表都在等信：按户籍算还是按实际居住算，差出一大截。会上两派意见僵住了。",
      "slots": {
        "subject": {
          "kind": "word",
          "words": [
            "征地拆迁",
            "房屋征收",
            "库区移民搬迁",
            "滩区居民迁建",
            "养殖场退养",
            "企业搬迁",
            "苗圃林木移栽"
          ]
        },
        "place": {
          "kind": "place"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          decide: 'accomplish', "text": "按合法资格条件分类确定补偿：核对户籍与实际居住，特殊情形依法听证，公示标准后实施"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "按现行户籍规则先办理无争议户：居住资格争议单列依法复核，以延后部分补偿换取已明事项先结清"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "暂缓补偿标准议决：提请法制审查和听证，依据明确后再上会确定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "按闹事程度决定补偿档次：谁先施压就按谁的口径算，破坏同类同标准"
        }
      ]
    }
  ], 'fin');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
