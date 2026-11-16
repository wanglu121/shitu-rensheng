/* ============================================================================
 * L5-content/lines/gen-prop.js —— 4:1:1:2 配平生成模板（9 张）
 * 由 _dev/gen-batch.js 生成：框架 × 线内簇词组合，确定性输出，逐张过 T.check。
 * ========================================================================== */
(function (ST) {
  'use strict';
  ST.content.addTemplates([
    {
      "id": "prop.C1.f",
      "line": "prop",
      "affair": "executive",
      "phase": 1,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "culture",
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
      "id": "prop.C4.g",
      "line": "prop",
      "affair": "executive",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "culture",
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
      "id": "prop.C5.c",
      "line": "prop",
      "affair": "clerical",
      "phase": 5,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "culture",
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
      "id": "prop.M3.b",
      "line": "prop",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "M"
      ],
      "size": 1.5,
      "cluster": "culture",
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
      "id": "prop.D5.b",
      "line": "prop",
      "affair": "executive",
      "phase": 5,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "culture",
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
      "id": "prop.P3.a",
      "line": "prop",
      "affair": "deliberative",
      "phase": 3,
      "roles": [
        "P"
      ],
      "size": 1.5,
      "cluster": "culture",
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
      "id": "prop.C4.h",
      "line": "prop",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "culture",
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
      "id": "prop.D6.a",
      "line": "prop",
      "affair": "service",
      "phase": 6,
      "roles": [
        "D"
      ],
      "size": 1,
      "cluster": "culture",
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
      "id": "prop.C4.i",
      "line": "prop",
      "affair": "service",
      "phase": 4,
      "roles": [
        "C"
      ],
      "size": 0.5,
      "cluster": "culture",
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
  ], 'prop');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
