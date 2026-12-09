/* ============================================================================
 * L5-content/lines/gen-housing.js —— 4:1:1:2 配平生成模板（16 张）
 * 由 _dev/gen-batch.js 生成：框架 × 线内簇词组合，确定性输出，逐张过 T.check。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.addTemplates([
    {
      "id": "housing.C1.f",
      "line": "housing",
      "affair": "clerical",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "urban",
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
      "id": "housing.C4.f",
      "line": "housing",
      "affair": "clerical",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "urban",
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
      "id": "housing.C5.c",
      "line": "housing",
      "affair": "clerical",
      "phase": 5,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "urban",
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
      "id": "housing.C7.a",
      "line": "housing",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "urban",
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
      "id": "housing.D1.c",
      "line": "housing",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "urban",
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
      "id": "housing.D2.b",
      "line": "housing",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "urban",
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
      "id": "housing.D4.b",
      "line": "housing",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "urban",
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
      "id": "housing.D5.b",
      "line": "housing",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "urban",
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
      "id": "housing.D6.a",
      "line": "housing",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "urban",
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
      "id": "housing.C1.g",
      "line": "housing",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "urban",
      "source": "bureau",
      "urgency": 0,
      "priority": 1,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "上级要{subject}的数，两个口径打架",
      "body": "上级业务口要{subject}的年报数，上级综合口要的口径不一样。{dept}问按哪个报。你翻了翻，两个文件都是红头的。",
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
          decide: 'accomplish', "text": "拟分别按两份文件口径出数：列清差异和换算关系，附说明分别报送；将拟办意见报主管负责人审定"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拟按业务口径报主表并附综合口径对照：接受多做一份对照表的成本，保持主表连续性；将拟办意见报主管负责人审定"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "拟上报两份文件的口径冲突：请上级明确适用规则，审定前暂缓争议数据报送；将拟办意见报主管负责人审定"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "选择催得最急的口径应付：对另一份有效文件不作说明，隐瞒两边要求的冲突"
        }
      ]
    },
    {
      "id": "housing.D2.c",
      "line": "housing",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "urban",
      "source": "bureau",
      "urgency": 1,
      "priority": 2,
      "decay": 0,
      "scope": "internal",
      "flags": {
        "overreach": false,
        "corrupt": false,
        "frontline": false
      },
      "title": "上级督办件：{subject}的责任要说明",
      "body": "上级督办件下来，要就{subject}问题说明责任和整改，{days}内报。初稿把责任写成「经办人个人疏失」，可你看过流程，卡点其实在审批环节。",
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
          decide: 'accomplish', "text": "按审批流程还原责任并整改：核清决策、审批、经办各环节事实，措施对应到卡点后上报"
        },
        {
          "tier": "good",
          "mods": {},
          decide: 'tradeoff', "text": "拆分责任调查与流程整改：先纠正已查实的审批卡点，其余责任另行取证，以较晚定责换取流程尽快恢复"
        },
        {
          "tier": "pass",
          "mods": {},
          decide: 'procedural', "text": "退回责任说明补证：列明审批环节疑点，提请责任认定机构核实后再报"
        },
        {
          "tier": "poor",
          "mods": {},
          decide: 'improper', "text": "让已调走的经办人替审批环节担责：隐去决策和审批问题，将全部责任写成个人疏失"
        }
      ]
    },
    {
      "id": "housing.M3.c",
      "line": "housing",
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
      "id": "housing.D5.c",
      "line": "housing",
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
      "id": "housing.P3.b",
      "line": "housing",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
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
      "id": "housing.E5.b",
      "line": "housing",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "urban",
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
      "id": "housing.C4.g",
      "line": "housing",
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
    }
  ], 'housing');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
