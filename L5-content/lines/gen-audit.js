/* ============================================================================
 * L5-content/lines/gen-audit.js —— 4:1:1:2 配平生成模板（23 张）
 * 由 _dev/gen-batch.js 生成：框架 × 线内簇词组合，确定性输出，逐张过 T.check。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.addTemplates([
    {
      "id": "audit.C1.c",
      "line": "audit",
      "affair": "executive",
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
      "id": "audit.C4.d",
      "line": "audit",
      "affair": "executive",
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
      "id": "audit.C5.b",
      "line": "audit",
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
      "id": "audit.C7.b",
      "line": "audit",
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
      "id": "audit.D1.a",
      "line": "audit",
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
      "id": "audit.D2.d",
      "line": "audit",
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
      "id": "audit.D4.a",
      "line": "audit",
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
      "id": "audit.D5.b",
      "line": "audit",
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
      "id": "audit.D6.d",
      "line": "audit",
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
      "id": "audit.E2.a",
      "line": "audit",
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
      "id": "audit.C1.d",
      "line": "audit",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "statistics",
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
          "text": "把两个口径的差异列出来，分别按各自口径出数，附说明留痕"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先按业务口口径报，综合口的去电说明"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按去年的报法报，口径不变"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "哪个催得急按哪个报，另一边装没看见"
        }
      ]
    },
    {
      "id": "audit.D2.e",
      "line": "audit",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "statistics",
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
          "text": "按流程逐环节还原责任，整改措施对应到环节，实事求是上报"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "把审批环节的问题补进说明，整改写实"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按初稿报，加一句「举一反三」"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "把责任都推给已调走的经办人"
        }
      ]
    },
    {
      "id": "audit.E2.c",
      "line": "audit",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "E"
      ],
      "size": 1,
      "cluster": "statistics",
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
      "title": "上级要来查{subject}，台账先自查一遍",
      "body": "上级要来查{subject}，办公室组织先自查。翻台账发现：两年前的记录缺了半年，签字栏有三处代签。距检查还有{days}。",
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
          "text": "缺的半年按原始凭证补台账并注明补录，代签的找本人补认，形成自查报告"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "能补的补，补不了的写情况说明"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "把台账「理顺」再说，字迹统一些"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "连夜补签，日期都写当年的"
        }
      ]
    },
    {
      "id": "audit.C1.f",
      "line": "audit",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "office_affairs",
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
          "text": "把两个口径的差异列出来，分别按各自口径出数，附说明留痕"
        },
        {
          "tier": "good",
          "mods": {},
          "text": "先按业务口口径报，综合口的去电说明"
        },
        {
          "tier": "pass",
          "mods": {},
          "text": "按去年的报法报，口径不变"
        },
        {
          "tier": "poor",
          "mods": {},
          "text": "哪个催得急按哪个报，另一边装没看见"
        }
      ]
    },
    {
      "id": "audit.D6.e",
      "line": "audit",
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
      "id": "audit.P6.a",
      "line": "audit",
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
      "id": "audit.D6.f",
      "line": "audit",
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
      "id": "audit.C4.e",
      "line": "audit",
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
      "id": "audit.E5.b",
      "line": "audit",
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
      "id": "audit.D6.g",
      "line": "audit",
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
      "id": "audit.M5.b",
      "line": "audit",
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
      "id": "audit.P6.b",
      "line": "audit",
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
      "id": "audit.C4.g",
      "line": "audit",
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
    }
  ], 'audit');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
