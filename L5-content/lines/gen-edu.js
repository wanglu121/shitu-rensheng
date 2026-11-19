/* ============================================================================
 * L5-content/lines/gen-edu.js —— 4:1:1:2 配平生成模板（13 张）
 * 由 _dev/gen-batch.js 生成：框架 × 线内簇词组合，确定性输出，逐张过 T.check。
 * 2026-11-20 经 _dev/fix-line-words.js 注入教育线专属 subject 词表。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.addTemplates([
    {
      "id": "edu.C1.c",
      "line": "edu",
      "affair": "executive",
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
          "kind": "word",
          "words": [
            "义务教育经费保障",
            "校舍安全改造",
            "学生营养改善计划",
            "教师编制核定",
            "校外培训机构监管",
            "学生资助资金发放",
            "校园食品安全检查",
            "义务教育优质均衡",
            "学前教育普及普惠",
            "职业教育产教融合",
            "学校体育场馆开放",
            "中小学生研学实践",
            "控辍保学台账",
            "校园安全防线",
            "教育信息化装备",
            "民办学校规范管理",
            "教师减负清单",
            "学生心理健康教育",
            "乡村小规模学校",
            "招生计划编制"
          ]
        },
        "dept": {
          "kind": "dept",
          "words": [
            "城关镇中心学校",
            "各乡镇学区",
            "县直各学校",
            "局属各股室",
            "教师发展中心",
            "青少年校外活动中心",
            "各初级中学",
            "各乡镇中心小学"
          ]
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
      "id": "edu.C4.d",
      "line": "edu",
      "affair": "executive",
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
          "kind": "word",
          "words": [
            "义务教育经费保障",
            "校舍安全改造",
            "学生营养改善计划",
            "教师编制核定",
            "校外培训机构监管",
            "学生资助资金发放",
            "校园食品安全检查",
            "义务教育优质均衡",
            "学前教育普及普惠",
            "职业教育产教融合",
            "学校体育场馆开放",
            "中小学生研学实践",
            "控辍保学台账",
            "校园安全防线",
            "教育信息化装备",
            "民办学校规范管理",
            "教师减负清单",
            "学生心理健康教育",
            "乡村小规模学校",
            "招生计划编制"
          ]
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
      "id": "edu.C5.b",
      "line": "edu",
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
      "id": "edu.C7.b",
      "line": "edu",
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
          "kind": "word",
          "words": [
            "义务教育经费保障",
            "校舍安全改造",
            "学生营养改善计划",
            "教师编制核定",
            "校外培训机构监管",
            "学生资助资金发放",
            "校园食品安全检查",
            "义务教育优质均衡",
            "学前教育普及普惠",
            "职业教育产教融合",
            "学校体育场馆开放",
            "中小学生研学实践",
            "控辍保学台账",
            "校园安全防线",
            "教育信息化装备",
            "民办学校规范管理",
            "教师减负清单",
            "学生心理健康教育",
            "乡村小规模学校",
            "招生计划编制"
          ]
        },
        "dept": {
          "kind": "dept",
          "words": [
            "城关镇中心学校",
            "各乡镇学区",
            "县直各学校",
            "局属各股室",
            "教师发展中心",
            "青少年校外活动中心",
            "各初级中学",
            "各乡镇中心小学"
          ]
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
      "id": "edu.D1.b",
      "line": "edu",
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
          "kind": "word",
          "words": [
            "义务教育经费保障",
            "校舍安全改造",
            "学生营养改善计划",
            "教师编制核定",
            "校外培训机构监管",
            "学生资助资金发放",
            "校园食品安全检查",
            "义务教育优质均衡",
            "学前教育普及普惠",
            "职业教育产教融合",
            "学校体育场馆开放",
            "中小学生研学实践",
            "控辍保学台账",
            "校园安全防线",
            "教育信息化装备",
            "民办学校规范管理",
            "教师减负清单",
            "学生心理健康教育",
            "乡村小规模学校",
            "招生计划编制"
          ]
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
      "id": "edu.D2.c",
      "line": "edu",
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
          "kind": "word",
          "words": [
            "义务教育经费保障",
            "校舍安全改造",
            "学生营养改善计划",
            "教师编制核定",
            "校外培训机构监管",
            "学生资助资金发放",
            "校园食品安全检查",
            "义务教育优质均衡",
            "学前教育普及普惠",
            "职业教育产教融合",
            "学校体育场馆开放",
            "中小学生研学实践",
            "控辍保学台账",
            "校园安全防线",
            "教育信息化装备",
            "民办学校规范管理",
            "教师减负清单",
            "学生心理健康教育",
            "乡村小规模学校",
            "招生计划编制"
          ]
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
      "id": "edu.D4.c",
      "line": "edu",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "D"
      ],
      "size": 0.5,
      "cluster": "livelihood",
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
          "kind": "word",
          "words": [
            "义务教育经费保障",
            "校舍安全改造",
            "学生营养改善计划",
            "教师编制核定",
            "校外培训机构监管",
            "学生资助资金发放",
            "校园食品安全检查",
            "义务教育优质均衡",
            "学前教育普及普惠",
            "职业教育产教融合",
            "学校体育场馆开放",
            "中小学生研学实践",
            "控辍保学台账",
            "校园安全防线",
            "教育信息化装备",
            "民办学校规范管理",
            "教师减负清单",
            "学生心理健康教育",
            "乡村小规模学校",
            "招生计划编制"
          ]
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
      "id": "edu.D5.d",
      "line": "edu",
      "affair": "executive",
      "phase": 5,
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
      "title": "{amount}的资金，三个单位都伸了手",
      "body": "{subject}的{amount}资金盘子就这么多，三个单位报的需求加起来超了一倍。都说是刚需，都有文件依据。",
      "slots": {
        "subject": {
          "kind": "word",
          "words": [
            "义务教育经费保障",
            "校舍安全改造",
            "学生营养改善计划",
            "教师编制核定",
            "校外培训机构监管",
            "学生资助资金发放",
            "校园食品安全检查",
            "义务教育优质均衡",
            "学前教育普及普惠",
            "职业教育产教融合",
            "学校体育场馆开放",
            "中小学生研学实践",
            "控辍保学台账",
            "校园安全防线",
            "教育信息化装备",
            "民办学校规范管理",
            "教师减负清单",
            "学生心理健康教育",
            "乡村小规模学校",
            "招生计划编制"
          ]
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
      "id": "edu.D6.c",
      "line": "edu",
      "affair": "supervisory",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "livelihood",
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
          "kind": "word",
          "words": [
            "义务教育经费保障",
            "校舍安全改造",
            "学生营养改善计划",
            "教师编制核定",
            "校外培训机构监管",
            "学生资助资金发放",
            "校园食品安全检查",
            "义务教育优质均衡",
            "学前教育普及普惠",
            "职业教育产教融合",
            "学校体育场馆开放",
            "中小学生研学实践",
            "控辍保学台账",
            "校园安全防线",
            "教育信息化装备",
            "民办学校规范管理",
            "教师减负清单",
            "学生心理健康教育",
            "乡村小规模学校",
            "招生计划编制"
          ]
        },
        "days": {
          "kind": "days"
        },
        "dept": {
          "kind": "dept",
          "words": [
            "城关镇中心学校",
            "各乡镇学区",
            "县直各学校",
            "局属各股室",
            "教师发展中心",
            "青少年校外活动中心",
            "各初级中学",
            "各乡镇中心小学"
          ]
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
      "id": "edu.E2.c",
      "line": "edu",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "E"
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
      "title": "上会材料会前一天还没齐",
      "body": "明天上会研究{subject}，材料还缺{dept}的那部分。对方说经办出差了，材料「周五前给」。会期改不得，主要领导等着要结论。",
      "slots": {
        "subject": {
          "kind": "word",
          "words": [
            "义务教育经费保障",
            "校舍安全改造",
            "学生营养改善计划",
            "教师编制核定",
            "校外培训机构监管",
            "学生资助资金发放",
            "校园食品安全检查",
            "义务教育优质均衡",
            "学前教育普及普惠",
            "职业教育产教融合",
            "学校体育场馆开放",
            "中小学生研学实践",
            "控辍保学台账",
            "校园安全防线",
            "教育信息化装备",
            "民办学校规范管理",
            "教师减负清单",
            "学生心理健康教育",
            "乡村小规模学校",
            "招生计划编制"
          ]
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
      "id": "edu.C1.d",
      "line": "edu",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "livelihood",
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
          "kind": "word",
          "words": [
            "义务教育经费保障",
            "校舍安全改造",
            "学生营养改善计划",
            "教师编制核定",
            "校外培训机构监管",
            "学生资助资金发放",
            "校园食品安全检查",
            "义务教育优质均衡",
            "学前教育普及普惠",
            "职业教育产教融合",
            "学校体育场馆开放",
            "中小学生研学实践",
            "控辍保学台账",
            "校园安全防线",
            "教育信息化装备",
            "民办学校规范管理",
            "教师减负清单",
            "学生心理健康教育",
            "乡村小规模学校",
            "招生计划编制"
          ]
        },
        "dept": {
          "kind": "dept",
          "words": [
            "城关镇中心学校",
            "各乡镇学区",
            "县直各学校",
            "局属各股室",
            "教师发展中心",
            "青少年校外活动中心",
            "各初级中学",
            "各乡镇中心小学"
          ]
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
      "id": "edu.M3.c",
      "line": "edu",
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
          "kind": "word",
          "words": [
            "义务教育经费保障",
            "校舍安全改造",
            "学生营养改善计划",
            "教师编制核定",
            "校外培训机构监管",
            "学生资助资金发放",
            "校园食品安全检查",
            "义务教育优质均衡",
            "学前教育普及普惠",
            "职业教育产教融合",
            "学校体育场馆开放",
            "中小学生研学实践",
            "控辍保学台账",
            "校园安全防线",
            "教育信息化装备",
            "民办学校规范管理",
            "教师减负清单",
            "学生心理健康教育",
            "乡村小规模学校",
            "招生计划编制"
          ]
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
      "id": "edu.C4.e",
      "line": "edu",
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
          "kind": "word",
          "words": [
            "义务教育经费保障",
            "校舍安全改造",
            "学生营养改善计划",
            "教师编制核定",
            "校外培训机构监管",
            "学生资助资金发放",
            "校园食品安全检查",
            "义务教育优质均衡",
            "学前教育普及普惠",
            "职业教育产教融合",
            "学校体育场馆开放",
            "中小学生研学实践",
            "控辍保学台账",
            "校园安全防线",
            "教育信息化装备",
            "民办学校规范管理",
            "教师减负清单",
            "学生心理健康教育",
            "乡村小规模学校",
            "招生计划编制"
          ]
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
  ], 'edu');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
