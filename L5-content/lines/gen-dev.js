/* ============================================================================
 * L5-content/lines/gen-dev.js —— 4:1:1:2 配平生成模板（163 张）
 * 由 _dev/gen-batch.js 生成：框架 × 线内簇词组合，确定性输出，逐张过 T.check。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.addTemplates([
    {
      "id": "dev.C1.g",
      "line": "dev",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "tech",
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
          "text": "把差数逐项对到台账和底册，空栏打电话问清再填，重报前留一份底稿"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "差数按台账改，空栏问清补上，下班前报出去"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的数先报，备注「数据由{dept}提供」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照上年的表改个日期报上去"
        }
      ]
    },
    {
      "id": "dev.C4.h",
      "line": "dev",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "tech",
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
          "text": "缺件写成一次性告知单，能网上补的教他补，补齐当天优先受理"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "出一次性告知单，把补齐的路径和时限说清"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按规定退件，附告知单"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先收下再说，缺的让他们回头自己想办法"
        }
      ]
    },
    {
      "id": "dev.C5.h",
      "line": "dev",
      "affair": "clerical",
      "phase": 5,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "tech",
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
          "text": "超标部分按标准核减，连号票据让经办写说明，当天的数当天结清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按标准核减超标部分，其余照报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "退回让经办自己找财务说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "睁只眼闭只眼签了，反正不是自己的钱"
        }
      ]
    },
    {
      "id": "dev.C7.g",
      "line": "dev",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "tech",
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
          "text": "让{dept}把增量构成逐项列出来，异常的写清原因，核完再报"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把异常增量问清原因，书面留痕后再报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的数报，备注「数据来源{dept}」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照报，月报嘛，下月再调回来就是"
        }
      ]
    },
    {
      "id": "dev.D1.f",
      "line": "dev",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "两个思路各写一页利弊和钱数，附上你的倾向，一并报主要领导定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "让科室把两个思路的成本和风险写清，先报分管碰一下"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按求稳的思路往前推，亮点明年再说"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "顺着领导最后一句的语气定，领导说啥就是啥"
        }
      ]
    },
    {
      "id": "dev.D2.e",
      "line": "dev",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "把两案的差异点、风险、钱数列成对照表，提请主要领导上会定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先按程序足的方案推，快方案做前期"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "拼一个折中方案，两边都不得罪"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁级别高听谁的，材料按领导口径改"
        }
      ]
    },
    {
      "id": "dev.D4.e",
      "line": "dev",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "tech",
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
          "text": "定会签顺序和时限，超时视为无意见，把规矩立成科室间的流程"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "当面把两个科室叫到一起，当场定顺序"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让主办科室先签，其余后补"
        },
        {
          "tier": "poor",
          "mods": {
            "overreach": 1
          },
          "text": "你替他们都签了，先把事办了"
        }
      ]
    },
    {
      "id": "dev.D5.e",
      "line": "dev",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "按政策刚性、绩效、进度三项打分排序，方案上会，过程留痕"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按轻重缓急拟分配方案报领导"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按申报比例匀着切"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁跟得紧给谁，剩下的下次再补"
        }
      ]
    },
    {
      "id": "dev.D6.e",
      "line": "dev",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "逐条对问题列整改措施，每条有责任人和时限，销号标准写清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把措施落到事和人，时限明确"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按「高度重视+若干措施」的通用写法报"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把问题改个说法，写成「个别现象」"
        }
      ]
    },
    {
      "id": "dev.E2.d",
      "line": "dev",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "催经办远程传材料，缺的部分先按已有材料拟底稿，会前送到各位委员手上"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "催到材料再上会，会期顺延半天"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "材料不齐也上会，会上口头补充"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "取消议题，下次再说"
        }
      ]
    },
    {
      "id": "dev.E3.d",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "按新规定办，把新旧差异和过渡安排写清，报分管领导备案"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按新规定办，老办法涉及的存量个案单独理出来"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "存量按惯例、增量按新规"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "搁置，等领导表态"
        }
      ]
    },
    {
      "id": "dev.E5.d",
      "line": "dev",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "把五摊活按重要度理出清单，申请借调一人，过渡期分工和时限明确到人"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先借调一人顶岗，把急件优先排掉"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让大家轮流兼着，能扛几天扛几天"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把不急的活往后压，出了问题再说"
        }
      ]
    },
    {
      "id": "dev.E7.d",
      "line": "dev",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "连夜把欠账补录，注明补录原因和时间，以后每月月底固定核一次"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把欠的两个月补录，备注原因"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "只补本月，历史差异写说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按报表数倒填台账，先对上再说"
        }
      ]
    },
    {
      "id": "dev.M3.d",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "tech",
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
          "text": "让两案把风险和钱数摆到桌面，按程序拍板，落选方案转入储备并说明理由"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "拍板其中一个，要求把另一案的可取处吸收进来"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "再放一个月，让两案都补充论证"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按和自己走得近的那位领导的意见定"
        }
      ]
    },
    {
      "id": "dev.M5.e",
      "line": "dev",
      "affair": "deliberative",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "tech",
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
          "text": "按「保刚性、压一般、缓亮点」定盘子，超支部分列明来源和责任再签批"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先保刚性支出，亮点按七成安排"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按部门基数同比压缩一轮"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "都答应下来，缺口往明年挪"
        }
      ]
    },
    {
      "id": "dev.M6.d",
      "line": "dev",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "tech",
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
          "text": "退回重报，按「谁决策谁担责」把责任分层，该上追的写明依据"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求把决策环节的责任一并说清再报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的名单批，加一句「举一反三」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "签了，基层担着，班子落个清静"
        }
      ]
    },
    {
      "id": "dev.P2.d",
      "line": "dev",
      "affair": "deliberative",
      "phase": 2,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "tech",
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
          "text": "把资金缺口和两条替代路径写成一页纸退回，成熟再上会"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求补齐资金来源后再排议题"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "同意上会，会上把资金问题摆到桌面"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照排，先议起来再说"
        }
      ]
    },
    {
      "id": "dev.P3.d",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "tech",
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
          "text": "拍板干，但把风险点和退出机制写进纪要，责任到人"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "拍板按稳妥方案干，先试点后推开"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "再调研一个月，下次会定"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "不表态，让分管领导自己担着干"
        }
      ]
    },
    {
      "id": "dev.P6.e",
      "line": "dev",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "tech",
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
          "text": "按事实和纪法定性，该谁的责任谁担，程序一步不缺"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "同意问责，但要求把事实部分再核一遍"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按分管意见办"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "压下来不议，护一护骨干"
        }
      ]
    },
    {
      "id": "dev.C1.h",
      "line": "dev",
      "affair": "executive",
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
          "text": "把差数逐项对到台账和底册，空栏打电话问清再填，重报前留一份底稿"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "差数按台账改，空栏问清补上，下班前报出去"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的数先报，备注「数据由{dept}提供」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照上年的表改个日期报上去"
        }
      ]
    },
    {
      "id": "dev.C4.i",
      "line": "dev",
      "affair": "executive",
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
          "text": "缺件写成一次性告知单，能网上补的教他补，补齐当天优先受理"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "出一次性告知单，把补齐的路径和时限说清"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按规定退件，附告知单"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先收下再说，缺的让他们回头自己想办法"
        }
      ]
    },
    {
      "id": "dev.C5.i",
      "line": "dev",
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
          "text": "超标部分按标准核减，连号票据让经办写说明，当天的数当天结清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按标准核减超标部分，其余照报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "退回让经办自己找财务说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "睁只眼闭只眼签了，反正不是自己的钱"
        }
      ]
    },
    {
      "id": "dev.C7.h",
      "line": "dev",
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
          "text": "让{dept}把增量构成逐项列出来，异常的写清原因，核完再报"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把异常增量问清原因，书面留痕后再报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的数报，备注「数据来源{dept}」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照报，月报嘛，下月再调回来就是"
        }
      ]
    },
    {
      "id": "dev.D1.g",
      "line": "dev",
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
          "text": "两个思路各写一页利弊和钱数，附上你的倾向，一并报主要领导定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "让科室把两个思路的成本和风险写清，先报分管碰一下"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按求稳的思路往前推，亮点明年再说"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "顺着领导最后一句的语气定，领导说啥就是啥"
        }
      ]
    },
    {
      "id": "dev.D2.f",
      "line": "dev",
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
          "text": "把两案的差异点、风险、钱数列成对照表，提请主要领导上会定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先按程序足的方案推，快方案做前期"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "拼一个折中方案，两边都不得罪"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁级别高听谁的，材料按领导口径改"
        }
      ]
    },
    {
      "id": "dev.D4.f",
      "line": "dev",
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
          "text": "定会签顺序和时限，超时视为无意见，把规矩立成科室间的流程"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "当面把两个科室叫到一起，当场定顺序"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让主办科室先签，其余后补"
        },
        {
          "tier": "poor",
          "mods": {
            "overreach": 1
          },
          "text": "你替他们都签了，先把事办了"
        }
      ]
    },
    {
      "id": "dev.D5.f",
      "line": "dev",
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
          "text": "按政策刚性、绩效、进度三项打分排序，方案上会，过程留痕"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按轻重缓急拟分配方案报领导"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按申报比例匀着切"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁跟得紧给谁，剩下的下次再补"
        }
      ]
    },
    {
      "id": "dev.D6.f",
      "line": "dev",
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
          "text": "逐条对问题列整改措施，每条有责任人和时限，销号标准写清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把措施落到事和人，时限明确"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按「高度重视+若干措施」的通用写法报"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把问题改个说法，写成「个别现象」"
        }
      ]
    },
    {
      "id": "dev.E2.e",
      "line": "dev",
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
          "text": "催经办远程传材料，缺的部分先按已有材料拟底稿，会前送到各位委员手上"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "催到材料再上会，会期顺延半天"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "材料不齐也上会，会上口头补充"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "取消议题，下次再说"
        }
      ]
    },
    {
      "id": "dev.E3.e",
      "line": "dev",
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
          "text": "按新规定办，把新旧差异和过渡安排写清，报分管领导备案"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按新规定办，老办法涉及的存量个案单独理出来"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "存量按惯例、增量按新规"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "搁置，等领导表态"
        }
      ]
    },
    {
      "id": "dev.E5.e",
      "line": "dev",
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
          "text": "把五摊活按重要度理出清单，申请借调一人，过渡期分工和时限明确到人"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先借调一人顶岗，把急件优先排掉"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让大家轮流兼着，能扛几天扛几天"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把不急的活往后压，出了问题再说"
        }
      ]
    },
    {
      "id": "dev.E7.e",
      "line": "dev",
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
          "text": "连夜把欠账补录，注明补录原因和时间，以后每月月底固定核一次"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把欠的两个月补录，备注原因"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "只补本月，历史差异写说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按报表数倒填台账，先对上再说"
        }
      ]
    },
    {
      "id": "dev.M3.e",
      "line": "dev",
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
          "text": "让两案把风险和钱数摆到桌面，按程序拍板，落选方案转入储备并说明理由"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "拍板其中一个，要求把另一案的可取处吸收进来"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "再放一个月，让两案都补充论证"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按和自己走得近的那位领导的意见定"
        }
      ]
    },
    {
      "id": "dev.M5.f",
      "line": "dev",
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
          "text": "按「保刚性、压一般、缓亮点」定盘子，超支部分列明来源和责任再签批"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先保刚性支出，亮点按七成安排"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按部门基数同比压缩一轮"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "都答应下来，缺口往明年挪"
        }
      ]
    },
    {
      "id": "dev.M6.e",
      "line": "dev",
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
          "text": "退回重报，按「谁决策谁担责」把责任分层，该上追的写明依据"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求把决策环节的责任一并说清再报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的名单批，加一句「举一反三」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "签了，基层担着，班子落个清静"
        }
      ]
    },
    {
      "id": "dev.P2.e",
      "line": "dev",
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
          "text": "把资金缺口和两条替代路径写成一页纸退回，成熟再上会"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求补齐资金来源后再排议题"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "同意上会，会上把资金问题摆到桌面"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照排，先议起来再说"
        }
      ]
    },
    {
      "id": "dev.P3.e",
      "line": "dev",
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
          "text": "拍板干，但把风险点和退出机制写进纪要，责任到人"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "拍板按稳妥方案干，先试点后推开"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "再调研一个月，下次会定"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "不表态，让分管领导自己担着干"
        }
      ]
    },
    {
      "id": "dev.P6.f",
      "line": "dev",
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
          "text": "按事实和纪法定性，该谁的责任谁担，程序一步不缺"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "同意问责，但要求把事实部分再核一遍"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按分管意见办"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "压下来不议，护一护骨干"
        }
      ]
    },
    {
      "id": "dev.C1.i",
      "line": "dev",
      "affair": "executive",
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
          "text": "把差数逐项对到台账和底册，空栏打电话问清再填，重报前留一份底稿"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "差数按台账改，空栏问清补上，下班前报出去"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的数先报，备注「数据由{dept}提供」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照上年的表改个日期报上去"
        }
      ]
    },
    {
      "id": "dev.C4.j",
      "line": "dev",
      "affair": "executive",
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
          "text": "缺件写成一次性告知单，能网上补的教他补，补齐当天优先受理"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "出一次性告知单，把补齐的路径和时限说清"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按规定退件，附告知单"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先收下再说，缺的让他们回头自己想办法"
        }
      ]
    },
    {
      "id": "dev.C5.j",
      "line": "dev",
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
          "text": "超标部分按标准核减，连号票据让经办写说明，当天的数当天结清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按标准核减超标部分，其余照报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "退回让经办自己找财务说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "睁只眼闭只眼签了，反正不是自己的钱"
        }
      ]
    },
    {
      "id": "dev.C7.i",
      "line": "dev",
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
          "text": "让{dept}把增量构成逐项列出来，异常的写清原因，核完再报"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把异常增量问清原因，书面留痕后再报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的数报，备注「数据来源{dept}」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照报，月报嘛，下月再调回来就是"
        }
      ]
    },
    {
      "id": "dev.D1.h",
      "line": "dev",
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
          "text": "两个思路各写一页利弊和钱数，附上你的倾向，一并报主要领导定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "让科室把两个思路的成本和风险写清，先报分管碰一下"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按求稳的思路往前推，亮点明年再说"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "顺着领导最后一句的语气定，领导说啥就是啥"
        }
      ]
    },
    {
      "id": "dev.D2.g",
      "line": "dev",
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
          "text": "把两案的差异点、风险、钱数列成对照表，提请主要领导上会定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先按程序足的方案推，快方案做前期"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "拼一个折中方案，两边都不得罪"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁级别高听谁的，材料按领导口径改"
        }
      ]
    },
    {
      "id": "dev.D4.g",
      "line": "dev",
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
          "text": "定会签顺序和时限，超时视为无意见，把规矩立成科室间的流程"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "当面把两个科室叫到一起，当场定顺序"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让主办科室先签，其余后补"
        },
        {
          "tier": "poor",
          "mods": {
            "overreach": 1
          },
          "text": "你替他们都签了，先把事办了"
        }
      ]
    },
    {
      "id": "dev.D5.g",
      "line": "dev",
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
          "text": "按政策刚性、绩效、进度三项打分排序，方案上会，过程留痕"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按轻重缓急拟分配方案报领导"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按申报比例匀着切"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁跟得紧给谁，剩下的下次再补"
        }
      ]
    },
    {
      "id": "dev.D6.g",
      "line": "dev",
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
          "text": "逐条对问题列整改措施，每条有责任人和时限，销号标准写清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把措施落到事和人，时限明确"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按「高度重视+若干措施」的通用写法报"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把问题改个说法，写成「个别现象」"
        }
      ]
    },
    {
      "id": "dev.E2.f",
      "line": "dev",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "E"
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
          "text": "催经办远程传材料，缺的部分先按已有材料拟底稿，会前送到各位委员手上"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "催到材料再上会，会期顺延半天"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "材料不齐也上会，会上口头补充"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "取消议题，下次再说"
        }
      ]
    },
    {
      "id": "dev.E3.f",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "E"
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
          "text": "按新规定办，把新旧差异和过渡安排写清，报分管领导备案"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按新规定办，老办法涉及的存量个案单独理出来"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "存量按惯例、增量按新规"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "搁置，等领导表态"
        }
      ]
    },
    {
      "id": "dev.E5.f",
      "line": "dev",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "urban",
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
          "text": "把五摊活按重要度理出清单，申请借调一人，过渡期分工和时限明确到人"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先借调一人顶岗，把急件优先排掉"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让大家轮流兼着，能扛几天扛几天"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把不急的活往后压，出了问题再说"
        }
      ]
    },
    {
      "id": "dev.E7.f",
      "line": "dev",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "urban",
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
          "text": "连夜把欠账补录，注明补录原因和时间，以后每月月底固定核一次"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把欠的两个月补录，备注原因"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "只补本月，历史差异写说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按报表数倒填台账，先对上再说"
        }
      ]
    },
    {
      "id": "dev.M3.f",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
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
          "text": "让两案把风险和钱数摆到桌面，按程序拍板，落选方案转入储备并说明理由"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "拍板其中一个，要求把另一案的可取处吸收进来"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "再放一个月，让两案都补充论证"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按和自己走得近的那位领导的意见定"
        }
      ]
    },
    {
      "id": "dev.M5.g",
      "line": "dev",
      "affair": "deliberative",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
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
          "text": "按「保刚性、压一般、缓亮点」定盘子，超支部分列明来源和责任再签批"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先保刚性支出，亮点按七成安排"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按部门基数同比压缩一轮"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "都答应下来，缺口往明年挪"
        }
      ]
    },
    {
      "id": "dev.M6.f",
      "line": "dev",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "M"
      ],
      "size": 1.5,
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
          "text": "退回重报，按「谁决策谁担责」把责任分层，该上追的写明依据"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求把决策环节的责任一并说清再报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的名单批，加一句「举一反三」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "签了，基层担着，班子落个清静"
        }
      ]
    },
    {
      "id": "dev.P2.f",
      "line": "dev",
      "affair": "deliberative",
      "phase": 2,
      "roles": [
        "P"
      ],
      "size": 1.5,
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
          "text": "把资金缺口和两条替代路径写成一页纸退回，成熟再上会"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求补齐资金来源后再排议题"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "同意上会，会上把资金问题摆到桌面"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照排，先议起来再说"
        }
      ]
    },
    {
      "id": "dev.P3.f",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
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
          "text": "拍板干，但把风险点和退出机制写进纪要，责任到人"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "拍板按稳妥方案干，先试点后推开"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "再调研一个月，下次会定"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "不表态，让分管领导自己担着干"
        }
      ]
    },
    {
      "id": "dev.P6.g",
      "line": "dev",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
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
          "text": "按事实和纪法定性，该谁的责任谁担，程序一步不缺"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "同意问责，但要求把事实部分再核一遍"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按分管意见办"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "压下来不议，护一护骨干"
        }
      ]
    },
    {
      "id": "dev.C1.j",
      "line": "dev",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "transport",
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
          "text": "把差数逐项对到台账和底册，空栏打电话问清再填，重报前留一份底稿"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "差数按台账改，空栏问清补上，下班前报出去"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的数先报，备注「数据由{dept}提供」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照上年的表改个日期报上去"
        }
      ]
    },
    {
      "id": "dev.C4.k",
      "line": "dev",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "transport",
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
          "text": "缺件写成一次性告知单，能网上补的教他补，补齐当天优先受理"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "出一次性告知单，把补齐的路径和时限说清"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按规定退件，附告知单"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先收下再说，缺的让他们回头自己想办法"
        }
      ]
    },
    {
      "id": "dev.C5.k",
      "line": "dev",
      "affair": "clerical",
      "phase": 5,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "transport",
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
          "text": "超标部分按标准核减，连号票据让经办写说明，当天的数当天结清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按标准核减超标部分，其余照报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "退回让经办自己找财务说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "睁只眼闭只眼签了，反正不是自己的钱"
        }
      ]
    },
    {
      "id": "dev.C7.j",
      "line": "dev",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "transport",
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
          "text": "让{dept}把增量构成逐项列出来，异常的写清原因，核完再报"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把异常增量问清原因，书面留痕后再报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的数报，备注「数据来源{dept}」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照报，月报嘛，下月再调回来就是"
        }
      ]
    },
    {
      "id": "dev.D1.i",
      "line": "dev",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "transport",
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
          "text": "两个思路各写一页利弊和钱数，附上你的倾向，一并报主要领导定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "让科室把两个思路的成本和风险写清，先报分管碰一下"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按求稳的思路往前推，亮点明年再说"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "顺着领导最后一句的语气定，领导说啥就是啥"
        }
      ]
    },
    {
      "id": "dev.D2.h",
      "line": "dev",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "transport",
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
          "text": "把两案的差异点、风险、钱数列成对照表，提请主要领导上会定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先按程序足的方案推，快方案做前期"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "拼一个折中方案，两边都不得罪"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁级别高听谁的，材料按领导口径改"
        }
      ]
    },
    {
      "id": "dev.D4.h",
      "line": "dev",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "transport",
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
          "text": "定会签顺序和时限，超时视为无意见，把规矩立成科室间的流程"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "当面把两个科室叫到一起，当场定顺序"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让主办科室先签，其余后补"
        },
        {
          "tier": "poor",
          "mods": {
            "overreach": 1
          },
          "text": "你替他们都签了，先把事办了"
        }
      ]
    },
    {
      "id": "dev.D5.h",
      "line": "dev",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "transport",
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
          "text": "按政策刚性、绩效、进度三项打分排序，方案上会，过程留痕"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按轻重缓急拟分配方案报领导"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按申报比例匀着切"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁跟得紧给谁，剩下的下次再补"
        }
      ]
    },
    {
      "id": "dev.D6.h",
      "line": "dev",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "transport",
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
          "text": "逐条对问题列整改措施，每条有责任人和时限，销号标准写清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把措施落到事和人，时限明确"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按「高度重视+若干措施」的通用写法报"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把问题改个说法，写成「个别现象」"
        }
      ]
    },
    {
      "id": "dev.E2.g",
      "line": "dev",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "transport",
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
          "text": "催经办远程传材料，缺的部分先按已有材料拟底稿，会前送到各位委员手上"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "催到材料再上会，会期顺延半天"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "材料不齐也上会，会上口头补充"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "取消议题，下次再说"
        }
      ]
    },
    {
      "id": "dev.E3.g",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "transport",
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
          "text": "按新规定办，把新旧差异和过渡安排写清，报分管领导备案"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按新规定办，老办法涉及的存量个案单独理出来"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "存量按惯例、增量按新规"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "搁置，等领导表态"
        }
      ]
    },
    {
      "id": "dev.E5.g",
      "line": "dev",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "transport",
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
          "text": "把五摊活按重要度理出清单，申请借调一人，过渡期分工和时限明确到人"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先借调一人顶岗，把急件优先排掉"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让大家轮流兼着，能扛几天扛几天"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把不急的活往后压，出了问题再说"
        }
      ]
    },
    {
      "id": "dev.E7.g",
      "line": "dev",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "transport",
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
          "text": "连夜把欠账补录，注明补录原因和时间，以后每月月底固定核一次"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把欠的两个月补录，备注原因"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "只补本月，历史差异写说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按报表数倒填台账，先对上再说"
        }
      ]
    },
    {
      "id": "dev.M3.g",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "transport",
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
          "text": "让两案把风险和钱数摆到桌面，按程序拍板，落选方案转入储备并说明理由"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "拍板其中一个，要求把另一案的可取处吸收进来"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "再放一个月，让两案都补充论证"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按和自己走得近的那位领导的意见定"
        }
      ]
    },
    {
      "id": "dev.M5.h",
      "line": "dev",
      "affair": "deliberative",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "transport",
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
          "text": "按「保刚性、压一般、缓亮点」定盘子，超支部分列明来源和责任再签批"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先保刚性支出，亮点按七成安排"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按部门基数同比压缩一轮"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "都答应下来，缺口往明年挪"
        }
      ]
    },
    {
      "id": "dev.M6.g",
      "line": "dev",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "transport",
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
          "text": "退回重报，按「谁决策谁担责」把责任分层，该上追的写明依据"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求把决策环节的责任一并说清再报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的名单批，加一句「举一反三」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "签了，基层担着，班子落个清静"
        }
      ]
    },
    {
      "id": "dev.P2.g",
      "line": "dev",
      "affair": "deliberative",
      "phase": 2,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "transport",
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
          "text": "把资金缺口和两条替代路径写成一页纸退回，成熟再上会"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求补齐资金来源后再排议题"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "同意上会，会上把资金问题摆到桌面"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照排，先议起来再说"
        }
      ]
    },
    {
      "id": "dev.P3.g",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "transport",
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
          "text": "拍板干，但把风险点和退出机制写进纪要，责任到人"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "拍板按稳妥方案干，先试点后推开"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "再调研一个月，下次会定"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "不表态，让分管领导自己担着干"
        }
      ]
    },
    {
      "id": "dev.P6.h",
      "line": "dev",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "transport",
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
          "text": "按事实和纪法定性，该谁的责任谁担，程序一步不缺"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "同意问责，但要求把事实部分再核一遍"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按分管意见办"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "压下来不议，护一护骨干"
        }
      ]
    },
    {
      "id": "dev.C1.k",
      "line": "dev",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "agri_water",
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
          "text": "把差数逐项对到台账和底册，空栏打电话问清再填，重报前留一份底稿"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "差数按台账改，空栏问清补上，下班前报出去"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的数先报，备注「数据由{dept}提供」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照上年的表改个日期报上去"
        }
      ]
    },
    {
      "id": "dev.C4.l",
      "line": "dev",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "agri_water",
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
          "text": "缺件写成一次性告知单，能网上补的教他补，补齐当天优先受理"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "出一次性告知单，把补齐的路径和时限说清"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按规定退件，附告知单"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先收下再说，缺的让他们回头自己想办法"
        }
      ]
    },
    {
      "id": "dev.C5.l",
      "line": "dev",
      "affair": "clerical",
      "phase": 5,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "agri_water",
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
          "text": "超标部分按标准核减，连号票据让经办写说明，当天的数当天结清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按标准核减超标部分，其余照报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "退回让经办自己找财务说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "睁只眼闭只眼签了，反正不是自己的钱"
        }
      ]
    },
    {
      "id": "dev.C7.k",
      "line": "dev",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "agri_water",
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
          "text": "让{dept}把增量构成逐项列出来，异常的写清原因，核完再报"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把异常增量问清原因，书面留痕后再报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的数报，备注「数据来源{dept}」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照报，月报嘛，下月再调回来就是"
        }
      ]
    },
    {
      "id": "dev.D1.j",
      "line": "dev",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "agri_water",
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
          "text": "两个思路各写一页利弊和钱数，附上你的倾向，一并报主要领导定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "让科室把两个思路的成本和风险写清，先报分管碰一下"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按求稳的思路往前推，亮点明年再说"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "顺着领导最后一句的语气定，领导说啥就是啥"
        }
      ]
    },
    {
      "id": "dev.D2.i",
      "line": "dev",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "agri_water",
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
          "text": "把两案的差异点、风险、钱数列成对照表，提请主要领导上会定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先按程序足的方案推，快方案做前期"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "拼一个折中方案，两边都不得罪"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁级别高听谁的，材料按领导口径改"
        }
      ]
    },
    {
      "id": "dev.D4.i",
      "line": "dev",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "agri_water",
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
          "text": "定会签顺序和时限，超时视为无意见，把规矩立成科室间的流程"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "当面把两个科室叫到一起，当场定顺序"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让主办科室先签，其余后补"
        },
        {
          "tier": "poor",
          "mods": {
            "overreach": 1
          },
          "text": "你替他们都签了，先把事办了"
        }
      ]
    },
    {
      "id": "dev.D5.i",
      "line": "dev",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "agri_water",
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
          "text": "按政策刚性、绩效、进度三项打分排序，方案上会，过程留痕"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按轻重缓急拟分配方案报领导"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按申报比例匀着切"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁跟得紧给谁，剩下的下次再补"
        }
      ]
    },
    {
      "id": "dev.D6.i",
      "line": "dev",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "agri_water",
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
          "text": "逐条对问题列整改措施，每条有责任人和时限，销号标准写清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把措施落到事和人，时限明确"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按「高度重视+若干措施」的通用写法报"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把问题改个说法，写成「个别现象」"
        }
      ]
    },
    {
      "id": "dev.E2.h",
      "line": "dev",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "agri_water",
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
          "text": "催经办远程传材料，缺的部分先按已有材料拟底稿，会前送到各位委员手上"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "催到材料再上会，会期顺延半天"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "材料不齐也上会，会上口头补充"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "取消议题，下次再说"
        }
      ]
    },
    {
      "id": "dev.E3.h",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "agri_water",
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
          "text": "按新规定办，把新旧差异和过渡安排写清，报分管领导备案"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按新规定办，老办法涉及的存量个案单独理出来"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "存量按惯例、增量按新规"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "搁置，等领导表态"
        }
      ]
    },
    {
      "id": "dev.E5.h",
      "line": "dev",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "agri_water",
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
          "text": "把五摊活按重要度理出清单，申请借调一人，过渡期分工和时限明确到人"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先借调一人顶岗，把急件优先排掉"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让大家轮流兼着，能扛几天扛几天"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把不急的活往后压，出了问题再说"
        }
      ]
    },
    {
      "id": "dev.E7.h",
      "line": "dev",
      "affair": "executive",
      "phase": 7,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "agri_water",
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
          "text": "连夜把欠账补录，注明补录原因和时间，以后每月月底固定核一次"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把欠的两个月补录，备注原因"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "只补本月，历史差异写说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按报表数倒填台账，先对上再说"
        }
      ]
    },
    {
      "id": "dev.M3.h",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "agri_water",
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
          "text": "让两案把风险和钱数摆到桌面，按程序拍板，落选方案转入储备并说明理由"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "拍板其中一个，要求把另一案的可取处吸收进来"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "再放一个月，让两案都补充论证"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按和自己走得近的那位领导的意见定"
        }
      ]
    },
    {
      "id": "dev.M5.i",
      "line": "dev",
      "affair": "deliberative",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "agri_water",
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
          "text": "按「保刚性、压一般、缓亮点」定盘子，超支部分列明来源和责任再签批"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先保刚性支出，亮点按七成安排"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按部门基数同比压缩一轮"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "都答应下来，缺口往明年挪"
        }
      ]
    },
    {
      "id": "dev.M6.h",
      "line": "dev",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "agri_water",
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
          "text": "退回重报，按「谁决策谁担责」把责任分层，该上追的写明依据"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求把决策环节的责任一并说清再报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按报来的名单批，加一句「举一反三」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "签了，基层担着，班子落个清静"
        }
      ]
    },
    {
      "id": "dev.P2.h",
      "line": "dev",
      "affair": "deliberative",
      "phase": 2,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "agri_water",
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
          "text": "把资金缺口和两条替代路径写成一页纸退回，成熟再上会"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求补齐资金来源后再排议题"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "同意上会，会上把资金问题摆到桌面"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照排，先议起来再说"
        }
      ]
    },
    {
      "id": "dev.P3.h",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "agri_water",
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
          "text": "拍板干，但把风险点和退出机制写进纪要，责任到人"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "拍板按稳妥方案干，先试点后推开"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "再调研一个月，下次会定"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "不表态，让分管领导自己担着干"
        }
      ]
    },
    {
      "id": "dev.P6.i",
      "line": "dev",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "agri_water",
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
          "text": "按事实和纪法定性，该谁的责任谁担，程序一步不缺"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "同意问责，但要求把事实部分再核一遍"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按分管意见办"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "压下来不议，护一护骨干"
        }
      ]
    },
    {
      "id": "dev.M3.i",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "tech",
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
          "text": "按职权法定原则当场定牵头单位，配合事项逐条写进纪要，定不了的报上级明确"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "指定牵头单位，配套责任写清"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "成立联合专班，两家共担"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先不明确，等上级点名"
        }
      ]
    },
    {
      "id": "dev.D5.j",
      "line": "dev",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "把两家的口径和资金余量摆到一张表，提请分管领导拍个头，配套方案书面明确"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "分别约谈两家，一周内给配套意见"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让项目单位先垫资，手续后补"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "继续等，反正急的又不是你"
        }
      ]
    },
    {
      "id": "dev.P3.i",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "tech",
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
          "text": "把两份答复捏成一份，明确「哪条办、哪条缓、哪条不办」和理由，约代表当面答复"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "退回两部门合出一份答复，限期重报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按两份答复的口径综合后转代表"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把两份都转给代表，让代表自己看"
        }
      ]
    },
    {
      "id": "dev.E5.i",
      "line": "dev",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "人按程序借，数据按「能共享的共享、涉敏的脱敏」，回函把边界写清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "借一人，数据先给非敏部分"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "回函说明困难，商量缩范围"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "拖着不回，等他们来催"
        }
      ]
    },
    {
      "id": "dev.M3.j",
      "line": "dev",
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
          "text": "按职权法定原则当场定牵头单位，配合事项逐条写进纪要，定不了的报上级明确"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "指定牵头单位，配套责任写清"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "成立联合专班，两家共担"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先不明确，等上级点名"
        }
      ]
    },
    {
      "id": "dev.D5.k",
      "line": "dev",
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
          "text": "把两家的口径和资金余量摆到一张表，提请分管领导拍个头，配套方案书面明确"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "分别约谈两家，一周内给配套意见"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让项目单位先垫资，手续后补"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "继续等，反正急的又不是你"
        }
      ]
    },
    {
      "id": "dev.P3.j",
      "line": "dev",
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
          "text": "把两份答复捏成一份，明确「哪条办、哪条缓、哪条不办」和理由，约代表当面答复"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "退回两部门合出一份答复，限期重报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按两份答复的口径综合后转代表"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把两份都转给代表，让代表自己看"
        }
      ]
    },
    {
      "id": "dev.E5.j",
      "line": "dev",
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
          "text": "人按程序借，数据按「能共享的共享、涉敏的脱敏」，回函把边界写清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "借一人，数据先给非敏部分"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "回函说明困难，商量缩范围"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "拖着不回，等他们来催"
        }
      ]
    },
    {
      "id": "dev.M3.k",
      "line": "dev",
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
          "text": "按职权法定原则当场定牵头单位，配合事项逐条写进纪要，定不了的报上级明确"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "指定牵头单位，配套责任写清"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "成立联合专班，两家共担"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先不明确，等上级点名"
        }
      ]
    },
    {
      "id": "dev.D5.l",
      "line": "dev",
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
          "text": "把两家的口径和资金余量摆到一张表，提请分管领导拍个头，配套方案书面明确"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "分别约谈两家，一周内给配套意见"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让项目单位先垫资，手续后补"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "继续等，反正急的又不是你"
        }
      ]
    },
    {
      "id": "dev.P3.k",
      "line": "dev",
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
          "text": "把两份答复捏成一份，明确「哪条办、哪条缓、哪条不办」和理由，约代表当面答复"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "退回两部门合出一份答复，限期重报"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按两份答复的口径综合后转代表"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把两份都转给代表，让代表自己看"
        }
      ]
    },
    {
      "id": "dev.E5.k",
      "line": "dev",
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
          "text": "人按程序借，数据按「能共享的共享、涉敏的脱敏」，回函把边界写清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "借一人，数据先给非敏部分"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "回函说明困难，商量缩范围"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "拖着不回，等他们来催"
        }
      ]
    },
    {
      "id": "dev.M3.l",
      "line": "dev",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "transport",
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
          "text": "按职权法定原则当场定牵头单位，配合事项逐条写进纪要，定不了的报上级明确"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "指定牵头单位，配套责任写清"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "成立联合专班，两家共担"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先不明确，等上级点名"
        }
      ]
    },
    {
      "id": "dev.D5.m",
      "line": "dev",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "transport",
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
          "text": "把两家的口径和资金余量摆到一张表，提请分管领导拍个头，配套方案书面明确"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "分别约谈两家，一周内给配套意见"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让项目单位先垫资，手续后补"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "继续等，反正急的又不是你"
        }
      ]
    },
    {
      "id": "dev.D6.j",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "约前三位签名代表当面谈，把三次反映的办理记录逐条对，给出书面答复时限"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "安排专人核查三次反映的原始记录，一周内答复"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "转{dept}核查，要求出书面情况"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按信访流程登记转办，走完程序即可"
        }
      ]
    },
    {
      "id": "dev.P6.j",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "tech",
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
          "text": "定牵头单位和办结时限，把两个部门叫到一起当面分责任，办结前每周报进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "明确牵头单位，限期办结"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "批转分管领导协调"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "在台账上把「正在协调」改成「持续推进」"
        }
      ]
    },
    {
      "id": "dev.C4.n",
      "line": "dev",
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
          "text": "先到窗口安抚，把积压号逐个过，能当场办的办，办不了的发告知单并留联系方式"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "开临时窗口分流，把情绪大的几位请到接待室谈"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让保安维持秩序，按号正常叫"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "拉下卷帘门「设备检修」，改天再来"
        }
      ]
    },
    {
      "id": "dev.E5.m",
      "line": "dev",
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
          "text": "一边联系技术抢修，一边开人工收件台，收下材料承诺系统恢复后优先录入"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "抢修系统，同时出公告说明原因和恢复时间"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让群众改天再来，大厅广播说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "等系统自己恢复，谁闹谁优先"
        }
      ]
    },
    {
      "id": "dev.D6.k",
      "line": "dev",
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
          "text": "约前三位签名代表当面谈，把三次反映的办理记录逐条对，给出书面答复时限"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "安排专人核查三次反映的原始记录，一周内答复"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "转{dept}核查，要求出书面情况"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按信访流程登记转办，走完程序即可"
        }
      ]
    },
    {
      "id": "dev.P6.k",
      "line": "dev",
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
          "text": "定牵头单位和办结时限，把两个部门叫到一起当面分责任，办结前每周报进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "明确牵头单位，限期办结"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "批转分管领导协调"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "在台账上把「正在协调」改成「持续推进」"
        }
      ]
    },
    {
      "id": "dev.C4.o",
      "line": "dev",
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
          "text": "先到窗口安抚，把积压号逐个过，能当场办的办，办不了的发告知单并留联系方式"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "开临时窗口分流，把情绪大的几位请到接待室谈"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让保安维持秩序，按号正常叫"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "拉下卷帘门「设备检修」，改天再来"
        }
      ]
    },
    {
      "id": "dev.E5.n",
      "line": "dev",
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
          "text": "一边联系技术抢修，一边开人工收件台，收下材料承诺系统恢复后优先录入"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "抢修系统，同时出公告说明原因和恢复时间"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让群众改天再来，大厅广播说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "等系统自己恢复，谁闹谁优先"
        }
      ]
    },
    {
      "id": "dev.D6.l",
      "line": "dev",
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
          "text": "约前三位签名代表当面谈，把三次反映的办理记录逐条对，给出书面答复时限"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "安排专人核查三次反映的原始记录，一周内答复"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "转{dept}核查，要求出书面情况"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按信访流程登记转办，走完程序即可"
        }
      ]
    },
    {
      "id": "dev.M5.l",
      "line": "dev",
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
          "text": "按「户籍+实际居住」双条件定档，特殊情形单列听证，方案公示后再实施"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先按多数意见定档，少数情形一户一议"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按户籍算，执行中再个案调整"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁先闹得凶按谁的来"
        }
      ]
    },
    {
      "id": "dev.P6.l",
      "line": "dev",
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
          "text": "定牵头单位和办结时限，把两个部门叫到一起当面分责任，办结前每周报进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "明确牵头单位，限期办结"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "批转分管领导协调"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "在台账上把「正在协调」改成「持续推进」"
        }
      ]
    },
    {
      "id": "dev.C4.p",
      "line": "dev",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "transport",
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
          "text": "先到窗口安抚，把积压号逐个过，能当场办的办，办不了的发告知单并留联系方式"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "开临时窗口分流，把情绪大的几位请到接待室谈"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让保安维持秩序，按号正常叫"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "拉下卷帘门「设备检修」，改天再来"
        }
      ]
    },
    {
      "id": "dev.E5.o",
      "line": "dev",
      "affair": "service",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "transport",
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
          "text": "一边联系技术抢修，一边开人工收件台，收下材料承诺系统恢复后优先录入"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "抢修系统，同时出公告说明原因和恢复时间"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让群众改天再来，大厅广播说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "等系统自己恢复，谁闹谁优先"
        }
      ]
    },
    {
      "id": "dev.D6.m",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "transport",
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
          "text": "约前三位签名代表当面谈，把三次反映的办理记录逐条对，给出书面答复时限"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "安排专人核查三次反映的原始记录，一周内答复"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "转{dept}核查，要求出书面情况"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按信访流程登记转办，走完程序即可"
        }
      ]
    },
    {
      "id": "dev.M5.m",
      "line": "dev",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "transport",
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
          "text": "按「户籍+实际居住」双条件定档，特殊情形单列听证，方案公示后再实施"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先按多数意见定档，少数情形一户一议"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按户籍算，执行中再个案调整"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁先闹得凶按谁的来"
        }
      ]
    },
    {
      "id": "dev.P6.m",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "transport",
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
          "text": "定牵头单位和办结时限，把两个部门叫到一起当面分责任，办结前每周报进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "明确牵头单位，限期办结"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "批转分管领导协调"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "在台账上把「正在协调」改成「持续推进」"
        }
      ]
    },
    {
      "id": "dev.C4.q",
      "line": "dev",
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
          "text": "先到窗口安抚，把积压号逐个过，能当场办的办，办不了的发告知单并留联系方式"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "开临时窗口分流，把情绪大的几位请到接待室谈"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让保安维持秩序，按号正常叫"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "拉下卷帘门「设备检修」，改天再来"
        }
      ]
    },
    {
      "id": "dev.E5.p",
      "line": "dev",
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
          "text": "一边联系技术抢修，一边开人工收件台，收下材料承诺系统恢复后优先录入"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "抢修系统，同时出公告说明原因和恢复时间"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让群众改天再来，大厅广播说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "等系统自己恢复，谁闹谁优先"
        }
      ]
    },
    {
      "id": "dev.D6.n",
      "line": "dev",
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
          "text": "约前三位签名代表当面谈，把三次反映的办理记录逐条对，给出书面答复时限"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "安排专人核查三次反映的原始记录，一周内答复"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "转{dept}核查，要求出书面情况"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按信访流程登记转办，走完程序即可"
        }
      ]
    },
    {
      "id": "dev.M5.n",
      "line": "dev",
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
          "text": "按「户籍+实际居住」双条件定档，特殊情形单列听证，方案公示后再实施"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先按多数意见定档，少数情形一户一议"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按户籍算，执行中再个案调整"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁先闹得凶按谁的来"
        }
      ]
    },
    {
      "id": "dev.P6.n",
      "line": "dev",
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
          "text": "定牵头单位和办结时限，把两个部门叫到一起当面分责任，办结前每周报进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "明确牵头单位，限期办结"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "批转分管领导协调"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "在台账上把「正在协调」改成「持续推进」"
        }
      ]
    },
    {
      "id": "dev.D6.o",
      "line": "dev",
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
          "text": "约前三位签名代表当面谈，把三次反映的办理记录逐条对，给出书面答复时限"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "安排专人核查三次反映的原始记录，一周内答复"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "转{dept}核查，要求出书面情况"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按信访流程登记转办，走完程序即可"
        }
      ]
    },
    {
      "id": "dev.P6.o",
      "line": "dev",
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
          "text": "定牵头单位和办结时限，把两个部门叫到一起当面分责任，办结前每周报进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "明确牵头单位，限期办结"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "批转分管领导协调"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "在台账上把「正在协调」改成「持续推进」"
        }
      ]
    },
    {
      "id": "dev.C4.s",
      "line": "dev",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "supply",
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
          "text": "先到窗口安抚，把积压号逐个过，能当场办的办，办不了的发告知单并留联系方式"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "开临时窗口分流，把情绪大的几位请到接待室谈"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让保安维持秩序，按号正常叫"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "拉下卷帘门「设备检修」，改天再来"
        }
      ]
    },
    {
      "id": "dev.E5.r",
      "line": "dev",
      "affair": "service",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "supply",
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
          "text": "一边联系技术抢修，一边开人工收件台，收下材料承诺系统恢复后优先录入"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "抢修系统，同时出公告说明原因和恢复时间"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让群众改天再来，大厅广播说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "等系统自己恢复，谁闹谁优先"
        }
      ]
    },
    {
      "id": "dev.D6.p",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "supply",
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
          "text": "约前三位签名代表当面谈，把三次反映的办理记录逐条对，给出书面答复时限"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "安排专人核查三次反映的原始记录，一周内答复"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "转{dept}核查，要求出书面情况"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按信访流程登记转办，走完程序即可"
        }
      ]
    },
    {
      "id": "dev.P6.p",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "supply",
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
          "text": "定牵头单位和办结时限，把两个部门叫到一起当面分责任，办结前每周报进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "明确牵头单位，限期办结"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "批转分管领导协调"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "在台账上把「正在协调」改成「持续推进」"
        }
      ]
    },
    {
      "id": "dev.C4.t",
      "line": "dev",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "tech",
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
          "text": "退回重拟，答复要有结论、依据和时限，先给{person}去个电话说明进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "让经办科室补齐结论再发，今天先电话回复当事人"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按「已受理、正在办理」先答复，别超期"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照原稿发出去，签收了就算办结"
        }
      ]
    },
    {
      "id": "dev.D6.q",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "抽二十条差评工单逐条回访，把能改的流程问题列出来，真无理的也写出解释口径"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求{dept}逐单回访差评，出整改清单"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "写「诉求多元、解释到位率低」的情况说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "让{dept}挨个给投诉人打电话改满意率"
        }
      ]
    },
    {
      "id": "dev.M5.q",
      "line": "dev",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "tech",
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
          "text": "逐拨登记造册，能定的当场定，定不了的给时限，安排专人一周内逐一回访"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把诉求分类交办，明确牵头单位和时限"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按接访流程登记转办"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "让办公室应付，自己从后门去开会"
        }
      ]
    },
    {
      "id": "dev.P6.q",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "tech",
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
          "text": "两小时内出第一次通报：讲事实、讲正在做的事、留反馈渠道，线下同步解决诉求"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先出情况说明，线下加快处置"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让宣传口按流程监测，不轻易回应"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "找人删帖压热度，线下装没事"
        }
      ]
    },
    {
      "id": "dev.C4.u",
      "line": "dev",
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
          "text": "退回重拟，答复要有结论、依据和时限，先给{person}去个电话说明进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "让经办科室补齐结论再发，今天先电话回复当事人"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按「已受理、正在办理」先答复，别超期"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照原稿发出去，签收了就算办结"
        }
      ]
    },
    {
      "id": "dev.D6.r",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "commerce_soe",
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
          "text": "抽二十条差评工单逐条回访，把能改的流程问题列出来，真无理的也写出解释口径"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求{dept}逐单回访差评，出整改清单"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "写「诉求多元、解释到位率低」的情况说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "让{dept}挨个给投诉人打电话改满意率"
        }
      ]
    },
    {
      "id": "dev.M5.r",
      "line": "dev",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "commerce_soe",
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
          "text": "逐拨登记造册，能定的当场定，定不了的给时限，安排专人一周内逐一回访"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把诉求分类交办，明确牵头单位和时限"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按接访流程登记转办"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "让办公室应付，自己从后门去开会"
        }
      ]
    },
    {
      "id": "dev.P6.r",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "commerce_soe",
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
          "text": "两小时内出第一次通报：讲事实、讲正在做的事、留反馈渠道，线下同步解决诉求"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先出情况说明，线下加快处置"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让宣传口按流程监测，不轻易回应"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "找人删帖压热度，线下装没事"
        }
      ]
    },
    {
      "id": "dev.C4.v",
      "line": "dev",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "urban",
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
          "text": "退回重拟，答复要有结论、依据和时限，先给{person}去个电话说明进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "让经办科室补齐结论再发，今天先电话回复当事人"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按「已受理、正在办理」先答复，别超期"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照原稿发出去，签收了就算办结"
        }
      ]
    },
    {
      "id": "dev.D6.s",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "urban",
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
          "text": "抽二十条差评工单逐条回访，把能改的流程问题列出来，真无理的也写出解释口径"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求{dept}逐单回访差评，出整改清单"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "写「诉求多元、解释到位率低」的情况说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "让{dept}挨个给投诉人打电话改满意率"
        }
      ]
    },
    {
      "id": "dev.M5.s",
      "line": "dev",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "urban",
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
          "text": "逐拨登记造册，能定的当场定，定不了的给时限，安排专人一周内逐一回访"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把诉求分类交办，明确牵头单位和时限"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按接访流程登记转办"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "让办公室应付，自己从后门去开会"
        }
      ]
    },
    {
      "id": "dev.P6.s",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 2,
      "cluster": "urban",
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
          "text": "两小时内出第一次通报：讲事实、讲正在做的事、留反馈渠道，线下同步解决诉求"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先出情况说明，线下加快处置"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让宣传口按流程监测，不轻易回应"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "找人删帖压热度，线下装没事"
        }
      ]
    },
    {
      "id": "dev.C4.w",
      "line": "dev",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "transport",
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
          "text": "退回重拟，答复要有结论、依据和时限，先给{person}去个电话说明进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "让经办科室补齐结论再发，今天先电话回复当事人"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按「已受理、正在办理」先答复，别超期"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照原稿发出去，签收了就算办结"
        }
      ]
    },
    {
      "id": "dev.E5.v",
      "line": "dev",
      "affair": "service",
      "phase": 5,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "transport",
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
      "title": "{subject}的补贴发错了，{person}找上门",
      "body": "{subject}的补贴名单出来，{person}发现自己比同村人少了一档，直接找到科里。一查，是{dept}报名单时把两个村的名字录串了。",
      "slots": {
        "subject": {
          "kind": "word",
          "words": [
            "农机购置",
            "耕地地力保护",
            "退耕还林",
            "库区移民后期扶持",
            "生态公益林",
            "农村危房改造"
          ]
        },
        "person": {
          "kind": "person"
        },
        "dept": {
          "kind": "dept"
        }
      },
      "opts": [
        {
          "tier": "great",
          "mods": {},
          "text": "当天核对原始名册，错了的更正补发，把名单来源和更正记录一并留档"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "让{dept}重新核实名单，错了的更正补发"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "先给{person}解释口径，让村里重新报"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "让他「下批次一起调」，先把人劝走"
        }
      ]
    },
    {
      "id": "dev.D6.t",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "transport",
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
          "text": "抽二十条差评工单逐条回访，把能改的流程问题列出来，真无理的也写出解释口径"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求{dept}逐单回访差评，出整改清单"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "写「诉求多元、解释到位率低」的情况说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "让{dept}挨个给投诉人打电话改满意率"
        }
      ]
    },
    {
      "id": "dev.M5.t",
      "line": "dev",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "transport",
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
          "text": "逐拨登记造册，能定的当场定，定不了的给时限，安排专人一周内逐一回访"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把诉求分类交办，明确牵头单位和时限"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按接访流程登记转办"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "让办公室应付，自己从后门去开会"
        }
      ]
    },
    {
      "id": "dev.C4.m",
      "line": "dev",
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
          "text": "先到窗口安抚，把积压号逐个过，能当场办的办，办不了的发告知单并留联系方式"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "开临时窗口分流，把情绪大的几位请到接待室谈"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让保安维持秩序，按号正常叫"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "拉下卷帘门「设备检修」，改天再来"
        }
      ]
    },
    {
      "id": "dev.E5.l",
      "line": "dev",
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
          "text": "一边联系技术抢修，一边开人工收件台，收下材料承诺系统恢复后优先录入"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "抢修系统，同时出公告说明原因和恢复时间"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让群众改天再来，大厅广播说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "等系统自己恢复，谁闹谁优先"
        }
      ]
    },
    {
      "id": "dev.D6.u",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "tech",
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
          "text": "约前三位签名代表当面谈，把三次反映的办理记录逐条对，给出书面答复时限"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "安排专人核查三次反映的原始记录，一周内答复"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "转{dept}核查，要求出书面情况"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按信访流程登记转办，走完程序即可"
        }
      ]
    },
    {
      "id": "dev.M5.j",
      "line": "dev",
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
          "text": "按「户籍+实际居住」双条件定档，特殊情形单列听证，方案公示后再实施"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先按多数意见定档，少数情形一户一议"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按户籍算，执行中再个案调整"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁先闹得凶按谁的来"
        }
      ]
    },
    {
      "id": "dev.P6.t",
      "line": "dev",
      "affair": "service",
      "phase": 6,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "tech",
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
          "text": "定牵头单位和办结时限，把两个部门叫到一起当面分责任，办结前每周报进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "明确牵头单位，限期办结"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "批转分管领导协调"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "在台账上把「正在协调」改成「持续推进」"
        }
      ]
    },
    {
      "id": "dev.C4.r",
      "line": "dev",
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
          "text": "先到窗口安抚，把积压号逐个过，能当场办的办，办不了的发告知单并留联系方式"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "开临时窗口分流，把情绪大的几位请到接待室谈"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让保安维持秩序，按号正常叫"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "拉下卷帘门「设备检修」，改天再来"
        }
      ]
    },
    {
      "id": "dev.E5.q",
      "line": "dev",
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
          "text": "一边联系技术抢修，一边开人工收件台，收下材料承诺系统恢复后优先录入"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "抢修系统，同时出公告说明原因和恢复时间"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让群众改天再来，大厅广播说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "等系统自己恢复，谁闹谁优先"
        }
      ]
    },
    {
      "id": "dev.D6.v",
      "line": "dev",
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
          "text": "约前三位签名代表当面谈，把三次反映的办理记录逐条对，给出书面答复时限"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "安排专人核查三次反映的原始记录，一周内答复"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "转{dept}核查，要求出书面情况"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按信访流程登记转办，走完程序即可"
        }
      ]
    },
    {
      "id": "dev.M5.k",
      "line": "dev",
      "affair": "service",
      "phase": 5,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "transport",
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
          "text": "按「户籍+实际居住」双条件定档，特殊情形单列听证，方案公示后再实施"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先按多数意见定档，少数情形一户一议"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按户籍算，执行中再个案调整"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁先闹得凶按谁的来"
        }
      ]
    },
    {
      "id": "dev.P6.u",
      "line": "dev",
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
          "text": "定牵头单位和办结时限，把两个部门叫到一起当面分责任，办结前每周报进度"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "明确牵头单位，限期办结"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "批转分管领导协调"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "在台账上把「正在协调」改成「持续推进」"
        }
      ]
    },
    {
      "id": "dev.C4.x",
      "line": "dev",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "transport",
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
          "text": "先到窗口安抚，把积压号逐个过，能当场办的办，办不了的发告知单并留联系方式"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "开临时窗口分流，把情绪大的几位请到接待室谈"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让保安维持秩序，按号正常叫"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "拉下卷帘门「设备检修」，改天再来"
        }
      ]
    }
  ], 'dev');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
