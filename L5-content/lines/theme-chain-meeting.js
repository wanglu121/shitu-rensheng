/* ============================================================================
 * L5-content/lines/theme-chain-meeting.js —— 主题族示范 ③「一次专题议事」
 * ----------------------------------------------------------------------------
 * 用户 2026-11-11：「委员会系统领导，实施集中领导制。领导职务的事件就还会有
 *   参加部门组委会，常委还会参加常委会，议事决策。事务，会议，角色，地方穿插，
 *   组合出来的事件数量是无穷无尽的。」
 *
 * 这一条用**一条主题 + 15 个格位变体 + 会议槽位 + 地方风味**演示四维组合：
 *   · 会议 {meeting} 按「系统口 × 会议类型 × 本级辖区」自动填充
 *     （委员会口→县委常委会，政府口→县政府常务会议，不会越级）；
 *   · 事务 {subject} / {project} 按地方风味取词；
 *   · 格位变体决定每个人在会上做什么：一把手把方向、主官出方案、
 *     常务副调度、分管副报配套、部门主官汇报、科员备材料；
 *   · 地方 {place} 恒取本级辖区，不越级。
 *
 * 红线（L0-config/fitness.js 静态 + 运行时双闸）：
 *   · 委员会主管不批钱批项、不干预个案；
 *   · 科员只备材料／做记录，不拍板；
 *   · 上级语境只写「列席／汇报／报送」，不写「出席主持表决」；
 *   · P 格不出现报销单式的经办琐事。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

  {
    id: 'xsys.M3.a', line: 'xsys', phase: 3, size: 1.5,
    cluster: 'office_affairs', source: 'own', urgency: 1, priority: 2, decay: 1,
    scope: 'external', flags: {},
    crossAll: true,   /* variants 按四方系统口各出视角，天然通用（用户 2026-11-25 裁定） */
    affair: 'deliberative',
    theme: {
      key: 'meeting', name: '一次专题议事',
      axes: ['事务 {subject}/{project}', '会议 {meeting}', '格位 variants', '地方 {place}'],
      stages: ['拟议题', '报配套', '调资源', '出方案', '集体决策', '前置把关', '监督回写']
    },

    variants: {

      /* ---- 经办层：备材料、做记录、核数据，不进决策 ---- */
      'C@gov.staff': {
        phase: 1, size: 0.5, scope: 'internal', source: 'own',
        urgency: 0, priority: 0, decay: 1, affair: 'clerical',
        title: '{meeting}的材料袋还差一份{subject}附表',
        body: '{meeting}下周听{subject}的汇报，材料袋里少了一份{place}的分项附表。两边的数各有一套，科室里没人敢定以哪本账为准，稿子{days}内要送审。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'work' },
          subject: { kind: 'word', cluster: 'office_affairs' },
          place: { kind: 'place' }, days: { kind: 'days' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '两本账逐项对，分歧处注明统计口径与出处，附表并列报上请上面定，不自己挑一套' },
          { tier: 'good', mods: {}, text: '按主表口径补齐，差异单列一页附后' },
          { tier: 'pass', mods: {}, text: '先按去年格式凑齐送审，缺的会后补' },
          { tier: 'poor', mods: {}, text: '挑好看的那套数填进去，看不出来就行' }
        ]
      },
      'C@gov.inner': {
        phase: 5, size: 1.0, scope: 'internal', source: 'own',
        urgency: 1, priority: 1, decay: 1, affair: 'clerical',
        title: '{meeting}要的{subject}底表，三个科室口径不一',
        body: '科长让你把{meeting}汇报用的{subject}底表收齐。三个科室报上来的口径不一，有一家连{place}的数都还没回。周一上会前得归一版能摆到桌上的。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'work' },
          subject: { kind: 'word', cluster: 'office_affairs' },
          place: { kind: 'place' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '拉一张口径对照表，逐家注明取数范围与时间，缺报的催回并标「待核」，科长定稿前不替会上定' },
          { tier: 'good', mods: {}, text: '按多数科室的口径先归一版，差异附页报科长' },
          { tier: 'pass', mods: {}, text: '三家原表直接订一起送上去' },
          { tier: 'poor', mods: {}, text: '选一家看着齐整的，其余当没报' }
        ]
      },

      /* ---- 部门分管副：本口子配套、附条件或退回 ---- */
      'D@gov.dept': {
        phase: 4, size: 1.0, source: 'cross',
        urgency: 1, priority: 1, decay: 1, affair: 'executive',
        title: '{meeting}的{subject}议题，配套条件还缺一条',
        body: '{meeting}要议{subject}，方案正文写全了，可{place}的配套经费与责任单位没落实。按程序缺配套就是缺前置，签了将来推不动；退回又赶不上这轮议题。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'work' },
          subject: { kind: 'word', cluster: 'office_affairs' },
          place: { kind: 'place' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '附条件报会：明确责任单位、资金渠道与完成时限，写进议题材料并留痕，达不到不得进入下一环节' },
          { tier: 'good', mods: {}, text: '补一份配套承诺函再签，注明后续由谁跟' },
          { tier: 'pass', mods: {}, text: '先签，让承办科室会后补说明' },
          { tier: 'poor', mods: {}, text: '配套以后再说，先让这轮过会' }
        ]
      },
      'D@gov.head': {
        phase: 5, size: 1.5, source: 'cross',
        urgency: 1, priority: 1, decay: 1, affair: 'executive',
        title: '{meeting}前两家为{subject}各执一词，要你拢口径',
        body: '{meeting}排了{subject}的议题，两个口子各拿一套依据，谁也不肯先改。你分管这一摊，得在会前把分歧压成两条可选口径；最终怎么定是集体决策的事，不能替会上拍板。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'standing' },
          subject: { kind: 'word', cluster: 'office_affairs' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '把两案并列：各自列清依据、代价与不可逆之处，附分管口子倾向性意见并标明「以集体决策为准」，不替会上定' },
          { tier: 'good', mods: {}, text: '先开一次对口协调，把分歧压成一条口径再报' },
          { tier: 'pass', mods: {}, text: '按去年同类议题的做法定一个报上去' },
          { tier: 'poor', mods: {}, text: '让报得响的那家先写方案，另一家会后再安抚' }
        ]
      },
      'D@party': {
        phase: 2, size: 1.5, source: 'cross',
        urgency: 0, priority: 1, decay: 1, affair: 'deliberative',
        title: '{meeting}的方向性要求与政府进度对不上',
        body: '本级把方向、政府排进度，各按各的节奏，{dept}夹在中间来回改材料。你负责协调：把方向性要求与行政办理事项分列，把口径统一，别让部门在两套要求之间空转；不替任何一方裁决。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'work' },
          dept: { kind: 'dept' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '列清「方向性要求 / 行政办理事项」两张单子，明确各自出口与时间表，材料一次收齐，分歧原样上报不代为裁决' },
          { tier: 'good', mods: {}, text: '让{dept}按政府口径报，方向意见单独附页' },
          { tier: 'pass', mods: {}, text: '先催进度，口径等两边自己谈拢' },
          { tier: 'poor', mods: {}, text: '直接定个口径让部门照办' }
        ]
      },
      'D@npc': {
        phase: 6, size: 1.0, source: 'people',
        urgency: 0, priority: 1, decay: 1, affair: 'supervisory',
        title: '{meeting}听取{subject}落实情况，材料只有汇总数',
        body: '本级安排一次{subject}落实情况的跟踪检查。{dept}报来的材料写得很完整，可承诺过的几项只有汇总数，看不到分项落地。核的是承诺有没有兑现，不是替承办单位重做账。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'work' },
          subject: { kind: 'word', cluster: 'office_affairs' },
          dept: { kind: 'dept' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '按承诺清单逐项对照，抽核分项记录，缺项列成问题清单要求限期书面说明，不代{dept}处置具体事项' },
          { tier: 'good', mods: {}, text: '要求{dept}补报分项明细，核对汇总数' },
          { tier: 'pass', mods: {}, text: '材料齐整就先过，有反映再查' },
          { tier: 'poor', mods: {}, text: '替{dept}把没落的几笔直接定了去向' }
        ]
      },

      /* ---- 常务副：调度、要素与资金兜底 ---- */
      'E@gov.head': {
        phase: 5, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1, affair: 'executive',
        title: '{meeting}定了{subject}，指标和{amount}还没拢齐',
        body: '{meeting}把{subject}定进本轮盘子，指标要从别处腾，配套{amount}还没落实。这事牵三个口子，主官让你先把进度和缺口拢成一张表，别让各部门各报各的。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'standing' },
          subject: { kind: 'word', cluster: 'office_affairs' },
          amount: { kind: 'money' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '拉跨口子要素台账：指标来源、资金渠道、时序节点、责任单位一次列清，先保不可逆节点，缺口如实摆到会上，不私下许诺' },
          { tier: 'good', mods: {}, text: '分别找两家对一次账，凑出一版能过会的调度意见' },
          { tier: 'pass', mods: {}, text: '按各部门自报数汇总，缺口以后再说' },
          { tier: 'poor', mods: {}, text: '先答应钱和指标都给足，年底再算' }
        ]
      },

      /* ---- 部门主官：出方案、担专业口径，不替集体决策 ---- */
      'M@gov.dept': {
        phase: 3, size: 1.5, source: 'own',
        urgency: 1, priority: 2, decay: 1, affair: 'executive',
        title: '{meeting}要的{subject}方案，本机关先得把话说圆',
        body: '方案由本机关出，{days}内要送{meeting}。测算有两套口径，好看那套未必接得住；另有几处前置还没谈妥。机关内部倾向报好看的，可一旦落不下去，责任会回到出方案的人身上。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'standing' },
          subject: { kind: 'word', cluster: 'office_affairs' },
          days: { kind: 'days' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '两套测算并列报，附承接力判断与前置条件，明确「建议方案＋风险清单＋触发调整情形」，让会上选而不是替会上选' },
          { tier: 'good', mods: {}, text: '报稳妥那套，另附一页说明另一套的取舍' },
          { tier: 'pass', mods: {}, text: '按机关倾向报一套，别的等会上问到再说' },
          { tier: 'poor', mods: {}, text: '只报好看的，前置留到定了以后再补' }
        ]
      },
      'M@gov.head': {
        phase: 3, size: 2.0, source: 'bureau',
        urgency: 1, priority: 2, decay: 2, affair: 'deliberative',
        title: '{meeting}研究{subject}，纪要今天要签',
        body: '{meeting}上讨论{subject}：用途、投入、安置与配套都摆上了桌，分歧集中在要不要为赶进度把条件放宽一点。有人提醒{place}那几处还没谈妥。纪要是本级政府签，签下去这一轮就定死了。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'standing' },
          subject: { kind: 'word', cluster: 'office_affairs' },
          place: { kind: 'place' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '按程序集体决策：条件不放宽、前置未落实不得启动写进纪要，分歧与少数意见如实记录，定责到单位并留复核节点，本级政府对执行负总责' },
          { tier: 'good', mods: {}, text: '原则通过，要求前置落实后再启动，纪要写明条件' },
          { tier: 'pass', mods: {}, text: '先定下来，前置让下面边办边补' },
          { tier: 'poor', mods: {}, text: '为促成这轮把条件松一松，纪要上只写结论' }
        ]
      },
      'M@legal': {
        phase: 6, size: 1.5, source: 'people',
        urgency: 1, priority: 2, decay: 1, affair: 'supervisory',
        title: '{subject}的反映转到本机关，监督边界要先划清',
        body: '有反映说{dept}在{subject}办理中把程序拆开走了几道，材料转到本机关。能看的是程序是否完备、职责有无缺位、有没有需要移送的线索；至于事怎么办，是承办机关的权限，不能越过去。',
        slots: {
          subject: { kind: 'word', cluster: 'office_affairs' },
          dept: { kind: 'dept' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '按职责核查程序性共性问题，需移送的依规移送并书面建议完善内控，对具体办理不表态、不调处，全程留痕' },
          { tier: 'good', mods: {}, text: '登记后转有权机关，附一句「请核程序」' },
          { tier: 'pass', mods: {}, text: '先看承办机关自查结果再决定动不动' },
          { tier: 'poor', mods: {}, text: '直接要求{dept}按反映人的意思改回去' }
        ]
      },
      'M@npc': {
        phase: 6, size: 1.5, source: 'people',
        urgency: 0, priority: 2, decay: 1, affair: 'supervisory',
        title: '{meeting}列了{subject}监督议题，问什么要拿准',
        body: '本级把{subject}列入本轮监督议题。代表关心的是承诺有没有到位、资金怎么用、程序是否公开。监督不是替政府做决定：问题要问到程序和结果上，答复要能追。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'standing' },
          subject: { kind: 'word', cluster: 'office_affairs' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '围绕程序公开、承诺落实与资金去向设问题清单，要求书面答复并跟踪整改，不评价具体项目、不替部门定口径' },
          { tier: 'good', mods: {}, text: '就反映集中的两三项组织询问，答复存档' },
          { tier: 'pass', mods: {}, text: '听一次综合汇报，问不问看现场' },
          { tier: 'poor', mods: {}, text: '借机对该不该办定个调' }
        ]
      },

      /* ---- 委员会主管：把方向管大局、前置把关，不批钱批项、不干预个案 ---- */
      'P@party': {
        phase: 2, size: 2.0, source: 'cross',
        urgency: 0, priority: 2, decay: 1, affair: 'deliberative',
        title: '{meeting}前，{subject}的方向要先议一议',
        body: '政府那边准备把{subject}纳入本轮安排，{meeting}上会前要先做个前置把关。本级管的是方向：与既定安排是否一致、会不会又是「先办后补」、该保的底线有没有被挤掉。不批具体数额，也不替部门定个案。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'standing' },
          subject: { kind: 'word', cluster: 'office_affairs' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '形成方向性意见提交{meeting}：明确与既定安排的衔接、不得先办后补的原则和需论证清楚的两三个问题，交有关方面依程序办理，不插手具体条件与个案' },
          { tier: 'good', mods: {}, text: '要求补一版衔接说明，方向意见书面回复' },
          { tier: 'pass', mods: {}, text: '口头提一句「按既定安排办」，具体让政府自己把握' },
          { tier: 'poor', mods: {}, text: '顺手把某个项目的数额点死' }
        ]
      },
      'P@party.head': {
        phase: 3, size: 2.0, source: 'cross',
        urgency: 0, priority: 2, decay: 1, affair: 'deliberative',
        title: '{meeting}上两种意见相持，{subject}要不要缓一缓',
        body: '{meeting}在议{subject}，两种意见相持不下：一头是赶进度，一头是先把{place}的前置做实。按集中领导制，本级要把方向、管大局，也要让不同意见摆到桌面上再集中；不直接替行政定数额、定项目。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'standing' },
          subject: { kind: 'word', cluster: 'office_affairs' },
          place: { kind: 'place' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '让两种意见充分发表后按程序集中：明确方向底线与需补的论证，形成会议意见交政府依程序办理，分歧与少数意见如实记录，不批钱批项、不干预个案' },
          { tier: 'good', mods: {}, text: '暂缓一轮，要求补齐前置论证再上会，书面说明理由' },
          { tier: 'pass', mods: {}, text: '按多数意见定个方向，细节由下面把握' },
          { tier: 'poor', mods: {}, text: '当场把具体条件也定了，省得再议' }
        ]
      },

      /* ---- 通用兜底：未给专属键的格位也能看到这同一场议事 ---- */
      'C': {
        phase: 1, size: 0.5, scope: 'internal', source: 'own',
        urgency: 0, priority: 0, decay: 1, affair: 'clerical',
        title: '{meeting}的{subject}附件还差一页',
        body: '{meeting}要用{subject}的材料，附件里还差一页{place}的分项数。核数归核数，口径得由上面定，把差在哪写清楚比替它找个说法要紧。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'work' },
          subject: { kind: 'word', cluster: 'office_affairs' },
          place: { kind: 'place' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '逐笔核对，把差额与归属疑问列成附表如实上报' },
          { tier: 'good', mods: {}, text: '按去年分类归好，差额单列一行' },
          { tier: 'pass', mods: {}, text: '挑个相近科目填上，先交' },
          { tier: 'poor', mods: {}, text: '并进大数里，看不出来就行' }
        ]
      },
      'D': {
        phase: 4, size: 1.0, source: 'cross',
        urgency: 1, priority: 1, decay: 1, affair: 'executive',
        title: '{meeting}的会签单轮到你，{dept}催得急',
        body: '{meeting}材料里{subject}的会签单转到本岗，缺的是分管范围内的一块意见。签与不签都在职责里，替别的口子表态、或越过集体决策先定调，就说不清了。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'work' },
          dept: { kind: 'dept' },
          subject: { kind: 'word', cluster: 'office_affairs' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '只就本分管范围出具意见，缺项列明退回补齐，不替别的口子表态，最终以集体决策为准' },
          { tier: 'good', mods: {}, text: '附条件签，注明待补事项与责任单位' },
          { tier: 'pass', mods: {}, text: '先签，让{dept}后面补' },
          { tier: 'poor', mods: {}, text: '把别家该写的也代签了省事' }
        ]
      },
      'E': {
        phase: 5, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1, affair: 'executive',
        title: '{meeting}定了方向，几家的进度对不齐',
        body: '{meeting}把{subject}的方向定了，几家报上来的口径和时序对不齐，汇总会开不起来。你负责日常调度：把节点、缺口和责任拢成一张表，能协调的当场协调，超出权限的如实报上去。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'standing' },
          subject: { kind: 'word', cluster: 'office_affairs' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '列统一口径模板与时序节点，先解可逆的冲突，权限外的分歧原样上报并附可选方案' },
          { tier: 'good', mods: {}, text: '召集各家对一次口径，定个上报顺序' },
          { tier: 'pass', mods: {}, text: '按各家自报数直接汇总上报' },
          { tier: 'poor', mods: {}, text: '替主官把盘子先定了' }
        ]
      },
      'M': {
        phase: 3, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1, affair: 'deliberative',
        title: '{meeting}上{subject}的方案要定',
        body: '{meeting}上把{subject}摆到桌上，方案齐了，但处置条件与后续责任还有余地。签下去就是本机关的口径，不能把没谈妥的事留给下面。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'standing' },
          subject: { kind: 'word', cluster: 'office_affairs' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '在本级权限内决定，把前置条件、责任单位与复核节点写进纪要，越权事项按程序上报不代为决定' },
          { tier: 'good', mods: {}, text: '原则同意，要求前置落实后再启动' },
          { tier: 'pass', mods: {}, text: '先定下来，细节由承办科室把握' },
          { tier: 'poor', mods: {}, text: '把没谈妥的条件一并批了赶进度' }
        ]
      },
      'P': {
        phase: 2, size: 1.5, source: 'cross',
        urgency: 0, priority: 2, decay: 1, affair: 'deliberative',
        title: '{meeting}前，{subject}的方向性意见要出',
        body: '本级要就{subject}出个方向说法。管的是方向与大局，不批钱不批项；把该保的底线、该问清的问题列出来，交有关方面依程序办理即可。',
        slots: {
          meeting: { kind: 'meeting', meeting: 'standing' },
          subject: { kind: 'word', cluster: 'office_affairs' }
        },
        opts: [
          { tier: 'great', mods: {}, text: '形成方向性意见交政府按程序办理，明确不指定项目、不核定数额、不插手个案' },
          { tier: 'good', mods: {}, text: '要求补一版保障说明后再出书面意见' },
          { tier: 'pass', mods: {}, text: '口头提个原则，具体由下面把握' },
          { tier: 'poor', mods: {}, text: '顺带把具体数额也定了' }
        ]
      }

    }
  }

  ], 'xsys');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
