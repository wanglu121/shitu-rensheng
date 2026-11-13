/* ============================================================================
 * L5-content/lines/gen-superv.js —— 4:1:1:2 配平生成模板（7 张）
 * 由 _dev/gen-batch.js 生成：框架 × 线内簇词组合，确定性输出，逐张过 T.check。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.addTemplates([
    {
      "id": "superv.C1.f",
      "line": "superv",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "justice",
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
      "id": "superv.C4.f",
      "line": "superv",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "justice",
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
      "id": "superv.C1.g",
      "line": "superv",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "justice",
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
      "id": "superv.D2.b",
      "line": "superv",
      "affair": "executive",
      "phase": 2,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "justice",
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
      "id": "superv.M3.c",
      "line": "superv",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "justice",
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
      "id": "superv.D5.c",
      "line": "superv",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "justice",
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
      "id": "superv.C4.g",
      "line": "superv",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "justice",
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
  ], 'superv');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
