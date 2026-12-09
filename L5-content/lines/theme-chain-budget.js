/* ============================================================================
 * L5-content/lines/theme-chain-budget.js —— 主题族示范 ②「一份部门预算」
 * ----------------------------------------------------------------------------
 * 用户 2026-11-10 原话：
 *   「就拿单部门来说，部门预算，科员，副科长，科长做的事情都是不一样的。」
 *   「内部事务，上级下发，民生诉求，跨部门等不同职位在这个链条上也不是完全一样，
 *     所以你的模板有点定制化了。」
 *
 * 这里一条主题覆盖整条链：
 *   科员(C@gov.staff) 编底表 → 副科长(D@gov.inner) 核口径 →
 *   科长(C@gov.inner) 定科室盘子 → 分管副局长(D@gov.dept) 审配套 →
 *   局长(M@gov.dept) 定本机关方案 → 政府主官(M@gov.head) 定总盘子 →
 *   委员会(P@party) 把方向 → 民大(M@npc) 审 → 法检监(M@legal) 看程序。
 * 同一份预算，source 随环节变化：own（本线事务）→ bureau（上级下发控制数）
 * → people（群众反映）→ cross（跨部门会签），不是四套定制模板。
 *
 * 挂 xsys 线（对所有条线开放）；完全架空命名，只用职能通名。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

  {
    id: 'xsys.B3.a', affair: 'executive', line: 'xsys', phase: 3, size: 1.5,
    cluster: 'office_affairs', source: 'own', urgency: 1, priority: 1, decay: 1,
    scope: 'internal', flags: {},
    crossAll: true,   /* variants 按四方系统口各出视角，天然通用（用户 2026-11-25 裁定） */
    theme: {
      key: 'budget', name: '一份部门预算',
      stages: ['编底表', '核口径', '定科室盘子', '审配套', '定机关方案', '前置把关', '审议监督']
    },

    variants: {

      /* ---- ① 科员：只编底表、核票据，没有口径决定权 ---- */
      'C@gov.staff': { affair: 'clerical',
        phase: 1, size: 0.5, scope: 'internal', source: 'own',
        urgency: 0, priority: 0, decay: 1,
        title: '明年预算的底表要出，{amount}的三张票据对不上',
        body: '{dept}让各科室报明年预算底表，{days}内交。你手上是去年的执行数加三张没归类的票据，合计差了{amount}，另有一笔跨年项目不知该算今年还是明年。底表只是底表，口径不是你能定的，可数错了后面全跟着错。',
        slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清差额提出分类意见：逐笔核票据与执行数，把差额和跨年项目的归属列成附表报上去，注明「口径待定」，不自己拍口径；将拟办意见报主管负责人审定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按旧分类分项编报：有明确依据的沿用旧类，争议项目单列，不冲平差额；将拟办意见报主管负责人审定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定跨年归属：列出票据和适用口径疑问，待主管负责人确定；将拟办意见报主管负责人审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "合并票据掩盖差额：把不明款并进大数，隐去无法核对的问题" }
        ]
      },

      /* ---- ② 副科长：核本科室口径，能退回但改不了控制数 ---- */
      'D@gov.inner': { affair: 'clerical',
        phase: 4, size: 1.0, scope: 'internal', source: 'own',
        urgency: 1, priority: 1, decay: 1,
        title: '科室报上来的预算底表，有两处口径要你核',
        body: '科员把{dept}本科室的底表报上来了，{days}内要报局里。两处口径看着别扭：一笔把跨年支出全算进明年，另一笔把培训费塞进了办公费。你能退回重报，但上级下发的控制数动不了——把不能改的和该改的分清楚，是这一关的活。',
        slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "退回底表纠正分类：注明科目依据，控制数不变，改后再签并留记录" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批审核预算分类：先核签无争议项目，跨年部分退回补依据" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请财务核定跨年口径：提交两处疑问，待审核后签报" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "篡改数据和控制数：为使报表好看，擅自调整上级额度" }
        ]
      },

      /* ---- ③ 科长：定科室盘子，要在本级权限内取舍 ---- */
      'C@gov.inner': { affair: 'executive',
        phase: 5, size: 1.0, scope: 'internal', source: 'bureau',
        urgency: 1, priority: 1, decay: 1,
        title: '本科室的盘子就{amount}，两头都要保',
        body: '上级下发的控制数到了，{dept}本科室总共{amount}。一头是日常运转，一头是拖了两年的专项收尾，两边都砍不动。局里要的是一版能汇总的盘子——你得在科室这一层作出取舍，并把砍掉的部分说明白；再往上的平衡不归你定。',
        slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "压新增保运转和专项收尾：按「保运转、保收尾、压新增」排优先级，逐项写明取舍理由与被压事项的后续安排，盘子内定死、超出权限的缺口如实上报" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "调整专项收尾节奏：先保法定运转，专项分期收尾并说明延期代价" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请局里审定缺口安排：列明运转与收尾需求，待审定后分解" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "把偏好项目报满挤占保障：隐去运转缺口，推给上级以后解决" }
        ]
      },

      /* ---- ④ 分管副局长：审分管口子的配套与跨科室平衡 ---- */
      'D@gov.dept': { affair: 'executive',
        phase: 4, size: 1.5, source: 'cross',
        urgency: 1, priority: 1, decay: 1,
        title: '几个科室的预算碰在一起，{amount}的配套没人认',
        body: '{dept}几个科室的盘子汇总上来，交叉的那块出了问题：一个项目的配套{amount}被两家都算进了自己的盘子，另一块谁都没算。财务口径由不得分管口子改，但配套怎么分、谁牵头、什么时候认账，得在你这一关说清。',
        slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "核清重复列支并明确配套责任：拉一张交叉事项对照表，重复列支的剔掉、无人认账的定牵头与出资口径，会签单上写明各家责任，不替财务改控制数" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拆分配套分期承担：在财务口径内先落实必需部分，其余列出协商和完成节点" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请局里协调配套缺口：提交重复项与无人认领事项，待审定后会签" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "偏袒先申报科室：无视实际职责和重复支出，按先后抢占预算" }
        ]
      },

      /* ---- ⑤ 局长：定本机关方案、对上负责 ---- */
      'M@gov.dept': { affair: 'executive',
        phase: 3, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1,
        title: '本机关明年预算方案，{days}内要报上去',
        body: '上级控制数已下，各口子的盘子也汇总齐了，方案由本机关定。有个绕不开的取舍：是把{amount}压在看得见的项目上，还是先补长期欠着的运转与人员支出。报上去就是本机关的口径，之后执行、审计、问责都从这里起算。',
        slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "保法定支出并按绩效安排新增：按「法定支出先保、欠账列清单、新增讲绩效」定方案，把取舍依据、风险与需上级协调的事项写进上报表，本级对执行口径负责" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "暂缓新增项目偿还欠账：优先补足运转和人员保障，项目成熟后再报" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请机关集体审议预算：提交控制数和两种方案，等待审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "堆砌项目掩盖法定欠支：把钱给显眼项目，明知保障不足仍不列明" }
        ]
      },

      /* ---- ⑥ 政府分管副：分管口子的口径与跨部门争执 ---- */
      'D@gov.head': { affair: 'deliberative',
        phase: 5, size: 1.5, source: 'cross',
        urgency: 1, priority: 1, decay: 1,
        title: '两家为同一笔{amount}各报各的，要你定分管口径',
        body: '明年预算汇总前，{dept}和另一家把同一笔{amount}的配套都算进了自己盘子，谁也不肯先撤。总盘子不归分管口子定，但配套由谁牵头、口径怎么统一，得在这一关说清，且不能替主官把钱分了。',
        slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "提出有据配套协调方案：把两案并列：各自列清依据、重复列支的部分与缺口，附分管口子的倾向性意见并标明「总盘子以集体决策为准」，不替主官拍板" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "协调分期承担配套：剔除重复项，形成各部门可接受的分担建议报审" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请集体审议配套争议：并列两案和缺口，等待总盘子决定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "偏袒先报单位：无视依据，把配套先给一家，另一家只口头安抚" }
        ]
      },

      /* ---- ⑦ 委员会专职副：协调各方、统一口径，不代替行政 ---- */
      'D@party': { affair: 'clerical',
        phase: 2, size: 1.5, source: 'cross',
        urgency: 0, priority: 1, decay: 1,
        title: '预算编制两边节奏对不上，要你去把话拢到一处',
        body: '本级关注方向、政府排编制进度，各有各的节奏，{dept}夹在中间来回改材料。你负责协调，不是替谁定盘子：把方向性要求与行政办理事项分列、把材料口径统一、把督办节点定下来，别让部门在两套要求之间空转。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "协调方向要求和编制时序：开一次对口协调，列清「方向性要求 / 行政办理事项」两张单子，明确各自出口与时间表，材料一次收齐，分歧原样上报不代为裁决" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开报送行政盘子与方向意见：让{dept}按政府口径报，方向意见单独附页" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请两方确认职责出口：提交两套要求和冲突，待有权机关协调" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权替双方定口径：直接命令部门照办，跳过各自决策程序" }
        ]
      },

      /* ---- ⑧ 政府主官：总盘子的平衡，签批并负总责 ---- */
      'M@gov.head': { affair: 'executive',
        phase: 3, size: 2.0, source: 'bureau',
        urgency: 1, priority: 2, decay: 2,
        title: '本级预算总盘子要定，几家都盯着{amount}',
        body: '各家方案汇总上来，可安排的{amount}不够覆盖所有诉求：一边是承诺过的民生支出，一边是几个部门都要上的项目。常务会上要定的是总盘子的次序与底线，纪要由本级政府签，签了这一年的账就定死了。',
        slots: { amount: { kind: 'money' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "保障法定民生支出再按绩效定盘：依法集体研究，未纳入事项附后续安排" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批安排成熟项目：保障法定和承诺支出后，新增按成熟度分期纳入" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请常务会审议支出次序：提交财力约束和备选盘子，未审定不自行分配" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "照顾催促单位挤占保障：按关系和催办力度先分资金，隐去缺口" }
        ]
      },

      /* ---- ⑦ 委员会主管：把方向管大局，不批钱不批项 ---- */
      'P@party': { affair: 'service',
        phase: 2, size: 2.0, source: 'cross',
        urgency: 0, priority: 2, decay: 1,
        title: '明年预算的方向，本级要先议一议',
        body: '政府那边在编明年预算。本级要议的是方向：钱往哪些领域倾斜、与既定安排是否一致、有没有把该保的民生支出挤掉。你不批具体数额，也不替部门定项目，但方向不厘清，后面每一笔都会各说各话。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "提出预算保障方向意见：形成方向性意见：明确优先领域与不得挤压的底线，交政府按程序编制并报民大审议，不指定项目、不核定数额、不插手个案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定意见为民生保障方向：要求政府保障法定民生支出，其他领域暂不提出倾斜意见，详细项目评估交法定编审程序" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请本级集体研究方向：汇总优先领域与疑问，等会议形成意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权指定项目额度：绕过政府编制和民大审议，点死具体金额" }
        ]
      },

      /* ---- ⑧ 民大主官：审议监督，盯程序与结果 ---- */
      'M@npc': { affair: 'service',
        phase: 6, size: 1.5, source: 'people',
        urgency: 0, priority: 2, decay: 1,
        title: '预算草案到了审议环节，代表问的是{amount}花在哪',
        body: '本级民大审议预算草案，代表反映集中在{amount}的安排：群众更关心承诺过的支出有没有落进去、往年结转去了哪里。审议不是替政府重编一遍，问的是依据与结果，答复要能追。',
        slots: { amount: { kind: 'money' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "围绕预算依据和结果开展审议监督：围绕编制依据、承诺支出落实与结转去向设问题清单，要求书面答复并对执行情况跟踪监督，不代政府调整科目" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中询问群众关注支出：限定为重点事项，要求政府书面说明，不改科目" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请常委会安排审议：收齐草案和代表意见，依法进入议程" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "代政府重分预算：在审议中直接把某笔钱改到别处，越过编制权限" }
        ]
      },

      /* ---- ⑨ 法检监主官：程序与廉洁风险，不介入预算分配 ---- */
      'M@legal': { affair: 'service',
        phase: 6, size: 1.5, source: 'people',
        urgency: 1, priority: 2, decay: 1,
        title: '预算执行里有反映，监督边界要先划清',
        body: '有反映说{dept}在预算执行中把一笔支出拆开走了几道手续，材料转到本机关。你这边能看的是程序是否完备、职责是否缺位、有没有需要移送的线索；至于钱该怎么分，是政府和民大的事，不能越过去。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "核查程序问题并依规移送线索：按职责核查程序性共性问题，需移送的依规移送并书面建议完善内控，对具体分配不表态、不调处，全程留痕" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分离线索转办与共性建议：先将疑点交有权机关，制度问题随后研究" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "登记反映报请确定核查范围：保全材料，待主管负责人审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权命令改支出：未按职责核查就要求部门改变具体资金分配" }
        ]
      },

      /* ---- ⑩ 民大常委会专职副：跟踪检查、核落实 ---- */
      'D@npc': { affair: 'service',
        phase: 6, size: 1.0, source: 'people',
        urgency: 0, priority: 1, decay: 1,
        title: '预算执行跟踪，{dept}报来的只有汇总数',
        body: '常委会安排你牵头一次预算执行跟踪。{dept}报来的材料写得很完整，可承诺过的几项支出只有汇总数，看不到分笔落地。检查核的是承诺有没有兑现，不是替承办单位重做账。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "抽核承诺支出并督促书面说明：按承诺清单逐项对照，抽核分笔支出与结转记录，缺项列清单要求限期书面说明，不代{dept}处置具体账目" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定先核重点明细：要求补报关键支出，其他项目另安排跟踪" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请常委会确定跟踪清单：汇总材料缺项，等待依法部署" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "替部门指定资金去向：把尚未落实支出直接重分，越过监督权限" }
        ]
      },

      /* ---- 通用兜底：其余格位也看得到这同一份预算 ---- */
      'C': { affair: 'clerical',
        phase: 1, size: 0.5, scope: 'internal', source: 'own',
        urgency: 0, priority: 0, decay: 1,
        title: '预算底表里有一笔对不上，先核清楚',
        body: '{dept}的预算底表在手上，有一笔数跟票据对不上，{days}内要交。核数归核数，口径得由上面定，把差在哪写清楚比替它找个说法要紧。',
        slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核对凭证提出差额处理意见：逐笔核对，把差额与归属疑问列成附表如实上报；将拟办意见报主管负责人审定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按旧分类整理可确认项目：争议差额单列，保持原始数不变；将拟办意见报主管负责人审定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确认预算分类：附票据和差额清单，待主管负责人定口径；将拟办意见报主管负责人审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "把差额并入大数：隐去无法解释款项，使底表表面平衡" }
        ]
      },
      'D': { affair: 'executive',
        phase: 4, size: 1.0, source: 'cross',
        urgency: 1, priority: 1, decay: 1,
        title: '预算会签单轮到你，{dept}催得急',
        body: '{dept}的预算会签单转到本岗，缺的是分管范围内的一块口径说明。签与不签都在职责里，但替别的口子表态、或替上级改控制数，就说不清了。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "补齐本岗意见再会签：核实分管口径，缺项退回，不代其他岗位表态" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项会签无争议内容：争议部分列明补充条件，满足后再签" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请主管负责人明确会签范围：提交缺项和职责争议，等待意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "代签其他岗位意见：越过职责替别的口子背书，省去审查" }
        ]
      },
      'E': { affair: 'executive',
        phase: 5, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1,
        title: '几家的预算盘子撞在一起，要你先把进度拢齐',
        body: '上级控制数已下，几家报上来的口径对不齐，汇总会开不起来。你负责日常调度：把节点、缺口和责任拢成一张表，能协调的当场协调，超出权限的如实报上去，不替主官定总盘子。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "统一预算汇总口径和节点：列统一口径模板与时序节点，先解可逆的口径冲突，权限外的分歧原样上报并附可选方案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段汇总已明确项目：争议项目另列，不替主官定总盘子" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请主官协调盘子冲突：并列各方意见和缺口，待集体审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权先定总盘子：替主官决定资金分配，跳过集体审议" }
        ]
      },
      'M': { affair: 'executive',
        phase: 3, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1,
        title: '本机关预算方案要定，{days}内报出',
        body: '各口子的盘子齐了，方案要在{days}内定下来。签下去就是本机关的口径，执行与问责都从这里起算；不能把没谈妥的缺口留给下面。',
        slots: { days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "在本级权限内定预算方案：在本级权限内决定，写明取舍依据、责任单位与需上级协调的缺口，越权事项按程序上报" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "暂缓新增部分先保必要支出：未解决缺口单列，条件具备后再报" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请机关会议审定方案：提交取舍依据和缺口，等待集体结论" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "跳过缺口核验强行批报：把未谈妥项目一并放行，以后由下属补" }
        ]
      },
      'P': { affair: 'executive',
        phase: 2, size: 1.5, source: 'cross',
        urgency: 0, priority: 2, decay: 1,
        title: '预算编制的方向性意见要出',
        body: '本级要就明年预算出个方向说法。管的是方向与大局，不批钱不批项；把该保的底线、该问清的问题列出来，交有关方面依程序办理即可。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "提出预算方向和保障底线：形成方向性意见交政府按程序编制，明确不指定项目、不核定数额、不插手个案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定为必要保障方向：要求政府保住法定支出，其他倾斜方向留待财政条件明确后研究，不指定金额项目" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请会议研究方向问题：只列原则和需政府论证事项，待集体结论" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权核定具体数额：把方向把关变成替行政机关分配预算" }
        ]
      }

    }
  }

  ], 'xsys');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
