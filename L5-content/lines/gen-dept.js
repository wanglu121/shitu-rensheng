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
          "text": "三处逐条改，拿不准的那处写两个方案供选，改完先请老同事过一眼再送"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "三处按批注改完，送主任复核后再报分管"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "能改的改，改不动的原文保留，附一句情况说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把批注当成没看见，原稿再送一遍"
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
          "text": "三本账逐笔核对，把重复和漏登的更正留痕，顺手写一条月度对账的流程建议"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把差异逐笔找出来更正，备注原因"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按系统数为准，台账补登"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把台账数字改成和报表一致，先糊弄过这个月"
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
          "text": "把指标余量和两个口子的刚性需求列在同一张表上，按轻重缓急排方案报领导定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "列出余量和需求，按轻重缓急拟分配方案"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按上报先后各分一半，先保眼前"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁催得凶先给谁，剩下的下月再说"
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
          "text": "按经办记录逐笔补齐复印件并注明补档原因，写进归档说明"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "能补的补，补不到的列清单说明"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "卷宗里夹一张缺页说明，先过关"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "抽掉目录里对应条目，装作没有这三页"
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
          "text": "把政策依据和今年口径的变化写成两行纸，提出「个案从严、面上从紧」的意见报主要领导"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "签「按现行口径暂缓」，把理由说清退回"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "电话里先稳住，让{dept}补一份情况说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先批了，口径的事以后再说"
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
          "text": "把越线那一条改成合规口径，附政策依据退回修改，其余部分先过"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求删改越线条款后再上会"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "照报，把风险写进请示里"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "签了，出了事再说"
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
          "text": "按现场实况写核查记录，要求限期整改并列入下月回头看"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "现场指出问题，限期整改"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "记录在案，让{dept}出书面进度承诺"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把「已完成」改成「基本完成」，大家都好看"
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
          "text": "拟「保重点+保基本」两档方案，把取舍标准写清，提请班子会定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按「保重点」拟方案，附基本盘说明"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按老办法切，谁有意见会上说"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先按关系远近私下沟通好了再上会"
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
          "text": "把短板拆到具体事项和数，措施写成能考核的动作，报领导审定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把短板原因和改进措施写实"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按「客观因素+下步举措」两段写"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把排名口径再核一遍，换个算法规避"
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
          "text": "和上级联系调整视频会时间；调不动就提出「领导出席视频会、专题会委托主持」的方案"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把专题会改到下午，通知相关人员"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "两个会都按原时间开，领导自己取舍"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "让两个会都改期，谁催改谁的"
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
          "text": "你先接住，按轻重分给两人搭手，完成后在周例会上把分工说清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "指定一人主办、一人配合，限期完成"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "自己先干着，下不为例"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁也不派，压到自己手上慢慢拖"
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
          "text": "把已用和待支逐笔列出，该停的停、该调的调科目，说明提前写好报财务"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先压后半年非急支出，向财务报调剂申请"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按进度花钱，超支说明年底一起写"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把今年剩的活记到明年头上，今年先平账"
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
          "text": "按原始分工写实，主责配合都列上，总结里把协作机制写一句"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按分工写，主责在前、配合在后"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "写成「相关科室共同完成」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁先报的按谁的写"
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
          "text": "材料先发各位委员提前看，议题上会但把表决挪到下次，先把话说透"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "同意加议题，要求材料连夜补齐发出"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "本次只听取不决策，下次再议"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照加，会上现看现定"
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
          "text": "先补上会程序再签，让办公室把议题列入下次班子会"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "签批，但要求把会议补充说明附在凭证后"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "先签，口头跟班子成员通个气"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "直接签了，程序的事没人追究"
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
          "text": "按现状迎检，把整改中的事项和时限做成展板讲清楚"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把能快速整改的三件事先落掉，其余如实说明"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让{dept}按常规准备，不特意布置"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "连夜粉墙遮丑，台账按完成填"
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
          "text": "把两人的实绩和反映逐条核实，按程序先议干部再定，争议点摆到桌面"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按程序上会表决，会前逐一听取班子成员意见"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "先明确一位主持工作，观察半年"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "看谁活动得勤就定谁"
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
          "text": "按新精神逐条对表，该调的调，调整理由和影响写清，会上统一后再发文"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先把明显冲突的两条停了，其余照旧"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "发个通知要求对表，具体由分管去办"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先按原安排干，等上级催了再说"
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
          "text": "让汇报跳过成绩直接讲问题和整改，当场点名两件拖而未决的事定责任"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求补充问题部分，限期整改"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "听完，批一句「抓好落实」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "早点散会，大家都体面"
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
          "text": "三处逐条改，拿不准的那处写两个方案供选，改完先请老同事过一眼再送"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "三处按批注改完，送主任复核后再报分管"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "能改的改，改不动的原文保留，附一句情况说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把批注当成没看见，原稿再送一遍"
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
          "text": "三本账逐笔核对，把重复和漏登的更正留痕，顺手写一条月度对账的流程建议"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把差异逐笔找出来更正，备注原因"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按系统数为准，台账补登"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把台账数字改成和报表一致，先糊弄过这个月"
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
          "text": "把指标余量和两个口子的刚性需求列在同一张表上，按轻重缓急排方案报领导定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "列出余量和需求，按轻重缓急拟分配方案"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按上报先后各分一半，先保眼前"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁催得凶先给谁，剩下的下月再说"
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
          "text": "按经办记录逐笔补齐复印件并注明补档原因，写进归档说明"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "能补的补，补不到的列清单说明"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "卷宗里夹一张缺页说明，先过关"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "抽掉目录里对应条目，装作没有这三页"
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
          "text": "把政策依据和今年口径的变化写成两行纸，提出「个案从严、面上从紧」的意见报主要领导"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "签「按现行口径暂缓」，把理由说清退回"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "电话里先稳住，让{dept}补一份情况说明"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先批了，口径的事以后再说"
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
          "text": "把越线那一条改成合规口径，附政策依据退回修改，其余部分先过"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求删改越线条款后再上会"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "照报，把风险写进请示里"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "签了，出了事再说"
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
          "text": "按现场实况写核查记录，要求限期整改并列入下月回头看"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "现场指出问题，限期整改"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "记录在案，让{dept}出书面进度承诺"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把「已完成」改成「基本完成」，大家都好看"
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
          "text": "拟「保重点+保基本」两档方案，把取舍标准写清，提请班子会定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按「保重点」拟方案，附基本盘说明"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按老办法切，谁有意见会上说"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先按关系远近私下沟通好了再上会"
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
          "text": "把短板拆到具体事项和数，措施写成能考核的动作，报领导审定"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把短板原因和改进措施写实"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按「客观因素+下步举措」两段写"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把排名口径再核一遍，换个算法规避"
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
          "text": "和上级联系调整视频会时间；调不动就提出「领导出席视频会、专题会委托主持」的方案"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把专题会改到下午，通知相关人员"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "两个会都按原时间开，领导自己取舍"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "让两个会都改期，谁催改谁的"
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
          "text": "你先接住，按轻重分给两人搭手，完成后在周例会上把分工说清"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "指定一人主办、一人配合，限期完成"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "自己先干着，下不为例"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁也不派，压到自己手上慢慢拖"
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
          "text": "把已用和待支逐笔列出，该停的停、该调的调科目，说明提前写好报财务"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先压后半年非急支出，向财务报调剂申请"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按进度花钱，超支说明年底一起写"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把今年剩的活记到明年头上，今年先平账"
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
          "text": "按原始分工写实，主责配合都列上，总结里把协作机制写一句"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按分工写，主责在前、配合在后"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "写成「相关科室共同完成」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "谁先报的按谁的写"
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
          "text": "材料先发各位委员提前看，议题上会但把表决挪到下次，先把话说透"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "同意加议题，要求材料连夜补齐发出"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "本次只听取不决策，下次再议"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "照加，会上现看现定"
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
          "text": "先补上会程序再签，让办公室把议题列入下次班子会"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "签批，但要求把会议补充说明附在凭证后"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "先签，口头跟班子成员通个气"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "直接签了，程序的事没人追究"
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
          "text": "按现状迎检，把整改中的事项和时限做成展板讲清楚"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把能快速整改的三件事先落掉，其余如实说明"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "让{dept}按常规准备，不特意布置"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "连夜粉墙遮丑，台账按完成填"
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
          "text": "把两人的实绩和反映逐条核实，按程序先议干部再定，争议点摆到桌面"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按程序上会表决，会前逐一听取班子成员意见"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "先明确一位主持工作，观察半年"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "看谁活动得勤就定谁"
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
          "text": "按新精神逐条对表，该调的调，调整理由和影响写清，会上统一后再发文"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先把明显冲突的两条停了，其余照旧"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "发个通知要求对表，具体由分管去办"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "先按原安排干，等上级催了再说"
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
          "text": "让汇报跳过成绩直接讲问题和整改，当场点名两件拖而未决的事定责任"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "要求补充问题部分，限期整改"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "听完，批一句「抓好落实」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "早点散会，大家都体面"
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
          "text": "按「名单合并、重点优先」合成一份，权限内当场定，越权事项一律砍掉"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按重点清单合成方案，两家签字确认"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "各查各的，行动后互通结果"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按对方给的名单走，出事再说"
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
          "text": "把四家单位的检查依据和频次核一遍，推行「综合查一次」，结果互认"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "约四家单位协调，同类事项合并检查"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "给企业回个电话，说明各部门职权"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "回一句「都有手续」，让企业配合"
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
          "text": "把联席机制运行情况列入常委会议题，定召集频次和追责口径，纪要任务逐项销号"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "批转牵头单位限期整改，季度报运行情况"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "会上提一句要求，不作决定"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "机制的事就这样，别把关系搞僵"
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
          "text": "按职责把三项理一遍：该接的接，不该接的书面说明依据，别闷头全吞"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "接两项，推一项，向分管领导报告"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "全接了，加班干"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "应付着填表，反正台账能对上"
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
          "text": "按「名单合并、重点优先」合成一份，权限内当场定，越权事项一律砍掉"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "按重点清单合成方案，两家签字确认"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "各查各的，行动后互通结果"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按对方给的名单走，出事再说"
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
          "text": "把四家单位的检查依据和频次核一遍，推行「综合查一次」，结果互认"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "约四家单位协调，同类事项合并检查"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "给企业回个电话，说明各部门职权"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "回一句「都有手续」，让企业配合"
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
          "text": "把联席机制运行情况列入常委会议题，定召集频次和追责口径，纪要任务逐项销号"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "批转牵头单位限期整改，季度报运行情况"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "会上提一句要求，不作决定"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "机制的事就这样，别把关系搞僵"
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
          "text": "按职责把三项理一遍：该接的接，不该接的书面说明依据，别闷头全吞"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "接两项，推一项，向分管领导报告"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "全接了，加班干"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "应付着填表，反正台账能对上"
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
          "text": "直接电话联系{person}，把政策边界和能办的事说透，办不了的也给书面依据"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "约{person}面谈一次，一次性答复到位"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "平台回复办理进度，附时限承诺"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按模板再回一条「已收悉」，编号往后排"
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
          "text": "定专人专班核查，事实、责任、整改分开写，办结情况向批示领导书面报告"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "批转核查，明确时限和责任人"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按信访程序转办，跟踪结果"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "回一份「情况基本属实、正在整改」了事"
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
          "text": "直接电话联系{person}，把政策边界和能办的事说透，办不了的也给书面依据"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "约{person}面谈一次，一次性答复到位"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "平台回复办理进度，附时限承诺"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按模板再回一条「已收悉」，编号往后排"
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
          "text": "定专人专班核查，事实、责任、整改分开写，办结情况向批示领导书面报告"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "批转核查，明确时限和责任人"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按信访程序转办，跟踪结果"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "回一份「情况基本属实、正在整改」了事"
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
          "text": "直接电话联系{person}，把政策边界和能办的事说透，办不了的也给书面依据"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "约{person}面谈一次，一次性答复到位"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "平台回复办理进度，附时限承诺"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按模板再回一条「已收悉」，编号往后排"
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
          "text": "直接电话联系{person}，把政策边界和能办的事说透，办不了的也给书面依据"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "约{person}面谈一次，一次性答复到位"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "平台回复办理进度，附时限承诺"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "按模板再回一条「已收悉」，编号往后排"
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
          "text": "定专人专班核查，事实、责任、整改分开写，办结情况向批示领导书面报告"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "批转核查，明确时限和责任人"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按信访程序转办，跟踪结果"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "回一份「情况基本属实、正在整改」了事"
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
          "text": "定专人专班核查，事实、责任、整改分开写，办结情况向批示领导书面报告"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "批转核查，明确时限和责任人"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按信访程序转办，跟踪结果"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "回一份「情况基本属实、正在整改」了事"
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
    }
  ], 'dept');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
