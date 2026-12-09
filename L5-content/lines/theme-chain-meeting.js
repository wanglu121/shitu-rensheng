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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对附表并提出口径建议：两本账逐项对，分歧处注明统计口径与出处，附表并列报上请上面定，不自己挑一套；将拟办意见报主管负责人审定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟沿用主表口径整理：可核实部分先补，争议数据分列不合并；将拟办意见报主管负责人审定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定附表数据：提交两套账和来源，待主管负责人审定；将拟办意见报主管负责人审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "挑好看数据填报：隐去真实差异，误导会上判断" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清三家底表差异：注明各自取数范围和时点，缺报如实标待核；将拟办意见报科长审定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按现有共用口径整理：保留差异附页和缺报清单，不改原数；将拟办意见报科长审定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提请科长核定底表：三家原表及口径疑问一并提交，待审定后成稿" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "隐去两家报表：只挑一份齐整材料，掩盖其他口径和缺报" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "补齐配套前置后报会：落实责任资金和时限，达不到不进入下一环节" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拆分议题分批报会：齐备部分先提交，缺配套部分补齐再议" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "退回议题补充前置：书面列明缺项，待合规材料到齐" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "跳过配套条件强行过会：明知缺经费责任仍先放行" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "提出完整比选建议报审：把两案并列：各自列清依据、代价与不可逆之处，附分管口子倾向性意见并标明「以集体决策为准」，不替会上定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "协调形成共识方案：保留未一致事项另页报审，不替会上拍板" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提交两案请会议决定：列依据和代价，等待集体审议" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "偏袒强势部门定方案：排除另一方意见，只让声音大的一家报" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "协调两张要求清单和时间表：列清「方向性要求 / 行政办理事项」两张单子，明确各自出口与时间表，材料一次收齐，分歧原样上报不代为裁决" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开行政材料与方向附页：让{dept}按政府口径报，方向意见单独附页" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请明确双方分歧：提交冲突和职责出口，待有权机关协调" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权替双方定口径：直接指令部门照办，省去各自程序" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "抽核分项记录跟踪承诺兑现：按承诺清单逐项对照，抽核分项记录，缺项列成问题清单要求限期书面说明，不代{dept}处置具体事项" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中核验重点承诺：补报明细并核汇总，其他事项分期跟踪" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请本级审定检查清单：登记缺项，待依法部署后检查" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "替部门安排未落事项去向：把监督变成具体业务决定" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "核清跨口子要素和缺口：拉跨口子要素台账：指标来源、资金渠道、时序节点、责任单位一次列清，先保不可逆节点，缺口如实摆到会上，不私下许诺" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段调度已落实要素：先推进合规准备，新增资金指标另报主官" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定要素补足方案：列来源、时序和责任，待授权后安排" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "虚诺资金指标全部给足：无落实渠道仍答应，风险留到年底" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "并列测算提出风险可控建议：两套测算并列报，附承接力判断与前置条件，明确「建议方案＋风险清单＋触发调整情形」，让会上选而不是替会上选" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择稳妥方案报审：写明另一方案取舍，前置条件不隐去" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请会议审议两套测算：并报依据与未定前置，等待集体结论" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "筛选漂亮测算隐去前置：把未具条件方案包装成可立即落地" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "落实前置条件后依法集体决定：按程序集体决策：条件不放宽、前置未落实不得启动写进纪要，分歧与少数意见如实记录，定责到单位并留复核节点，本级政府对执行负总责" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拆分实施范围分期启动：条件齐备部分依法先办，其余落实前置后再研究" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请会议审议前置争议：如实列明分歧和未落实项，未审定不启动" },
          { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "违规放宽条件抢进度：跳过必要前置，纪要只记同意实施" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "核查程序问题并移送线索：按职责核查程序性共性问题，需移送的依规移送并书面建议完善内控，对具体办理不表态、不调处，全程留痕" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分离个案转办和制度建议：先交有权机关核实，共性问题后续研究" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "登记材料报请确定监督范围：保全反映内容，等待有权负责人意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "直接干预办理结果：要求部门按反映人意思改回，越过监督边界" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "围绕承诺资金和公开程序监督：围绕程序公开、承诺落实与资金去向设问题清单，要求书面答复并跟踪整改，不评价具体项目、不替部门定口径" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定询问为重点事项：先核两三项群众关注问题，其他另期跟踪" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请本级安排监督议程：提交代表意见和材料，依法等待审议" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "替政府定是否办理：借监督直接决定具体项目结果" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "提出衔接既定安排的方向意见：形成方向性意见提交{meeting}：明确与既定安排的衔接、不得先办后补的原则和需论证清楚的两三个问题，交有关方面依程序办理，不插手具体条件与个案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小首期方向要求：先明确必须保障领域，其余要求补充论证后再议" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请会议研究方向底线：列明原则和待问事项，等待集体意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权点死项目数额：代政府决定具体资金，跳过法定编审" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "充分讨论后形成方向性会议意见：让两种意见充分发表后按程序集中：明确方向底线与需补的论证，形成会议意见交政府依程序办理，分歧与少数意见如实记录，不批钱批项、不干预个案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段明确方向：先议已充分论证部分，争议方向补前置后再议" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓方向议题补充论证：书面说明理由，待材料齐备后重新提交" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权直接定行政条件：借集中意见替政府决定具体项目和金额" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实附件数据提出口径意见：逐笔核对，把差额与归属疑问列成附表如实上报；将拟办意见报主管负责人审定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟沿已明确分类整理附表：争议差额另列，不混入汇总数；将拟办意见报主管负责人审定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定附件口径：提交来源与差异，待主管负责人确认；将拟办意见报主管负责人审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "合并差额隐藏疑点：把不明数据并入大数，误导审议" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "补全本岗意见再会签：只审分管内容，缺项退回，最终交集体决定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项签署齐备部分：争议项列补正条件，条件满足后再签" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确定会签范围：列本岗与其他岗位边界，等待有权负责人意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "代签其他岗位意见：跳过各岗核查，替别人表态省事" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "协调统一口径和落实时序：列统一口径模板与时序节点，先解可逆的冲突，权限外的分歧原样上报并附可选方案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段汇总齐备任务：已明确部分按节点推进，争议部分另请审定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请主官协调任务分歧：提交缺口和比选路径，不自定总盘子" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权先定总盘子：代主官分配资源，省去集体程序" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "在本级权限内核条件定方案：在本级权限内决定，把前置条件、责任单位与复核节点写进纪要，越权事项按程序上报不代为决定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期启动条件齐备部分：未落实条件另列，补齐后再审" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请会议审定责任和条件：提交分歧，未形成结论暂缓执行" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "跳过条件核验一并放行：赶进度先批，欠缺交下属再补" }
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
          { tier: 'great', mods: {}, decide: 'accomplish', text: "形成合规办理的方向意见：形成方向性意见交政府按程序办理，明确不指定项目、不核定数额、不插手个案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分类确定方向底线：必保领域先明确，争议方向补说明后再议" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请集体研究方向：只列原则和待论证问题，等待会议意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权核定项目数额：把方向把关变成批具体钱项" }
        ]
      }

    }
  }

  ], 'xsys');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
