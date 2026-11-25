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
          { tier: 'great', mods: {}, text: '按登记要素先到现场核一遍，拍照留证，再错时回拨并短信留联系方式，把核实经过写进接件记录' },
          { tier: 'good', mods: {}, text: '再打两遍电话并留言，先登记「待联系」' },
          { tier: 'pass', mods: {}, text: '按件面信息直接转科室办理' },
          { tier: 'poor', mods: {}, text: '电话没人接就当反映不实，先挂起来' }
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
          { tier: 'great', mods: {}, text: '退回补整改记录，承诺时限改成与承办人核过的日期并注明前提，答复稿留一版修改底稿' },
          { tier: 'good', mods: {}, text: '让科员把两处改实了再报' },
          { tier: 'pass', mods: {}, text: '先报出去，备注「以现场核实为准」' },
          { tier: 'poor', mods: {}, text: '把「责令整改」改成「正在研究」，显得在办' }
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
          { tier: 'great', mods: {}, text: '定人定时：熟现场的先核事实，熟政策的定处理口径，答复稿交叉核一遍，办理经过全程记录备查' },
          { tier: 'good', mods: {}, text: '先派熟现场的去看，答复稿随后补' },
          { tier: 'pass', mods: {}, text: '照上一件同类投诉的口径套一份' },
          { tier: 'poor', mods: {}, text: '先给投诉人打个电话安抚，实际往后拖' }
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
          { tier: 'great', mods: {}, text: '按职责依据当场定牵头科室，配合事项写成清单，办理时限重新起算并留痕，事后就推诿情形提醒两个科室' },
          { tier: 'good', mods: {}, text: '把两个科室叫到一起，当面定下牵头' },
          { tier: 'pass', mods: {}, text: '先指定一家接，责任回头再理' },
          { tier: 'poor', mods: {}, text: '让两家电报风格各写一段，报局里定夺' }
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
          { tier: 'great', mods: {}, text: '定一版「事实、处理、后续」三段式：如实说明已做的与没做到的，给出补救措施与时限，语气平实不推诿，签发存档' },
          { tier: 'good', mods: {}, text: '按实情版改一稿，疏漏部分措辞放缓' },
          { tier: 'pass', mods: {}, text: '按程序版发，附一句「将持续跟进」' },
          { tier: 'poor', mods: {}, text: '两版各取一半，看着周全实则没答' }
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
          { tier: 'great', mods: {}, text: '按职责文件摆清归属，交叉地带定一家牵头、一家配合，会商纪要报本级政府备案，并要求牵头方限期答复投诉人' },
          { tier: 'good', mods: {}, text: '召集两家对一次，先定牵头再说' },
          { tier: 'pass', mods: {}, text: '让两家先自行协商，谈拢了备案' },
          { tier: 'poor', mods: {}, text: '谁先接的件谁办，别的不管' }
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
          { tier: 'great', mods: {}, text: '逐项过账：查实问题定死整改时限与责任单位，需协调的指定牵头，答复口径如实并附后续安排，注明回访与公开节点' },
          { tier: 'good', mods: {}, text: '先签能改的，难的附条件签发' },
          { tier: 'pass', mods: {}, text: '按部门会签意见汇总签发' },
          { tier: 'poor', mods: {}, text: '把「查证属实」改成「部分属实」再签' }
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
          { tier: 'great', mods: {}, text: '列「督办要求 / 办理事项」两张清单，定统一答复出口与时序节点，分歧原样记录上报，不代任何一方定性' },
          { tier: 'good', mods: {}, text: '约三个口子碰一次头，定共同节点' },
          { tier: 'pass', mods: {}, text: '先催{dept}的进度，口径后补' },
          { tier: 'poor', mods: {}, text: '让部门按每份批示各写一版答复' }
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
          { tier: 'great', mods: {}, text: '形成方向性意见：明确「同类问题专项治理、立行立改事项清零」，要求政府按程序列方案并向民大报告，不指定个案处理、不代替问责' },
          { tier: 'good', mods: {}, text: '要求政府先报一份同类问题梳理再议' },
          { tier: 'pass', mods: {}, text: '原则上同意专项，具体让政府把握' },
          { tier: 'poor', mods: {}, text: '挑件最热闹的批示一下，其余不提' }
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
          { tier: 'great', mods: {}, text: '把历年答复与现状逐条对照设问，要求书面说明未兑现部分的原因与时限，列入跟踪监督，不代政府重定措施' },
          { tier: 'good', mods: {}, text: '就未兑现的两三项组织询问' },
          { tier: 'pass', mods: {}, text: '听一次办理汇报，先过' },
          { tier: 'poor', mods: {}, text: '替{dept}把答复改成代表爱听的' }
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
          { tier: 'great', mods: {}, text: '把办事程序问题与利益输送线索分列，线索部分依规移送并书面告知投诉人去向，程序部分转主管部门督办，全程留痕' },
          { tier: 'good', mods: {}, text: '线索先登记初核，程序问题转出去' },
          { tier: 'pass', mods: {}, text: '整体转有权机关，附「请核」' },
          { tier: 'poor', mods: {}, text: '直接找{dept}那名当事人对质' }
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
          { tier: 'great', mods: {}, text: '随机抽访投诉人并对照承诺清单，不满意的与回潮的列清单要求限期书面说明，不代{dept}下结论' },
          { tier: 'good', mods: {}, text: '把不满意件退回{dept}重办并要说明' },
          { tier: 'pass', mods: {}, text: '材料齐整就先过，有反映再查' },
          { tier: 'poor', mods: {}, text: '把回访记录按「均满意」口径写' }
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
          { tier: 'great', mods: {}, text: '先核现场与原始记录，把要素补全并列疑点清单上报' },
          { tier: 'good', mods: {}, text: '联系投诉人补细节，先登记在办' },
          { tier: 'pass', mods: {}, text: '按件面信息先转承办口子' },
          { tier: 'poor', mods: {}, text: '要素不全先搁着，等想起来再说' }
        ]
      },
      'D': { affair: 'executive',
        phase: 4, size: 1.0, scope: 'external', source: 'people',
        urgency: 1, priority: 1, decay: 1,
        title: '投诉办理会签轮到你，{dept}催得急',
        body: '{dept}的投诉办理单转到本岗，缺的是分管范围内的一段核实意见。签与不签都在职责里，但替别的口子定性、或把本岗责任摘干净，就说不清了。',
        slots: { dept: { kind: 'dept' } },
        opts: [
          { tier: 'great', mods: {}, text: '只就本分管范围出具核实意见，属实部分认账并附处理打算，不属实的说明依据，不替别的口子表态' },
          { tier: 'good', mods: {}, text: '附条件签，注明待核事项' },
          { tier: 'pass', mods: {}, text: '先签，让{dept}后面补材料' },
          { tier: 'poor', mods: {}, text: '把责任都推给承办科室省事' }
        ]
      },
      'E': { affair: 'executive',
        phase: 5, size: 1.5, scope: 'external', source: 'people',
        urgency: 1, priority: 2, decay: 1,
        title: '几件投诉挤在一起，要你先把进度拢齐',
        body: '近期投诉集中，几件的办理时限撞在同一天，有的科室材料没齐，有的现场还没去。你负责日常调度：把节点、缺口和责任拢成一张表，能协调的当场协调，超出权限的如实报上去。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, text: '列统一进度表与时序节点，先办时限紧、影响大的，权限外的分歧原样上报并附可选方案' },
          { tier: 'good', mods: {}, text: '召集承办口子对一次，定办理顺序' },
          { tier: 'pass', mods: {}, text: '按各口子自报进度直接汇总' },
          { tier: 'poor', mods: {}, text: '把快超期的几件先标成「基本办结」' }
        ]
      },
      'M': { affair: 'executive',
        phase: 3, size: 1.5, scope: 'external', source: 'people',
        urgency: 1, priority: 2, decay: 1,
        title: '重点投诉的答复要定稿，{days}内报出',
        body: '几件重点投诉的办理情况要汇总定稿。答出去就是本机关的口径，群众看得见、上级也看得见；不能把没核实的写成已办结，也不能把该认的疏漏藏起来。',
        slots: { days: { kind: 'days' } },
        opts: [
          { tier: 'great', mods: {}, text: '逐件核事实与承诺，如实定稿，写明已办、在办与后续时限，超权限事项如实注明' },
          { tier: 'good', mods: {}, text: '原则通过，要求存疑件补核后再报' },
          { tier: 'pass', mods: {}, text: '按承办口子上报的口径汇总签发' },
          { tier: 'poor', mods: {}, text: '把没办完的几件一并写成办结' }
        ]
      },
      'P': { affair: 'executive',
        phase: 2, size: 1.5, scope: 'external', source: 'people',
        urgency: 0, priority: 2, decay: 1,
        title: '群众诉求的方向性意见要出',
        body: '本级要就近期集中的群众诉求出个方向说法。管的是方向与大局，不代替问责、不插手个案；把必须立行立改的底线、需要专项治理的边界列出来，交有关方面依程序办理即可。',
        slots: {},
        opts: [
          { tier: 'great', mods: {}, text: '形成方向性意见交政府按程序办理，明确不指定个案处理、不代替问责、不干预具体办理' },
          { tier: 'good', mods: {}, text: '要求先报诉求分类梳理再出书面意见' },
          { tier: 'pass', mods: {}, text: '口头提个原则，具体由下面把握' },
          { tier: 'poor', mods: {}, text: '顺带把某个具体投诉的处理也定了' }
        ]
      }

    }
  }

  ], 'xsys');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
