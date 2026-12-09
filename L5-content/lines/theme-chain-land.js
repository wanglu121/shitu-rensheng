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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实居住事实和补偿差额：两本账逐笔对，实地再走一遍：把三户居住事实、附着物明细和差额缘由列成附表一并报，注明「以核实后数据为准」；将拟办意见报主管负责人审定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按地籍口径分项整理：居住及附着物差异另附页，保留原始记录；将拟办意见报主管负责人审定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确定补偿核实口径：提交两本账和争议，等待主管负责人审定；将拟办意见报主管负责人审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "抹去三户居住事实：只抄有利台账，掩盖实际安置问题" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "落实配套前置后会签：写清道路排水责任资金和时限，未达条件不挂牌" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拆分预审和配套落实：先核规划等齐备部分，缺配套部分补齐后签" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "退回缺项补充前置：书面列明道路和排水条件，等待合规材料" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "跳过配套前置放行：明知条件不齐仍让用地方案过会" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "提出有据用地比选意见：把两案并列上会：各自列清依据、代价与不可逆之处，附分管口子的倾向性意见但标明「最终以集体决策为准」，不替会上拍板" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "协调兼顾产业和公共配套：提出分区或分期建议，代价写清报集体审议" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两种用途请集体决定：完整列明依据，未审定不自行改用途" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "偏袒声量大部门：只让一方出方案，压下另一方合理依据" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "核清指标资金和责任时序：拉一张跨口子的要素台账：指标来源、资金渠道、时序节点、责任单位一次列清，先保不可逆的节点，缺口如实摆到会上，不私下许诺" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期安排要素需求：先协调合法准备事项，需新增指标和资金部分另报审" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请主官审定要素缺口：提交台账与可选路径，未获授权不承诺" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "虚诺足额指标和资金：明知无来源仍许诺给足，把风险留到年底" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "提出带安置前置的出让比选方案：两套测算并列报，附市场承接力判断与安置前置条件，明确「建议方案 + 风险清单 + 触发调整的情形」，让会上选而不是替会上选" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用稳妥测算建议：公开取舍及安置条件，保留高价口径作参考" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请有权会议审议两套测算：材料并列，不自行代会定底价" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒安置问题报高价方案：只挑好看数值，成交后再处理居民" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "完成安置配套后依法组织出让：集体议定合规条件，未落实不得挂牌，纪要记分歧与复核责任" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期安排挂牌：已满足安置和配套条件部分依法先办，其余暂缓" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请常务会审议前置争议：列明未签安置及配套问题，等待依法决定" },
          { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "放宽不合规条件抢成交：跳过安置和配套约束，纪要只留结论" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "提出用地规划衔接方向意见：把方向议题提到会上：明确与既定规划的衔接、不得先卖后补的原则和需要政府论证清楚的两三个问题，形成方向性意见交政府依程序办理，不插手具体条件与个案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "提出公共配套优先方向：要求政府先论证公共服务需求，产业安排分期研究，具体用途和底价由有权机关依法确定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请委员会审议方向：列原则与待论证问题，交政府依法办理" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "点名企业干预供地：借方向把关直接指定受益企业" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "协调方向和行政时序：开一次对口协调：列清「方向性要求 / 行政办理事项」两张单子，明确各自出口与时间表，材料一次收齐，分歧原样上报不代为裁决" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开报送行政方案与方向建议：让{dept}按政府口径报，方向意见单独附页" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请两方明确分歧处理：提交冲突清单，待有权机关协调" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权定用地口径：替政府和委员会裁决，直接命令部门照办" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "转办安置争议并提出程序建议：按职责转有权机关办理并就程序性共性问题提出建议：公开环节、告知与救济途径是否到位，个案不表态、不调处，全程留痕" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批核查共性程序：先转具体投诉，告知救济渠道，制度问题另作建议" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "登记后报请明确监督范围：保全反映材料，等待主管负责人意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "打招呼改变个案补偿：替承办机关按投诉人意愿决定结果" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "围绕安置资金和公开程序监督：围绕程序公开、安置落实与资金去向设置问题清单，要求书面答复并跟踪整改，不评价具体交易、不替部门定口径" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中询问安置兑现事项：只核承诺与结果，不评价交易本身" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请民大安排监督议程：收齐代表意见及政府材料，依法待审" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权替政府决定是否出让：把监督意见写成交易决定" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "抽核安置原始记录并督促说明：按承诺清单逐项对照，抽核签收与过渡安置原始记录，缺项列成问题清单要求限期书面说明，不代替{dept}处置个案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中核对过渡安置明细：先核最紧迫承诺，其他分户记录另期跟踪" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请常委会确定检查范围：登记缺项，待监督计划明确后核查" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "替部门定未签户补偿口径：介入个案业务，越过监督权限" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "补齐本分管前置再出意见：只就本分管范围出具意见，缺项如实列明并退回补齐，不替别的口子表态" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项会签齐备材料：争议前置另列，满足条件后才进入下一环节" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "退回缺失前置补正：列明本岗缺项，待补齐后再审" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "代签其他口子意见：越过职责替未审核部门表态" }
        ]
      },
      'E': { affair: 'executive',
        phase: 5, size: 1.5, source: 'bureau',
        urgency: 1, priority: 1, decay: 1,
        title: '{place}地块的进度卡在两个口子中间',
        body: '{place}地块推进到一半，两个口子的时序对不上，谁先谁后没人拍。你负责日常调度：把节点、责任与缺口拢成一张表，能协调的当场协调，超出权限的如实报上去，不替主官定方向。',
        slots: { place: { kind: 'place' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "协调地块依赖节点和责任：列清节点与依赖关系，先解可逆的时序冲突，权限外的分歧原样上报并附两个可选方案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分段推进合规准备：先解可逆的时序冲突，重大分歧另请主官决定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请主官裁定时序争议：列出两个可选路径和代价，待授权后实施" },
          { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "越权跳过依赖节点推进：替主官定先后，未满足条件就执行" }
        ]
      },
      'M': { affair: 'executive',
        phase: 3, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1,
        title: '{place}地块的方案摆到本机关桌上',
        body: '{place}地块的方案报到本机关，要在本级职责内定下来。材料齐了，但处置条件与后续责任还有余地；签下去就是本机关的口径，不能把没谈妥的事留给下面。',
        slots: { place: { kind: 'place' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "核清条件后在本级权限内决定：在本级权限内决定，把前置条件、责任单位与复核节点写进纪要，越权事项按程序上报不代为决定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小首期实施范围：条件齐备部分依法先办，其余补齐后再审" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请机关会议审议未定条件：列责任和复核节点，未审定暂缓启动" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "放行未谈妥处置条件：为赶进度一并批准，问题交下属再补" }
        ]
      },
      'P': { affair: 'executive',
        phase: 2, size: 1.5, source: 'cross',
        urgency: 0, priority: 2, decay: 1,
        title: '{place}地块的事，方向性意见要出',
        body: '{place}地块牵动本级多个口子，方向上得先有个说法。本级管的是方向与大局，不直接批钱批项，也不干预具体个案；把该说清的原则和该问清的问题列出来即可。',
        slots: { place: { kind: 'place' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "形成地块方向性意见：形成方向性意见并交有关方面依程序办理，明确不得越权插手具体项目与个案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "提出保留规划弹性方向：建议分期论证开发，先保公共服务空间，接受建设进度放缓，具体条件由有权机关依法确定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请本级会议研究方向：只列原则和问题，待集体意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权指定交易条件：借方向协调替部门决定具体地块业务" }
        ]
      }

    }
  }

  ], 'xsys');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
