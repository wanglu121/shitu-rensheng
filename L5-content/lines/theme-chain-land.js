/* ============================================================================
 * L5-content/lines/theme-chain-land.js —— 主题族示范 ①「一宗地的出让」
 * ----------------------------------------------------------------------------
 * 用户 2026-11-10「纵横交叉」：
 *   「同一件事卖地，委员会主官、政府主官、常务副、分管副、部门主官、下属成员
 *     角色不一样，做的内容和角色应该也是不一样的。」
 *   「内部事务、上级下发、民生诉求、跨部门等不同职位在这个链条上也不是完全一样。」
 *
 * 所以这里**不是 11 张卡**，而是**一条主题 + 11 个格位变体**（variants）：
 *   键 = 等级[@系统口[.座位]]，如 'M@gov.head'（政府主官）/ 'M@gov.dept'（部门主官）
 *   / 'P@party'（委员会主管）/ 'D@npc'（民大常委会专职副主任）。
 * 同一宗地从摸底数 → 审配套 → 调指标 → 出方案 → 上会拍板 → 前置把关 → 监督回写，
 * 每个人只做自己那一段；source 逐变体覆盖，呈现「同一链条的不同环节」。
 *
 * 挂 xsys 线：跨系统协作白名单对所有条线玩家开放，一宗地本来就牵动
 * 自然资源、财政、住建、法检监、民大与委员会，不算「穿错制服」。
 * 命名基线：完全架空，只用职能通名；民大／委员会口径；不写现实专名。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

  {
    id: 'xsys.L3.a', affair: 'executive', line: 'xsys', phase: 3, size: 1.5,
    cluster: 'urban', source: 'own', urgency: 1, priority: 1, decay: 1,
    scope: 'external', flags: {},
    crossAll: true,   /* variants 按四方系统口各出视角，天然通用（用户 2026-11-25 裁定） */
    /* 主题元数据：一条故事线，供文档与探针按主题检索 */
    theme: { key: 'land', name: '一宗地的出让', stages: ['摸底数', '审配套', '调指标', '出方案', '上会拍板', '前置把关', '监督回写'] },

    variants: {

      /* ---- ① 经办层：摸底数、核权属、算补偿，不动方向 ---- */
      'C': { affair: 'clerical',
        phase: 1, size: 0.5, scope: 'internal', source: 'own',
        urgency: 0, priority: 0, decay: 1,
        title: '城东那宗地要摸底，{amount}的补偿清单对不上',
        body: '{dept}让先把{place}那宗地的底数摸清，好赶下月的方案会。地籍册上是闲置工业用地，实地却还有三户在住，附着物清单和补偿台账差了{amount}。科室里没人说得清该按哪本账报，单子{days}内要交。',
        slots: {
          dept: { kind: 'dept' }, place: { kind: 'place' },
          amount: { kind: 'money' }, days: { kind: 'days' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '两本账逐笔对，实地再走一遍：把三户居住事实、附着物明细和差额缘由列成附表一并报，注明「以核实后数据为准」' },
          { tier: 'good', mods: {}, text: '按地籍册报，另附一页说明实地差异，请上面定口径' },
          { tier: 'pass', mods: {}, text: '先报一版能交差的，差额等方案会前再补' },
          { tier: 'poor', mods: {}, text: '照台账抄一份，把三户的事抹平省得返工' }
        ]
      },

      /* ---- ② 部门分管副：本分管领域的准入与配套 ---- */
      'D@gov.dept': { affair: 'executive',
        phase: 4, size: 1.0, source: 'cross',
        urgency: 1, priority: 1, decay: 1,
        title: '用地预审的配套条件，{dept}报来的少了两条',
        body: '{place}那宗地的预审材料由你签。规划条件写全了，可周边配套道路与排水接驳没人认账，{dept}说「出让后再说」。按程序缺配套就是缺前置，签了将来改不动；退回又赶不上这轮方案会。',
        slots: { dept: { kind: 'dept' }, place: { kind: 'place' } },
        opts: [
          { tier: 'great', mods: {}, text: '附条件通过：明确道路与排水接驳的责任单位、资金渠道和完成时限，写进出让条件并在会签单上留痕，达不到不得挂牌' },
          { tier: 'good', mods: {}, text: '补一份配套承诺函再签，注明后续由谁跟' },
          { tier: 'pass', mods: {}, text: '先签，让{dept}会后补个说明' },
          { tier: 'poor', mods: {}, text: '配套是后面的事，先让这轮过会' }
        ]
      },

      /* ---- ③ 政府分管副：分管口子的口径与部门争执 ---- */
      'D@gov.head': { affair: 'deliberative',
        phase: 5, size: 1.5, source: 'bureau',
        urgency: 1, priority: 1, decay: 1,
        title: '两个部门为{place}那宗地的用途各执一词，要你定口径',
        body: '上级催报本轮用地计划，{place}那宗地卡在用途上：{dept}要按产业用地留着，另一头说该补公共配套。两边都拿出了依据，谁也不肯先改。方案上会前得有个统一口径，且不能越过委员会定的方向。',
        slots: { dept: { kind: 'dept' }, place: { kind: 'place' } },
        opts: [
          { tier: 'great', mods: {}, text: '把两案并列上会：各自列清依据、代价与不可逆之处，附分管口子的倾向性意见但标明「最终以集体决策为准」，不替会上拍板' },
          { tier: 'good', mods: {}, text: '先开一次协调会，把分歧压成两条可选口径再报' },
          { tier: 'pass', mods: {}, text: '按去年同类地块的做法定一个，报上去再说' },
          { tier: 'poor', mods: {}, text: '让报得响的那家先写方案，另一家会后再安抚' }
        ]
      },

      /* ---- ④ 政府常务副：调度、要素与资金兜底 ---- */
      'E@gov.head': { affair: 'executive',
        phase: 5, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1,
        title: '{place}地块的指标和{amount}配套钱，两头都要你调',
        body: '本轮用地计划下来了，{place}地块占的指标要从别处腾，配套资金{amount}还没落实。财政说先看收入预期，自然资源说指标一动全年盘子都要重排。这事牵三个口子，主官让你先把账和进度拢齐，别让各部门各报各的。',
        slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
        opts: [
          { tier: 'great', mods: {}, text: '拉一张跨口子的要素台账：指标来源、资金渠道、时序节点、责任单位一次列清，先保不可逆的节点，缺口如实摆到会上，不私下许诺' },
          { tier: 'good', mods: {}, text: '分别找财政和自然资源对一次账，凑出一版能过会的调度意见' },
          { tier: 'pass', mods: {}, text: '按各部门自报的数汇总，先报上去，缺口以后再说' },
          { tier: 'poor', mods: {}, text: '先答应把钱和指标都给足，年底再算' }
        ]
      },

      /* ---- ⑤ 部门主官：出方案、担专业口径（不是拍板） ---- */
      'M@gov.dept': { affair: 'executive',
        phase: 3, size: 1.5, source: 'own',
        urgency: 1, priority: 2, decay: 1,
        title: '{place}地块的出让方案要出，本机关先得把话说圆',
        body: '方案由本机关出，{days}内要送上会。底价测算有两套口径，价高那套好看但按现在的市场未必成交；另有几户的安置还没谈妥。机关内部倾向报好看的那套，可一旦流拍或安置出岔子，责任会回到出方案的人身上。',
        slots: { place: { kind: 'place' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, text: '两套测算并列报，附市场承接力判断与安置前置条件，明确「建议方案 + 风险清单 + 触发调整的情形」，让会上选而不是替会上选' },
          { tier: 'good', mods: {}, text: '报稳妥那套，另附一页说明高价口径的取舍' },
          { tier: 'pass', mods: {}, text: '按机关倾向报一套，别的等会上问到再说' },
          { tier: 'poor', mods: {}, text: '只报好看的，安置的事留到成交后再补' }
        ]
      },

      /* ---- ⑥ 政府主官：上会拍板、签批纪要、负总责 ---- */
      'M@gov.head': { affair: 'deliberative',
        phase: 3, size: 2.0, source: 'bureau',
        urgency: 1, priority: 2, decay: 2,
        title: '{place}地块出让上会，纪要今天要签',
        body: '常务会讨论{place}地块出让：用途、底价、安置与配套都摆上了桌，分歧集中在要不要为成交把条件放宽一点。有人提醒安置那几户还没签字。会议纪要是你签，签下去这一轮就定死了，后面出问题也先问到本级政府。',
        slots: { place: { kind: 'place' } },
        opts: [
          { tier: 'great', mods: {}, text: '按程序拍板：条件不放宽、安置未签不得挂牌写进纪要，分歧与少数意见如实记录，定责到单位并留后续复核节点，本级政府对执行负总责' },
          { tier: 'good', mods: {}, text: '原则通过，要求安置签妥、配套落实后再启动挂牌，纪要写明前置条件' },
          { tier: 'pass', mods: {}, text: '先定下来，安置和配套让下面边办边补' },
          { tier: 'poor', mods: {}, text: '为促成这轮成交把条件松一松，纪要上只写结论' }
        ]
      },

      /* ---- ⑦ 委员会主管：把方向、管大局、前置把关，不批钱批项 ---- */
      'P@party': { affair: 'deliberative',
        phase: 2, size: 2.0, source: 'cross',
        urgency: 0, priority: 2, decay: 1,
        title: '{place}地块这一轮，方向上要先议一议',
        body: '政府那边准备把{place}地块纳入本轮出让。委员会前置把关关注的是方向：这块地是留作产业还是补公共配套，与本级既定的空间安排是否一致，会不会又是「先卖地后补账」。你不直接批项目，也不替部门定底价，但方向不厘清，后面每一步都会跑偏。',
        slots: { place: { kind: 'place' } },
        opts: [
          { tier: 'great', mods: {}, text: '把方向议题提到会上：明确与既定规划的衔接、不得先卖后补的原则和需要政府论证清楚的两三个问题，形成方向性意见交政府依程序办理，不插手具体条件与个案' },
          { tier: 'good', mods: {}, text: '要求政府补充规划衔接说明，方向意见书面回复' },
          { tier: 'pass', mods: {}, text: '口头提一句「按规划办」，具体让政府自己把握' },
          { tier: 'poor', mods: {}, text: '觉得哪家企业合适就顺口点个名，让下面去办' }
        ]
      },

      /* ---- ⑧ 委员会专职副：协调各方、督办落实，不代替行政 ---- */
      'D@party': { affair: 'clerical',
        phase: 2, size: 1.5, source: 'cross',
        urgency: 0, priority: 1, decay: 1,
        title: '地块的事两边口径没对齐，要你去把话拢到一处',
        body: '为{place}地块，委员会关注方向与政府排进度各有各的节奏，{dept}夹在中间来回改材料。你负责协调，不是替谁拍板：把两边真正在意的问题摆清、把材料口径统一、把督办节点定下来，别让部门在两套要求之间空转。',
        slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, text: '开一次对口协调：列清「方向性要求 / 行政办理事项」两张单子，明确各自出口与时间表，材料一次收齐，分歧原样上报不代为裁决' },
          { tier: 'good', mods: {}, text: '让{dept}按政府口径报，方向意见单独附页' },
          { tier: 'pass', mods: {}, text: '先催一催进度，口径等两边自己谈拢' },
          { tier: 'poor', mods: {}, text: '直接定一个口径让部门照办，省得来回' }
        ]
      },

      /* ---- ⑨ 法检监主官：合法性监督，不介入个案、不代替行政判断 ---- */
      'M@legal': { affair: 'service',
        phase: 6, size: 1.5, source: 'people',
        urgency: 1, priority: 2, decay: 1,
        title: '{place}地块的安置争议进了渠道，要划清监督的边界',
        body: '有群众就{place}地块的安置补偿反映问题，材料转到了本机关。同类争议一旦成批出现，往往出在程序而非数额。你这边能做的是看程序有没有走全、职责有没有缺位，不能替政府改条件，也不能对具体个案下结论。',
        slots: { place: { kind: 'place' } },
        opts: [
          { tier: 'great', mods: {}, text: '按职责转有权机关办理并就程序性共性问题提出建议：公开环节、告知与救济途径是否到位，个案不表态、不调处，全程留痕' },
          { tier: 'good', mods: {}, text: '登记后转办，附一句「请注意程序完备」' },
          { tier: 'pass', mods: {}, text: '先压一压，等政府那边自己处理完再说' },
          { tier: 'poor', mods: {}, text: '直接向承办单位打招呼，让个案按反映人的意思办' }
        ]
      },

      /* ---- ⑩ 民大主官：监督与询问，盯的是程序与结果 ---- */
      'M@npc': { affair: 'deliberative',
        phase: 6, size: 1.5, source: 'people',
        urgency: 0, priority: 2, decay: 1,
        title: '{place}地块列为监督议题，问什么要拿准',
        body: '本级民大把{place}地块列入本轮监督议题。代表们关心的是安置有没有到位、出让收入怎么用、程序是否公开。监督不是替政府做决定：问题要问到程序和结果上，答复要能追，不能变成对具体项目的表态。',
        slots: { place: { kind: 'place' } },
        opts: [
          { tier: 'great', mods: {}, text: '围绕程序公开、安置落实与资金去向设置问题清单，要求书面答复并跟踪整改，不评价具体交易、不替部门定口径' },
          { tier: 'good', mods: {}, text: '按代表反映集中的两三个问题组织询问，答复存档' },
          { tier: 'pass', mods: {}, text: '让政府作个综合汇报，问不问看现场' },
          { tier: 'poor', mods: {}, text: '借机对地块该不该出让定个调' }
        ]
      },

      /* ---- ⑪ 民大常委会专职副：执法检查与跟踪，不干预办理 ---- */
      'D@npc': { affair: 'service',
        phase: 6, size: 1.0, source: 'people',
        urgency: 0, priority: 1, decay: 1,
        title: '检查{place}地块的安置落实情况，材料要怎么核',
        body: '常委会安排你牵头一次跟踪检查，看{place}地块安置承诺兑现没有。{dept}报来的材料写得很完整，可几户的签收与过渡安置只有汇总数。检查的分寸在于：核的是承诺有没有落地，不是替承办单位重做一遍业务。',
        slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, text: '按承诺清单逐项对照，抽核签收与过渡安置原始记录，缺项列成问题清单要求限期书面说明，不代替{dept}处置个案' },
          { tier: 'good', mods: {}, text: '要求{dept}补报分户明细，核对汇总数' },
          { tier: 'pass', mods: {}, text: '看报送材料完整就先过，有反映再查' },
          { tier: 'poor', mods: {}, text: '替{dept}把没签的几户直接定了口径' }
        ]
      },

      /* ---- 通用兜底：没有专属键的格位（如 E@legal / D@legal）也能看到这件事 ---- */
      'D': { affair: 'clerical',
        phase: 4, size: 1.0, source: 'cross',
        urgency: 1, priority: 1, decay: 1,
        title: '{place}地块会签轮到你，材料还差一块',
        body: '{place}地块的会签单转到本岗，缺的是分管范围内的一块前置意见，{dept}催得急。签与不签都在自己职责里，但越过范围替别的口子表态，将来就说不清了。',
        slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, text: '只就本分管范围出具意见，缺项如实列明并退回补齐，不替别的口子表态' },
          { tier: 'good', mods: {}, text: '附条件签，注明待补事项与责任单位' },
          { tier: 'pass', mods: {}, text: '先签，让{dept}后面补' },
          { tier: 'poor', mods: {}, text: '把别家该写的也一并代签，免得来回' }
        ]
      },
      'E': { affair: 'executive',
        phase: 5, size: 1.5, source: 'bureau',
        urgency: 1, priority: 1, decay: 1,
        title: '{place}地块的进度卡在两个口子中间',
        body: '{place}地块推进到一半，两个口子的时序对不上，谁先谁后没人拍。你负责日常调度：把节点、责任与缺口拢成一张表，能协调的当场协调，超出权限的如实报上去，不替主官定方向。',
        slots: { place: { kind: 'place' } },
        opts: [
          { tier: 'great', mods: {}, text: '列清节点与依赖关系，先解可逆的时序冲突，权限外的分歧原样上报并附两个可选方案' },
          { tier: 'good', mods: {}, text: '召集两边对一次进度，定个先后顺序报主官' },
          { tier: 'pass', mods: {}, text: '按各部门自报的时间汇总上报' },
          { tier: 'poor', mods: {}, text: '替主官把先后定了，先推起来再说' }
        ]
      },
      'M': { affair: 'executive',
        phase: 3, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1,
        title: '{place}地块的方案摆到本机关桌上',
        body: '{place}地块的方案报到本机关，要在本级职责内定下来。材料齐了，但处置条件与后续责任还有余地；签下去就是本机关的口径，不能把没谈妥的事留给下面。',
        slots: { place: { kind: 'place' } },
        opts: [
          { tier: 'great', mods: {}, text: '在本级权限内决定，把前置条件、责任单位与复核节点写进纪要，越权事项按程序上报不代为决定' },
          { tier: 'good', mods: {}, text: '原则同意，要求前置条件落实后再启动' },
          { tier: 'pass', mods: {}, text: '先定下来，细节由承办科室把握' },
          { tier: 'poor', mods: {}, text: '把没谈妥的条件一并批了，赶进度要紧' }
        ]
      },
      'P': { affair: 'executive',
        phase: 2, size: 1.5, source: 'cross',
        urgency: 0, priority: 2, decay: 1,
        title: '{place}地块的事，方向性意见要出',
        body: '{place}地块牵动本级多个口子，方向上得先有个说法。本级管的是方向与大局，不直接批钱批项，也不干预具体个案；把该说清的原则和该问清的问题列出来即可。',
        slots: { place: { kind: 'place' } },
        opts: [
          { tier: 'great', mods: {}, text: '形成方向性意见并交有关方面依程序办理，明确不得越权插手具体项目与个案' },
          { tier: 'good', mods: {}, text: '要求补充论证材料后再出书面意见' },
          { tier: 'pass', mods: {}, text: '口头提个原则，具体由下面把握' },
          { tier: 'poor', mods: {}, text: '顺带把具体条件也定了' }
        ]
      }

    }
  }

  ], 'xsys');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
