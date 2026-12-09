/* ============================================================================
 * L5-content/lines/theme-daily-complaint.js —— 主题族 ⑤「一件群众投诉」
 * ----------------------------------------------------------------------------
 * 用户 2026-11-14 三要求：同一事务（群众投诉）在不同级别、不同位置、
 * 不同角色下，方式、内容、影响都不同。
 *   科员(C@gov.staff) 接件核实 → 科室负责人(D@gov.inner) 核答复稿 →
 *   科长(C@gov.inner) 排办理 → 分管副局长(D@gov.dept) 断推诿 →
 *   局长(M@gov.dept) 定答复 → 政府分管副(D@gov.head) 定牵头 →
 *   政府主官(M@gov.head) 签重点件 → 委员会(P@party) 定方向 →
 *   民大(M@npc) 并代表建议 → 法检监(M@legal) 看违法线索。
 * 挂 xsys 线（对所有条线开放）；完全架空命名，只用职能通名。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

  {
    id: 'xsys.R1.a', affair: 'service', line: 'xsys', phase: 3, size: 1.5,
    cluster: 'livelihood', source: 'people', urgency: 1, priority: 1, decay: 2,
    scope: 'external', flags: {},
    crossAll: true,   /* variants 按四方系统口各出视角，天然通用（用户 2026-11-25 裁定） */
    theme: {
      key: 'complaint', name: '一件群众投诉',
      stages: ['接件核实', '核答复稿', '排办理', '断推诿', '定答复', '签重点件', '回访问效']
    },

    variants: {

      /* ---- ① 科员：接件、联系投诉人、记要素 ---- */
      'C@gov.staff': { affair: 'clerical',
        phase: 1, size: 0.5, scope: 'external', source: 'people',
        urgency: 0, priority: 0, decay: 1,
        title: '一件投诉转到你手上，投诉人的电话打不通',
        body: '群众反映{dept}附近的一处问题，件子转到你手上登记。投诉人留的电话打了两遍没人接，地址写得也含糊。办理时限从签收起算，{days}内要有进展——是补个书面记录，还是再想办法联系上人，先得把事实要素固定下来。',
        slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实现场并补全投诉要素：按登记要素先到现场核一遍，拍照留证，再错时回拨并短信留联系方式，把核实经过写进接件记录；将拟办意见报主管负责人审定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟联系投诉人补充要素后核现场：错时回拨和留言，联系后再核现场，保留办理进度；将拟办意见报主管负责人审定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "拟登记待核件报请转办：如实标注地址电话缺项，待主管负责人确定去向；将拟办意见报主管负责人审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "凭失联认定反映不实：未核事实就挂起，拒绝办理" }
        ]
      },

      /* ---- ② 科室负责人：核答复稿，能退回不能许诺 ---- */
      'D@gov.inner': { affair: 'clerical',
        phase: 4, size: 1.0, scope: 'external', source: 'people',
        urgency: 1, priority: 1, decay: 1,
        title: '科室拟的投诉答复稿，有两处站不住',
        body: '科员把{dept}本科室的答复稿拟好了，{days}内要报出去。一处写「已责令整改」但没有整改记录，一处承诺「月底前完成」可时限没跟承办人核过。你能退回改稿，但对群众的承诺一旦发出去就收不回。',
        slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "补足事实依据后审核答复：核实整改记录和可兑现时限，保留修改底稿" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项答复已核实内容：未核承诺列在办进度，核实后另出书面答复" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "退回答复稿补证：列明整改记录和时限缺口，待补齐再签" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "改措辞伪装持续办理：实际未研究却写正在研究，掩盖空承诺" }
        ]
      },

      /* ---- ③ 科长：排本科室办理的分工与时限 ---- */
      'C@gov.inner': { affair: 'executive',
        phase: 5, size: 1.0, scope: 'external', source: 'people',
        urgency: 1, priority: 1, decay: 1,
        title: '本科室来了件急投诉，{days}内要给说法',
        body: '一件投诉指名反映{dept}本科室管的事，还附了照片。人手就这几个：有人熟悉现场，有人熟悉政策，答复稿也得有人主笔。科长能定的是分工和口径，办结时限摆在那儿。',
        slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "明确分工核事实定答复：按岗位能力分派核查和政策任务，交叉核稿留痕" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "安排现场核查与分批答复：先解决可核实事项，其余按限期补充答复" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请主管领导审定口径：整理照片与政策疑点，等待授权后答复" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "安抚拖延代替实际办理：打电话敷衍，实际不安排人员办理" }
        ]
      },

      /* ---- ④ 分管副局长：断推诿、定责任 ---- */
      'D@gov.dept': { affair: 'executive',
        phase: 4, size: 1.5, scope: 'external', source: 'people',
        urgency: 1, priority: 1, decay: 1,
        title: '一件投诉两个科室都不接，得你断一断',
        body: '{dept}一件投诉在两个科室之间转了三圈：一个说归另一个管，另一个说政策依据在头一个。件子有办理时限，再转下去就要超期。分管口子内的事，谁牵头、谁配合，得在你这一关定下来。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "按职责定牵头并限期办理：明确配合清单，办理期限从原签收起计算，不因转办重置" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拆分核查任务共同办理：各科室核职责内事实，牵头统一答复，不延误原期限" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请局里裁定职责争议：保留原办理时限，提交两方依据待审" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "编拼两段材料卸责：不明确牵头也不核实，交局里代替本岗协调" }
        ]
      },

      /* ---- ⑤ 局长：定本机关答复口径 ---- */
      'M@gov.dept': { affair: 'executive',
        phase: 3, size: 1.5, scope: 'external', source: 'people',
        urgency: 1, priority: 2, decay: 1,
        title: '这件投诉的答复口径，要你把关定稿',
        /* 2026-11-20：{dept} 原抽外部部门名，配「本机关的口径」自相矛盾
         * （公安局长给县民政局的投诉定答复）。此档语义是本机关被投诉事项，
         * 去掉部门槽写死为本机关口径。 */
        body: '一件多次投诉的事项要出正式答复，承办科室拟了两版：一版只答程序，安全但群众看了更来火；一版答了实情，可要承认前期办理有疏漏。答复一出去就是本机关的口径，再被问就得认。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "据实签发补救答复：定一版「事实、处理、后续」三段式：如实说明已做的与没做到的，给出补救措施与时限，语气平实不推诿，签发存档" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项承认问题并分期补救：保留真实事实，无争议事项先办，复杂事项写明条件" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请机关会议审定答复：提交两稿差异和查实疏漏，等待意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "拼接含糊表述回避问题：两版各取一半，刻意不答实际诉求" }
        ]
      },

      /* ---- ⑥ 政府分管副：跨部门推诿，定牵头不代裁 ---- */
      'D@gov.head': { affair: 'deliberative',
        phase: 5, size: 1.5, scope: 'external', source: 'people',
        urgency: 1, priority: 1, decay: 1,
        title: '一件投诉{dept}说管不了，另一家说轮不到它管',
        body: '群众把同一件事投到了{dept}和另一个部门，两边都往回推。职责划分有文件，可交叉地带谁也说不清。你定的是牵头与衔接，不能替主官重新划职责，更不能让件子烂在半路。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "依据职责明确牵头衔接：按职责文件摆清归属，交叉地带定一家牵头、一家配合，会商纪要报本级政府备案，并要求牵头方限期答复投诉人" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拆分部门核查任务：各家处理法定职责内事项，由牵头单位归并答复" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请主官协调职责交叉：提交文件依据与争议，未授权不重划职责" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "按先接件推责：无视法定职责，把全部问题压给最早接件单位" }
        ]
      },

      /* ---- ⑦ 政府主官：签重点件、负总责 ---- */
      'M@gov.head': { affair: 'executive',
        phase: 3, size: 2.0, scope: 'external', source: 'people',
        urgency: 1, priority: 2, decay: 2,
        title: '一件挂了号的投诉要签批，几处硬骨头绕不过',
        body: '一件被上级转办挂号的群众投诉摆到案头：反映的问题查证属实，但整改要动几家单位的利益，答复还要对外公开。多数事项部门能办，剩下几项涉及资金与职责调整，绕不过去。签了字，本级政府就要对结果负责。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "查实问题逐项安排整改和回访：逐项过账：查实问题定死整改时限与责任单位，需协调的指定牵头，答复口径如实并附后续安排，注明回访与公开节点" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期签发整改安排：先改已明确事项，资金职责调整另按程序报审" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请政府会议研究重大缺口：提交查实问题及资源争议，等待集体结论" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "篡改查实结论降责：把属实写成部分属实，掩盖应当整改的问题" }
        ]
      },

      /* ---- ⑧ 委员会专职副：民意转办协调 ---- */
      'D@party': { affair: 'clerical',
        phase: 2, size: 1.5, scope: 'external', source: 'people',
        urgency: 0, priority: 1, decay: 1,
        title: '同一件投诉三个口子都在办，要你去拢一拢',
        body: '一件群众投诉，{dept}在办，信访口子在督，本级那边还转来一份批示。三个口子节奏不一，部门来回写材料。你负责把督办节点、材料口径、答复出口统一下来，别让部门在几套要求之间空转。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "协调统一答复出口和节点：列「督办要求 / 办理事项」两张清单，定统一答复出口与时序节点，分歧原样记录上报，不代任何一方定性" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开行政答复与督办进度：共享事实底稿，各按职责办理，不重复改稿" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请明确三方协调分歧：提交批示和办理进度，等待有权机关意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "要求多写互相冲突答复：为迎合各口子，放任事实口径各说各话" }
        ]
      },

      /* ---- ⑨ 委员会正职：群众诉求的方向意见 ---- */
      'P@party': { affair: 'service',
        phase: 2, size: 2.0, scope: 'external', source: 'people',
        urgency: 0, priority: 2, decay: 1,
        title: '投诉反映的不是一件事，本级要议一议方向',
        body: '这阵子同类投诉接连不断，单办哪一件都治不了根。本级要议的是方向：是就件办件，还是把同类问题列成专项；哪些必须立行立改，哪些受条件限制要分期。你不批具体方案，但方向不定，下面就会一直打地鼠。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "提出同类投诉专项治理方向：形成方向性意见：明确「同类问题专项治理、立行立改事项清零」，要求政府按程序列方案并向民大报告，不指定个案处理、不代替问责" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择重点类别先行治理：要求政府核清突出问题先办，其他类别分期研究" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请集体研究诉求分类：要求提交底数和条件，待形成方向意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "选择热门个案偏私干预：只盯能露脸的一件，其他同类诉求不理" }
        ]
      },

      /* ---- ⑩ 民大主官：代表建议与投诉合流 ---- */
      'M@npc': { affair: 'service',
        phase: 6, size: 1.5, scope: 'external', source: 'people',
        urgency: 0, priority: 2, decay: 1,
        title: '代表建议和群众投诉说的是同一件事',
        body: '本级民大收到的代表建议与转来的群众投诉指向同一个问题：{dept}管的那片区域，反映多年没解决。审议不是替政府办案，问的是办理依据、历年答复兑现了多少，答复要能对上账。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "对照历年承诺开展跟踪监督：把历年答复与现状逐条对照设问，要求书面说明未兑现部分的原因与时限，列入跟踪监督，不代政府重定措施" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中询问未兑现重点：先查两三项核心承诺，其他纳入后续监督" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请民大安排审议：汇总代表建议和政府材料，等待依法讨论" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "替部门美化答复：把未兑现承诺改成代表爱听的说法" }
        ]
      },

      /* ---- ⑪ 法检监主官：投诉里的违法线索边界 ---- */
      'M@legal': { affair: 'service',
        phase: 6, size: 1.5, scope: 'external', source: 'people',
        urgency: 1, priority: 2, decay: 1,
        title: '投诉件里夹着一条线索，边界要先划清',
        body: '一件群众投诉转到本机关，里面除了办事拖沓，还提到{dept}有人收了好处放行。你这边看的是程序问题与职务违法线索；具体怎么处理，该移送的移送，该主管部门办的办，不能越过去。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "分列程序问题和利益输送线索：把办事程序问题与利益输送线索分列，线索部分依规移送并书面告知投诉人去向，程序部分转主管部门督办，全程留痕" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "核查职务违法线索另转程序问题：按权限登记并报审，普通办理问题转主管部门" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "登记后移交有权机关：保全原始材料，说明事项去向等待处理" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权私下对质：未经授权找涉案人探口风，泄露待核线索" }
        ]
      },

      /* ---- ⑫ 民大常委会专职副：回访问效 ---- */
      'D@npc': { affair: 'service',
        phase: 6, size: 1.0, scope: 'external', source: 'people',
        urgency: 0, priority: 1, decay: 1,
        title: '投诉办理回访，{dept}报的是「已办结」',
        body: '常委会安排你牵头投诉办理回访。{dept}报来的都是「已办结」，可随机抽的几位投诉人说不满意，有的问题回潮了。回访核的是承诺有没有兑现，不是替承办单位写总结。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "抽访并对照承诺核查办结：随机抽访投诉人并对照承诺清单，不满意的与回潮的列清单要求限期书面说明，不代{dept}下结论" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中跟踪回潮事项：先要求部门说明不满意和反弹原因，其他后续核查" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请常委会确定回访清单：完整记录争议，等待依法监督安排" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "编写均满意记录：不顾群众反映，替部门粉饰办理结果" }
        ]
      },

      /* ---- 通用兜底：其余格位也看得到这同一件投诉 ---- */
      'C': { affair: 'clerical',
        phase: 1, size: 0.5, scope: 'external', source: 'people',
        urgency: 0, priority: 0, decay: 1,
        title: '一件投诉登记要素不全，先核清楚',
        body: '一件群众投诉转到手上，反映{dept}的问题，可时间地点都含糊，{days}内要有办理进展。核事实归核事实，定性得由上面定，先把要素记全比急着回复要紧。',
        slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实现场与记录补全要素：先核现场与原始记录，把要素补全并列疑点清单上报；将拟办意见报主管负责人审定" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟联系投诉人限定核查范围：先补时间地点，再按线索逐项核实；将拟办意见报主管负责人审定" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "拟登记后报请转有权科室：标明缺失要素，待主管负责人确定；将拟办意见报主管负责人审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "借要素不全搁置诉求：不联系也不核查，放任办理超期" }
        ]
      },
      'D': { affair: 'executive',
        phase: 4, size: 1.0, scope: 'external', source: 'people',
        urgency: 1, priority: 1, decay: 1,
        title: '投诉办理会签轮到你，{dept}催得急',
        body: '{dept}的投诉办理单转到本岗，缺的是分管范围内的一段核实意见。签与不签都在职责里，但替别的口子定性、或把本岗责任摘干净，就说不清了。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "据实出具本岗核实意见：只就本分管范围出具核实意见，属实部分认账并附处理打算，不属实的说明依据，不替别的口子表态" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项认可已确认内容：存疑部分列补核期限，避免整体作未核实承诺" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "退回待核材料补正：注明本岗缺项，待核实后再签" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "推卸本岗把关责任：把全部问题归给承办科室，自己不认账" }
        ]
      },
      'E': { affair: 'executive',
        phase: 5, size: 1.5, scope: 'external', source: 'people',
        urgency: 1, priority: 2, decay: 1,
        title: '几件投诉挤在一起，要你先把进度拢齐',
        body: '近期投诉集中，几件的办理时限撞在同一天，有的科室材料没齐，有的现场还没去。你负责日常调度：把节点、缺口和责任拢成一张表，能协调的当场协调，超出权限的如实报上去。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "按时限和影响协调办理顺序：列统一进度表与时序节点，先办时限紧、影响大的，权限外的分歧原样上报并附可选方案" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批调度投诉核查：先落实现场能解决事项，材料争议单独报审" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "报请协调资源缺口：列时限冲突和各岗任务，等待有权负责人安排" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "虚标快超期件基本办结：实际未处理却提前改状态" }
        ]
      },
      'M': { affair: 'executive',
        phase: 3, size: 1.5, scope: 'external', source: 'people',
        urgency: 1, priority: 2, decay: 1,
        title: '重点投诉的答复要定稿，{days}内报出',
        body: '几件重点投诉的办理情况要汇总定稿。答出去就是本机关的口径，群众看得见、上级也看得见；不能把没核实的写成已办结，也不能把该认的疏漏藏起来。',
        slots: { days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "核实事实承诺后据实签发：逐件核事实与承诺，如实定稿，写明已办、在办与后续时限，超权限事项如实注明" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批签发已核实答复：存疑件补核后另报，不把未办写办结" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请机关审议争议答复：如实标在办与未核问题，等待审定" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "把未办件全部写办结：以汇总签字掩盖欠办" }
        ]
      },
      'P': { affair: 'executive',
        phase: 2, size: 1.5, scope: 'external', source: 'people',
        urgency: 0, priority: 2, decay: 1,
        title: '群众诉求的方向性意见要出',
        body: '本级要就近期集中的群众诉求出个方向说法。管的是方向与大局，不代替问责、不插手个案；把必须立行立改的底线、需要专项治理的边界列出来，交有关方面依程序办理即可。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, decide: 'accomplish', text: "提出专项治理和立改方向：形成方向性意见交政府按程序办理，明确不指定个案处理、不代替问责、不干预具体办理" },
          { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择重点诉求类别先治：要求政府分批论证推进，保留其他类别处理安排" },
          { tier: 'pass', mods: {}, decide: 'procedural', text: "提请集体研究诉求分类：汇总需清零和分期事项，待方向意见" },
          { tier: 'poor', mods: {}, decide: 'improper', text: "越权决定具体投诉结果：代承办机关定个案，干预正常办理" }
        ]
      }

    }
  }

  ], 'xsys');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
