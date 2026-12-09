/* ============================================================================
 * L5-content/lines/theme-daily-inspect.js —— 主题族 ④「一轮督查检查」
 * ----------------------------------------------------------------------------
 * 用户 2026-11-14 三要求：同一事务（上级督查检查）在不同级别、不同位置、
 * 不同角色下，方式、内容、影响都不同。
 *   科员(C@gov.staff) 收底数 → 科室负责人(D@gov.inner) 核台账 →
 *   科长(C@gov.inner) 排迎检 → 分管副局长(D@gov.dept) 认问题 →
 *   局长(M@gov.dept) 定整改 → 政府分管副(D@gov.head) 统筹口径 →
 *   政府主官(M@gov.head) 签总账 → 委员会(P@party) 定方向 →
 *   民大(M@npc) 问效 → 法检监(M@legal) 看程序。
 * 挂 xsys 线（对所有条线开放）；完全架空命名，只用职能通名。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

  {
    id: 'xsys.G1.a', affair: 'executive', line: 'xsys', phase: 3, size: 1.5,
    cluster: 'office_affairs', source: 'bureau', urgency: 1, priority: 1, decay: 1,
    scope: 'internal', flags: {},
    crossAll: true,   /* variants 按四方系统口各出视角，天然通用（用户 2026-11-25 裁定） */
    theme: {
      key: 'inspect', name: '一轮督查检查',
      stages: ['收底数', '核台账', '排迎检', '认问题', '定整改', '统筹口径', '问效回访']
    },

    variants: {

      /* ---- ① 科员：只收底数、补材料，不替科室圆数 ---- */
      'C@gov.staff': { affair: 'clerical',
        phase: 1, size: 0.5, scope: 'internal', source: 'bureau',
        urgency: 0, priority: 0, decay: 1,
        title: '督查组要来了，{dept}的台账还缺三样材料',
        body: '上级要来检查{dept}的工作，{days}内先交底数。你手上是历年的台账，有两项记录断了档，还有一份材料只有复印件没有出处。台账是给检查看的底子，缺就是缺，补齐和说明是两回事。',
        slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核清缺失记录并据实补充底数：把断档的两项如实标注「记录缺失」，复印件注明来源与经办人，列一张缺口清单随底数一并交上去；将拟办意见报主管负责人审定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批提交现有真实材料：先交已核部分，缺口书面列出补查期限；将拟办意见报主管负责人审定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请确定缺失资料说明方式：提交来源疑问，待主管负责人审定；将拟办意见报主管负责人审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "找人代签伪造台账：补造原本不存在的签字记录" }
        ]
      },

      /* ---- ② 科室负责人：核台账，能退回不能定性质 ---- */
      'D@gov.inner': { affair: 'clerical',
        phase: 4, size: 1.0, scope: 'internal', source: 'bureau',
        urgency: 1, priority: 1, decay: 1,
        title: '科室报来的迎检台账，有两处对不上',
        body: '科员把{dept}本科室的迎检材料报上来了，{days}内要报局里。一处是会议记录与签到表对不上，一处是台账写了「已完成」但没有验收材料。你能退回补齐，但检查口径以事实为准——替科室把话圆上，出事就是你的责任。',
        slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "核对验收与会议记录后报送：保留原记录，差异另附更正说明，不覆盖旧材料" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批报送真实台账：齐备部分先交，验收和签到争议核实后补送" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "退回缺证台账补核：注明未验收和签到矛盾，待核实再审" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "美化已完成措辞掩盖欠证：未验收仍装作已完成，误导检查" }
        ]
      },

      /* ---- ③ 科长：排本科室迎检的次序与口径 ---- */
      'C@gov.inner': { affair: 'executive',
        phase: 5, size: 1.0, scope: 'internal', source: 'bureau',
        urgency: 1, priority: 1, decay: 1,
        title: '本科室的迎检准备，{days}内要理出个头绪',
        body: '督查安排下来了，{dept}本科室要准备台账、现场与情况说明三块。人手就这几个：台账有缺口、现场要整理、说明要有人主笔。科长能定的是次序和分工，检查组问什么都得有人答得上来。',
        slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "明确迎检分工核对现场台账：列迎检清单：缺口材料定人定时补齐，现场与台账一一对应，情况说明由最清楚的人主笔，答不上来的问题统一记下来向上请示" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中补齐关键真实材料：现场风险另安排处理，说明稿按实际情况编写" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请主管领导确定迎检口径：缺失和疑问如实提交，待审定后说明" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "隐藏问题只摆亮点：故意遮盖台账缺口和未整改现场" }
        ]
      },

      /* ---- ④ 分管副局长：认领问题、定责任 ---- */
      'D@gov.dept': { affair: 'executive',
        phase: 4, size: 1.5, source: 'cross',
        urgency: 1, priority: 1, decay: 1,
        title: '自查发现三个问题，认领和整改要定下来',
        body: '{dept}迎检自查报上来三个问题：一个在分管口子内，一个跨两个科室，还有一个涉及历史遗留。谁认领、谁整改、什么时候销号，得在你这一关定下来；拖到检查组点名，性质就不一样了。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "逐项明确整改责任和销号时限：开一次分管口子碰头会，三问题逐一定责任科室、整改措施与销号时限，跨科室的明确牵头，历史遗留的单独说明并报局里" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批认领整改任务：本岗内问题先改，跨科室和历史问题另报协调" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请局里协调责任争议：完整列出三项问题及依据，等待审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "少报自查问题：把三个问题写成两个，掩盖应整改事项" }
        ]
      },

      /* ---- ⑤ 局长：定本机关整改方案 ---- */
      'M@gov.dept': { affair: 'executive',
        phase: 3, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1,
        title: '本机关的整改方案，{days}内要报出去',
        body: '上级督查反馈的问题清单到了，{dept}的整改方案要由本机关定。有的问题能马上改，有的涉及政策和经费得向上争取，还有的牵扯别的单位。方案报出去就是承诺，之后每次督查都照着对账。',
        slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "分类形成可验收整改方案：按「立行立改、限期整改、需上级支持」分三类列方案，每项写明责任人、时限与验收标准，需协调的事项如实注明" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期整改按条件承诺：已具条件先改，需资源支持的附依据和阶段目标" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请机关审议整改条件：提交责任资金和政策缺口，等待审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "虚报漂亮整改承诺：明知无法兑现仍报完成，等下次检查再说" }
        ]
      },

      /* ---- ⑥ 政府分管副：统筹两家口径，不代行拍板 ---- */
      'D@gov.head': { affair: 'deliberative',
        phase: 5, size: 1.5, source: 'cross',
        urgency: 1, priority: 1, decay: 1,
        title: '同一条整改意见，{dept}和另一家各有各的说法',
        body: '督查反馈里有一条要两个部门共同整改：{dept}认为主责在对方，对方认为{dept}才是牵头。总的责任划分有文件依据，但衔接细节得有人统筹。你定的是分工口径，不能替主官把责任重新分一遍。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "依据文件协调主责和配合：按文件依据摆清主责与配合责任，牵头单位按职责定死，衔接事项列会商清单，意见报本级政府分管会议确认" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拆分衔接任务同步整改：各家按法定职责认领，交叉问题单列报审" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请分管会议确认职责争议：提交两方依据，等待有权负责人确定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "忽略职责依据平摊责任：各写一半了事，掩盖实际主责" }
        ]
      },

      /* ---- ⑦ 政府主官：签整改总账、负总责 ---- */
      'M@gov.head': { affair: 'executive',
        phase: 3, size: 2.0, source: 'bureau',
        urgency: 1, priority: 2, decay: 2,
        title: '督查整改总账要签，几项硬骨头绕不过去',
        body: '上级督查反馈集中到本级政府，整改总账要由主官签。多数问题各部门能自己消化，剩下几项涉及资金、编制或跨部门利益，绕不过去。签了字，这份总账就是下次督查和问责的依据。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "逐项落实整改资源和总责：逐项过账：能立即整改的定死时限，需资源的明确渠道，跨部门的指定牵头与配合，总账注明督查回访节点，本级政府负总责" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期签发资源已落实事项：困难项列条件和支持需求，待依法批准后推进" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请政府会议审定硬项资源：提交资金编制和跨部门争议，待集体意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "改模糊难项掩盖责任：签发时淡化应改问题，逃避后续对账" }
        ]
      },

      /* ---- ⑧ 委员会专职副：协调督查节奏，不代为问责 ---- */
      'D@party': { affair: 'clerical',
        phase: 2, size: 1.5, source: 'cross',
        urgency: 0, priority: 1, decay: 1,
        title: '督查整改两头节奏对不上，要你去拢一拢',
        body: '本级关注整改的政治性与群众感受，政府那边排的是业务进度，{dept}夹在中间两头改材料。你负责把节奏拢到一处：督办节点、材料口径、汇报安排统一下来，别让部门在两套要求之间空转。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "协调整改要求与业务进度：列「督办要求 / 业务办理」两张清单，定统一汇报节点与材料模板，分歧原样记录上报，不代任何一方问责" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开督办说明与业务附件：共用真实底稿，各按职责报送" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认两方冲突：提交分歧和统一节点建议，待有权机关意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "制作相互矛盾材料迎合双方：不核真实进度，只顾各说各话" }
        ]
      },

      /* ---- ⑨ 委员会正职：定方向，不插手具体整改 ---- */
      'P@party': { affair: 'service',
        phase: 2, size: 2.0, source: 'cross',
        urgency: 0, priority: 2, decay: 1,
        title: '督查整改的方向，本级要先议一议',
        body: '上级督查反馈摆在案头。本级要议的是方向：整改是就事论事，还是借势把同类问题一起治；哪些问题必须清零，哪些可以分类施策。你不批具体方案，但方向不定，下面就会把整改做成文字游戏。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "提出同类问题治理与清零方向：形成方向性意见：明确「同类问题一并治、硬问题必须清零」，要求政府按程序制定方案并向民大报告，不指定具体措施、不代替问责" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分类先治突出风险：要求政府按条件分期论证，其他问题持续整改" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请集体研究分类思路：收齐政府方案及群众意见，待方向审议" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权指定科室承担个案责任：未经有权机关认定，就点名限期检讨" }
        ]
      },

      /* ---- ⑩ 民大主官：问效，盯承诺与结果 ---- */
      'M@npc': { affair: 'service',
        phase: 6, size: 1.5, source: 'people',
        urgency: 0, priority: 2, decay: 1,
        title: '整改报告到了审议环节，代表问的是实效',
        body: '本级民大审议{dept}的整改报告，代表反映集中在：承诺整改的事项落地没有、群众感受有没有变化。审议不是替政府再查一遍，问的是依据与结果，答复要能对上账。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "核承诺和佐证开展整改监督：围绕承诺事项逐条设问，要求书面答复并附佐证，对未销号事项列入跟踪监督计划，不代政府重定措施" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中询问突出未改事项：先核两项重点，其他列后续跟踪" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请民大安排整改审议：收齐报告和代表问题，依法等待讨论" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "替部门美化报告过审：掩盖未改事项，误导代表" }
        ]
      },

      /* ---- ⑪ 法检监主官：看程序与线索，不介入整改分配 ---- */
      'M@legal': { affair: 'service',
        phase: 6, size: 1.5, source: 'people',
        urgency: 1, priority: 2, decay: 1,
        title: '督查材料里夹着一条反映，边界要先划清',
        body: '督查反馈材料转到本机关，其中一条反映{dept}在整改中动了账目手续。你这边看的是程序是否完备、有没有需要移送的线索；整改怎么安排，是政府和主管部门的事，不能越过去。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "核查程序问题并移送线索：按职责核查程序性共性问题，有线索的依规移送并书面建议完善内控，对整改安排不表态、不调处，全程留痕" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分离线索核查与制度建议：先按权限转办，内控问题后续研究" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "登记反映等待有权机关意见：保全账目线索，不越权处理整改" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权命令更改账目：未依法核实就要求部门把账改回来" }
        ]
      },

      /* ---- ⑫ 民大常委会专职副：跟踪问效 ---- */
      'D@npc': { affair: 'service',
        phase: 6, size: 1.0, source: 'people',
        urgency: 0, priority: 1, decay: 1,
        title: '整改跟踪回访，{dept}报来的都是「已完成」',
        body: '常委会安排你牵头整改跟踪回访。{dept}报来的材料写得很齐，可几项「已完成」只有结论没有佐证，群众那边也有不同说法。回访核的是承诺有没有兑现，不是替承办单位写总结。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "抽核佐证与群众反馈监督整改：按承诺清单逐项对照，抽核佐证材料并走访当事人，缺证事项列清单要求限期书面说明，不代{dept}下结论" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中核查缺证事项：要求补充真实验收依据，其他后续回访" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请常委会确认跟踪范围：列缺证和争议，不代承办部门下结论" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "照部门报告编回访记录：不查真实效果，粉饰已完成" }
        ]
      },

      /* ---- 通用兜底：其余格位也看得到这同一轮督查 ---- */
      'C': { affair: 'clerical',
        phase: 1, size: 0.5, scope: 'internal', source: 'bureau',
        urgency: 0, priority: 0, decay: 1,
        title: '迎检台账有一处对不上，先核清楚',
        body: '{dept}的迎检台账在手上，有一处记录跟原始材料对不上，{days}内要交。核数归核数，定性得由上面定，把差在哪写清楚比替它找个说法要紧。',
        slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实台账与原件差异：逐项核对，把差异与疑点列成附表如实上报；将拟办意见报主管负责人审定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批提交可核记录：疑点单列，核实后补报，不改原始材料；将拟办意见报主管负责人审定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请核定差异说明：附原件和台账，待主管负责人审定；将拟办意见报主管负责人审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "改原件配合台账：篡改真实记录，掩盖不一致" }
        ]
      },
      'D': { affair: 'executive',
        phase: 4, size: 1.0, source: 'cross',
        urgency: 1, priority: 1, decay: 1,
        title: '督查问题认领单轮到你，{dept}催得急',
        body: '{dept}的督查问题认领单转到本岗，缺的是分管范围内的一段情况说明。认与不认都在职责里，但替别的口子认账、或把本岗责任推干净，就说不清了。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "据实认领本岗问题并提出整改：只就分管内容表态，存疑处附依据" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项认领已核实责任：待核部分列补核期限，其他岗位另按权限处理" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审查认领范围：提交职责和疑点，待有权负责人认定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权代他岗认领：为省会签把别家责任也签下，掩盖真实归属" }
        ]
      },
      'E': { affair: 'executive',
        phase: 5, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1,
        title: '整改几条线撞在一起，要你先把进度拢齐',
        body: '督查整改的几条线同时在跑，有的科室材料没齐，有的现场还没动静，汇总会开不起来。你负责日常调度：把节点、缺口和责任拢成一张表，能协调的当场协调，超出权限的如实报上去。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "协调整改堵点和统一时序：列统一进度表与时序节点，先解可协调的堵点，权限外的分歧原样上报并附可选方案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段调度齐备任务：已具条件先推进，争议事项单列报审" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请协调权限外缺口：提交台账和备选路径，等待有权负责人安排" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "虚标未动项目推进中：编造进度，粉饰整改" }
        ]
      },
      'M': { affair: 'executive',
        phase: 3, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1,
        title: '本机关整改方案要定，{days}内报出',
        body: '督查反馈的问题清单齐了，整改方案要在{days}内定下来。报出去就是承诺，每次督查都照着对账；不能把没谈妥的责任划分留给下面。',
        slots: { days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "定责定验收形成整改方案：在本级权限内定方案，写明责任分工、时限与验收标准，需上级支持的如实上报" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小首批整改承诺：具备条件先改，资源缺口列明分期目标" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请机关审议责任分工：提交争议和需求，待集体意见后报送" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "淡化争议赶报方案：把责任改模糊，掩盖未谈妥的事实" }
        ]
      },
      'P': { affair: 'executive',
        phase: 2, size: 1.5, source: 'cross',
        urgency: 0, priority: 2, decay: 1,
        title: '督查整改的方向性意见要出',
        body: '本级要就这轮督查整改出个方向说法。管的是方向与大局，不代替问责、不插手个案；把必须清零的底线、可以分类施策的边界列出来，交有关方面依程序办理即可。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "形成整改清零与分类施策方向：形成方向性意见交政府按程序办理，明确不指定具体措施、不代替问责、不干预个案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批明确治理重点：要求政府先治突出风险，其他问题按条件论证" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请集体审议分类整改：收齐思路和待解决事项，等方向意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权指定个案处理：把方向把关变成代有权部门决定具体结果" }
        ]
      }

    }
  }

  ], 'xsys');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
