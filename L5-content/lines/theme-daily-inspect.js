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
          { tier: 'great', mods: {}, text: '把断档的两项如实标注「记录缺失」，复印件注明来源与经办人，列一张缺口清单随底数一并交上去' },
          { tier: 'good', mods: {}, text: '先交现有材料，缺口口头向科长报告' },
          { tier: 'pass', mods: {}, text: '把相近年份的记录挪来补位，先凑齐再说' },
          { tier: 'poor', mods: {}, text: '让隔壁科室帮忙代签几页，把台账做厚' }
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
          { tier: 'great', mods: {}, text: '退回补验收材料，会议记录按实际到场重誊并注明差异原因，形成一页核对记录再上报' },
          { tier: 'good', mods: {}, text: '让科员把两处补齐后再报' },
          { tier: 'pass', mods: {}, text: '先报上去，备注「两处在核」' },
          { tier: 'poor', mods: {}, text: '让科员把「已完成」三个字改得再像一点' }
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
          { tier: 'great', mods: {}, text: '列迎检清单：缺口材料定人定时补齐，现场与台账一一对应，情况说明由最清楚的人主笔，答不上来的问题统一记下来向上请示' },
          { tier: 'good', mods: {}, text: '先补台账，现场和说明分工到人' },
          { tier: 'pass', mods: {}, text: '按上回检查的老底子照搬一遍' },
          { tier: 'poor', mods: {}, text: '把亮眼的部分摆出来，其余先藏着' }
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
          { tier: 'great', mods: {}, text: '开一次分管口子碰头会，三问题逐一定责任科室、整改措施与销号时限，跨科室的明确牵头，历史遗留的单独说明并报局里' },
          { tier: 'good', mods: {}, text: '口子内的问题当场定掉，跨科室的开会再定' },
          { tier: 'pass', mods: {}, text: '先让科室自己认领，认不下来再说' },
          { tier: 'poor', mods: {}, text: '自查报告里把三个问题写成两个' }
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
          { tier: 'great', mods: {}, text: '按「立行立改、限期整改、需上级支持」分三类列方案，每项写明责任人、时限与验收标准，需协调的事项如实注明' },
          { tier: 'good', mods: {}, text: '能改的先改，难的附上困难说明' },
          { tier: 'pass', mods: {}, text: '照上级反馈逐条抄成整改措施' },
          { tier: 'poor', mods: {}, text: '方案写得漂漂亮亮，改不改看下次检查' }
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
          { tier: 'great', mods: {}, text: '按文件依据摆清主责与配合责任，牵头单位按职责定死，衔接事项列会商清单，意见报本级政府分管会议确认' },
          { tier: 'good', mods: {}, text: '召集两家对一次口径，能定的先定' },
          { tier: 'pass', mods: {}, text: '让两家先自行协商，谈拢了备案' },
          { tier: 'poor', mods: {}, text: '各打五十大板，责任各写一半了事' }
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
          { tier: 'great', mods: {}, text: '逐项过账：能立即整改的定死时限，需资源的明确渠道，跨部门的指定牵头与配合，总账注明督查回访节点，本级政府负总责' },
          { tier: 'good', mods: {}, text: '先签易改的，硬骨头单列一页附条件签' },
          { tier: 'pass', mods: {}, text: '按部门上报的意见汇总签发' },
          { tier: 'poor', mods: {}, text: '把难啃的几项措辞改模糊再签' }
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
          { tier: 'great', mods: {}, text: '列「督办要求 / 业务办理」两张清单，定统一汇报节点与材料模板，分歧原样记录上报，不代任何一方问责' },
          { tier: 'good', mods: {}, text: '约两家碰一次头，定下共同节点' },
          { tier: 'pass', mods: {}, text: '先催政府的进度，政治性表述后补' },
          { tier: 'poor', mods: {}, text: '让{dept}两套材料都做，谁也不得罪' }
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
          { tier: 'great', mods: {}, text: '形成方向性意见：明确「同类问题一并治、硬问题必须清零」，要求政府按程序制定方案并向民大报告，不指定具体措施、不代替问责' },
          { tier: 'good', mods: {}, text: '要求政府先报一份分类整改思路再议' },
          { tier: 'pass', mods: {}, text: '原则上同意，具体让政府把握' },
          { tier: 'poor', mods: {}, text: '点名某个科室，要求限期写出检讨' }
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
          { tier: 'great', mods: {}, text: '围绕承诺事项逐条设问，要求书面答复并附佐证，对未销号事项列入跟踪监督计划，不代政府重定措施' },
          { tier: 'good', mods: {}, text: '就反映最集中的两项组织询问' },
          { tier: 'pass', mods: {}, text: '听一次汇报，先过' },
          { tier: 'poor', mods: {}, text: '替{dept}把报告改得好看再通过' }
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
          { tier: 'great', mods: {}, text: '按职责核查程序性共性问题，有线索的依规移送并书面建议完善内控，对整改安排不表态、不调处，全程留痕' },
          { tier: 'good', mods: {}, text: '登记后转有权机关，附一句「请核程序」' },
          { tier: 'pass', mods: {}, text: '等政府自查结果再说' },
          { tier: 'poor', mods: {}, text: '直接要求{dept}把那笔账改回来' }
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
          { tier: 'great', mods: {}, text: '按承诺清单逐项对照，抽核佐证材料并走访当事人，缺证事项列清单要求限期书面说明，不代{dept}下结论' },
          { tier: 'good', mods: {}, text: '要求{dept}补佐证，再核一遍' },
          { tier: 'pass', mods: {}, text: '材料齐整就先过，有反映再查' },
          { tier: 'poor', mods: {}, text: '把回访记录直接按报告口径写' }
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
          { tier: 'great', mods: {}, text: '逐项核对，把差异与疑点列成附表如实上报' },
          { tier: 'good', mods: {}, text: '把对不上的单独标注，先交其余' },
          { tier: 'pass', mods: {}, text: '按相近记录补个大概，先交' },
          { tier: 'poor', mods: {}, text: '把原始材料改得跟台账一致' }
        ]
      },
      'D': { affair: 'executive',
        phase: 4, size: 1.0, source: 'cross',
        urgency: 1, priority: 1, decay: 1,
        title: '督查问题认领单轮到你，{dept}催得急',
        body: '{dept}的督查问题认领单转到本岗，缺的是分管范围内的一段情况说明。认与不认都在职责里，但替别的口子认账、或把本岗责任推干净，就说不清了。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, text: '只就本分管范围出具意见，属实的认领并附整改打算，不属实的说明依据，不替别的口子表态' },
          { tier: 'good', mods: {}, text: '附条件认领，注明待核事项' },
          { tier: 'pass', mods: {}, text: '先签，让{dept}后面补材料' },
          { tier: 'poor', mods: {}, text: '把别家该认的也一并认了省事' }
        ]
      },
      'E': { affair: 'executive',
        phase: 5, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1,
        title: '整改几条线撞在一起，要你先把进度拢齐',
        body: '督查整改的几条线同时在跑，有的科室材料没齐，有的现场还没动静，汇总会开不起来。你负责日常调度：把节点、缺口和责任拢成一张表，能协调的当场协调，超出权限的如实报上去。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, text: '列统一进度表与时序节点，先解可协调的堵点，权限外的分歧原样上报并附可选方案' },
          { tier: 'good', mods: {}, text: '召集各家对一次进度，定个上报顺序' },
          { tier: 'pass', mods: {}, text: '按各口子自报进度直接汇总上报' },
          { tier: 'poor', mods: {}, text: '把没动静的几项标成「推进中」' }
        ]
      },
      'M': { affair: 'executive',
        phase: 3, size: 1.5, source: 'bureau',
        urgency: 1, priority: 2, decay: 1,
        title: '本机关整改方案要定，{days}内报出',
        body: '督查反馈的问题清单齐了，整改方案要在{days}内定下来。报出去就是承诺，每次督查都照着对账；不能把没谈妥的责任划分留给下面。',
        slots: { days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, text: '在本级权限内定方案，写明责任分工、时限与验收标准，需上级支持的如实上报' },
          { tier: 'good', mods: {}, text: '原则通过，要求缺口补说明后再报' },
          { tier: 'pass', mods: {}, text: '先定下来，细节由承办科室把握' },
          { tier: 'poor', mods: {}, text: '把有争议的几项措辞改模糊赶进度' }
        ]
      },
      'P': { affair: 'executive',
        phase: 2, size: 1.5, source: 'cross',
        urgency: 0, priority: 2, decay: 1,
        title: '督查整改的方向性意见要出',
        body: '本级要就这轮督查整改出个方向说法。管的是方向与大局，不代替问责、不插手个案；把必须清零的底线、可以分类施策的边界列出来，交有关方面依程序办理即可。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, text: '形成方向性意见交政府按程序办理，明确不指定具体措施、不代替问责、不干预个案' },
          { tier: 'good', mods: {}, text: '要求先报分类整改思路再出书面意见' },
          { tier: 'pass', mods: {}, text: '口头提个原则，具体由下面把握' },
          { tier: 'poor', mods: {}, text: '顺带把某个具体问题的处理也定了' }
        ]
      }

    }
  }

  ], 'xsys');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
