/* ============================================================================
 * L5-content/lines/gov-inner.js —— 政府综合·部门内务（scope: 'internal'）
 * ----------------------------------------------------------------------------
 * 与 gov.js 的区别：
 *   gov.js        跨部门的大事（土地指标、几亿元的项目、问责名单）—— 一个科员
 *                 一年也碰不上几回，那是 C 角色位在「大链条」上的切片。
 *   gov-inner.js  **部门自己的事**：文件、会、报表、公章、接待、值班、档案、
 *                 分工、作风。这才是科员/乡镇干部 80% 的工作量。
 *
 * 口径：
 *   · scope:'internal' → 结算时面板 Δ 只按 15% 计、政绩恒为 0（内务不产生政绩）
 *   · size 一律 0.5（内务没有大事件）
 *   · 主要影响：绩效档位（办得好不好）、口碑、僚属、健康
 *   · 涉腐/越权在内务里也存在（盖章收好处、把亲属安排进值班表），但概率低
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ======================= C 科员／经办：手上过的活 ======================= */

    /* --- C4 审批执行 --- */
    {
      id: 'gov.C4.c', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '会议纪要改到第三稿，明天就要发',
      /* 施事视角（用户 2026-11-18）：主官是「定盘子、审签」，不是亲笔拟稿的人。
       * 正文让办公室拟稿、主任副主任改，选项统一是「你定盘子让人…」——
       * 主官拍板、经办落笔，各角色都能自洽。 */
      body: '上午的会开到十二点半，{subject}的几条意见领导当场拍了。办公室把纪要拟了出来，主任改了一遍，副主任又添了两处，现在两个版本的措辞对不上，明天一早要发到各单位，等你定盘子。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '两版并排逐条对，拿不准的问主持会议的领导定，定稿送主任核签' },
        { tier: 'good', mods: {}, text: '拿两版逐条对一遍，拿不准的打电话问清再定稿' },
        { tier: 'pass', mods: {}, text: '按后一版改，把前一版多出来的两条留着当附注' },
        { tier: 'poor', mods: {}, text: '以前一版为准，反正主任先改的' }
      ]
    },
    {
      id: 'gov.C4.d', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '报表里的数对不上，催报的电话已经打了两遍',
      body: '{dept}报上来的{subject}数据，和你手上另一份差了不少。对方说就是这个数，让你照报；上头要的截止时间是今天下班前。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把两边的口径都调出来核对，差异写清楚一并报' },
        { tier: 'good', mods: {}, text: '让{dept}把原始表和口径说明发来，核过一遍再填' },
        { tier: 'pass', mods: {}, text: '按{dept}报的数填，备注「数据由报送单位提供」' },
        { tier: 'poor', mods: {}, text: '挑个看着合理的数填上，先把表交了' }
      ]
    },
    {
      id: 'gov.C4.e', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '起草{subject}的通知，各部门都在等这个文',
      body: '这份通知要在{dept}之间流转，谁先办、谁配合、什么时候交，都得写死。主任只说「把责任写清楚」，剩下你自己拿。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '先跟{dept}对过职责边界，主办、配合、时限逐条写死，附联系人和反馈口' },
        { tier: 'good', mods: {}, text: '逐条写明主办与配合单位、时限和交账方式' },
        { tier: 'pass', mods: {}, text: '按往年模板改一改，责任单位照着上次的填' },
        { tier: 'poor', mods: {}, text: '写「各相关单位按职责分工抓好落实」' }
      ]
    },

    /* --- C5 要素与资金配置（内务里的钱和物）--- */
    {
      id: 'gov.C5.c', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '{subunit}来人要盖章，材料还缺一页',
      body: '{subunit}的一名同志拿着{subject}的材料来盖公章，说领导已经口头同意，就是签字页还在补。人在门口等着，说车在外面，下午就要送到市里。',
      slots: { subject: { kind: 'word' }, subunit: { kind: 'subunit' } },
      opts: [
        { tier: 'great', mods: {}, text: '先电话跟领导核清范围，让对方当场把签字页送来，补齐再盖、登记用印' },
        { tier: 'good', mods: {}, text: '把缺的页列个单子，让他补了签字再来，先电话跟领导确认' },
        { tier: 'pass', mods: {}, text: '先盖，让对方明天把签字页补过来' },
        { tier: 'poor', mods: { overreach: 1 }, text: '反正领导同意了，先盖上，签不签字后面再说' }
      ]
    },
    {
      id: 'gov.C5.d', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '办公用品和打印纸见底了，报销单压了一摞',
      body: '科室的纸墨、值班被褥、档案盒都要补，{amount}的报销单在财务那边压了三周。大家都来找你，说再不管就自己买了。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按科室列清单合并集中采购，到财务把压着的单据逐笔对账，问清卡在哪' },
        { tier: 'good', mods: {}, text: '按季列出清单，走集中采购，把压在财务的单子一并催' },
        { tier: 'pass', mods: {}, text: '先垫钱买最急的几样，回头一起报' },
        { tier: 'poor', mods: {}, text: '让各科室自己想办法，反正不是我这一个屋的事' }
      ]
    },
    {
      id: 'gov.C5.e', affair: 'executive', phase: 5, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { corrupt: true },
      title: '上级来检查，接待标准和用车怎么安排',
      body: '{dept}来检查{subject}，四个人，两天。接待标准、住宿、用车、陪同人员，主任让你先拟个方案。有人说「不能太寒酸」，也有人说「现在查得紧」。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '严格按标准拟，把工作安排做实，不搞额外接待' },
        { tier: 'good', mods: {}, text: '按标准拟方案，住宿就近、用车从简，陪同按对口科室定人' },
        { tier: 'pass', mods: {}, text: '按标准来，住宿就近安排，陪同按对口科室' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '悄悄提高一档，账走别的名目' }
      ]
    },

    /* --- C7 结果回写（台账、档案、信息报送）--- */
    {
      id: 'gov.C7.c', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '去年的文件还没归档，检查要看台账',
      body: '{subject}这一年的文件、会议记录、批示件散在各个抽屉里。督查组下周要看归档情况，要求「一件一号、有据可查」。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按文号一件一号重排编目录，缺失的逐件找经办人签字补记' },
        { tier: 'good', mods: {}, text: '按文号重排、补目录，缺的找经办人签字补记' },
        { tier: 'pass', mods: {}, text: '先按现在的顺序装盒，编个简单目录应付检查' },
        { tier: 'poor', mods: {}, text: '把几份要紧的找出来，其他先锁柜子里' }
      ]
    },
    {
      id: 'gov.C7.d', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '市里要一篇{subject}的经验做法，署名是单位',
      body: '市里要报一篇可复制推广的做法，篇幅要求一千五，月底截稿。手上的材料只有两份报表和一次座谈记录，写实了没亮点，写虚了没人信。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '挑一个真做成的点写深，数据、办法、效果都摆出来' },
        { tier: 'good', mods: {}, text: '从报表和座谈记录里挑出做成的事，按做法、效果写清，不硬编亮点' },
        { tier: 'pass', mods: {}, text: '按三段式写：做法、成效、下一步' },
        { tier: 'poor', mods: {}, text: '把去年的稿子换个标题和数字交上去' }
      ]
    },
    {
      id: 'gov.C7.e', affair: 'service', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '群众来电转到你这儿，要求三天内答复',
      body: '热线转来一件{subject}的投诉，署名电话都有，要求三天内答复。事情本身不大，但对方情绪不小，说已经打过三次了。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '当天回电问清诉求，能办的约人办，办不了的把承办人和时限说给来电人' },
        { tier: 'good', mods: {}, text: '先打电话问清楚诉求，能办的当天定，办不了的说明白' },
        { tier: 'pass', mods: {}, text: '按规定格式答复，转{dept}核实后回复' },
        { tier: 'poor', mods: {}, text: '按模板回一句「已转有关部门处理」' }
      ]
    },

    /* --- C1 动议酝酿（内务：往上报什么）--- */
    {
      id: 'gov.C1.c', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '值班表排不下去，几个人都说不方便',
      body: '下个月的{subject}值班表在你手上。两个老同志要带孙子，一个年轻人说要考试，节假日那几天谁都不想顶。主任只说「排出来我签」。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐个问清难处，节假日按人次摊开，自己顶最紧的班，排完当面念一遍' },
        { tier: 'good', mods: {}, attr: { sub: 1 }, text: '先把难处摊开，按人次轮流顶，自己多排一班' },
        { tier: 'pass', mods: {}, text: '按上个月的顺序往下轮，谁有意见让找主任' },
        { tier: 'poor', mods: {}, text: '把节假日全排给新来的，反正他们不好说什么' }
      ]
    },
    {
      id: 'gov.C1.d', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '领导两个会撞在一起，让你想办法',
      body: '周三上午{subject}的会和市里的视频会撞了，两个都要主要领导出席。领导的秘书只丢下一句「你安排」。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '先问清两个会的实质议程，能请假的请假、能委托的委托' },
        { tier: 'good', mods: {}, text: '两个会的议程都问一遍，先请分管副职代一个，再报领导定' },
        { tier: 'pass', mods: {}, text: '一个现场一个视频，让分管副职去另一个' },
        { tier: 'poor', mods: {}, text: '两边都报「领导出席」，到时候再说' }
      ]
    },

    /* ======================= D 分管副职：科室内部 ======================= */
    {
      id: 'gov.D4.c', affair: 'clerical', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '科里两个人互相推，{subject}的活没人接',
      body: '一份{subject}的材料在两个科室之间转了三趟，谁都说「不归我们」。你分管这块，两边都把情况汇报到你这里，语气都不太好。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '照职责清单当场划界、定主办和配合人，散会前把分工写进纪要发两家' },
        { tier: 'good', mods: {}, text: '把两个科长叫到一块，当场把边界划清、责任定人' },
        { tier: 'pass', mods: {}, text: '先指定一家牵头，另一家配合，事后补个纪要' },
        { tier: 'poor', mods: {}, text: '让写材料的科员先拼一稿，谁也别吵' }
      ]
    },
    {
      id: 'gov.D5.c', affair: 'executive', line: 'gov', phase: 5, roles: ['C', 'D', 'E', 'M', 'P'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      /* 变体族（升官差异）：同一件经费差额，科员编明细、分管砍排场定口径、主官定口径并担责。 */
      variants: {
        'C': { affair: 'executive', phase: 5, size: 0.5,
          title: '科里的经费只够一半，{subject}还要不要办',
          body: '年度经费剩下{amount}，{subject}按原计划要花两倍。下面的人说这事去年就答应基层了，不办要挨骂；财务说超了就得走特批。',
          slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
          opts: [
            { tier: 'great', mods: {}, text: '把原计划明细与现有经费逐项对照，排场项与核心项分开列，差额与测算依据做成附表报上去' },
            { tier: 'good', mods: {}, text: '砍掉排场部分，把核心动作办成，差额走特批' },
            { tier: 'pass', mods: {}, text: '缩小规模，按能花的钱办一半' },
            { tier: 'poor', mods: {}, text: '先答应下面，钱的事拖到明年再说' }
          ]
        },
        'D': { affair: 'executive', phase: 5, size: 0.5,
          title: '科里的经费只够一半，{subject}还要不要办',
          body: '年度经费剩下{amount}，{subject}按原计划要花两倍。下面的人说这事去年就答应基层了，不办要挨骂；财务说超了就得走特批。',
          slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
          opts: [
            { tier: 'great', mods: {}, text: '排场项全砍掉，只留核心动作，按现有经费编明细，差额如实报特批' },
            { tier: 'good', mods: {}, text: '砍掉排场部分，把核心动作办成，差额走特批' },
            { tier: 'pass', mods: {}, text: '缩小规模，按能花的钱办一半' },
            { tier: 'poor', mods: {}, text: '先答应下面，钱的事拖到明年再说' }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 0.5,
          title: '科里的经费只够一半，{subject}还要不要办',
          body: '年度经费剩下{amount}，{subject}按原计划要花两倍。下面的人说这事去年就答应基层了，不办要挨骂；财务说超了就得走特批。',
          slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
          opts: [
            { tier: 'great', mods: {}, text: '把经费缺口与特批路径算清，先砍排场保核心，需要协调的口子列出来报主官定' },
            { tier: 'good', mods: {}, text: '砍掉排场部分，把核心动作办成，差额走特批' },
            { tier: 'pass', mods: {}, text: '缩小规模，按能花的钱办一半' },
            { tier: 'poor', mods: {}, text: '先答应下面，钱的事拖到明年再说' }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 0.5,
          title: '科里的经费只够一半，{subject}还要不要办',
          body: '年度经费剩下{amount}，{subject}按原计划要花两倍。下面的人说这事去年就答应基层了，不办要挨骂；财务说超了就得走特批。',
          slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
          opts: [
            { tier: 'great', mods: {}, text: '定口径并担责：按「保核心、砍排场、差额报批」的原则定方案，经费和责任写进纪要' },
            { tier: 'good', mods: {}, text: '砍掉排场部分，把核心动作办成，差额走特批' },
            { tier: 'pass', mods: {}, text: '缩小规模，按能花的钱办一半' },
            { tier: 'poor', mods: {}, text: '先答应下面，钱的事拖到明年再说' }
          ]
        },
        'P': { affair: 'executive', phase: 3, size: 0.5,
          title: '科里的经费只够一半，{subject}还要不要办',
          body: '年度经费剩下{amount}，{subject}按原计划要花两倍。下面的人说这事去年就答应基层了，不办要挨骂；财务说超了就得走特批。',
          slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
          opts: [
            { tier: 'great', mods: {}, text: '把财政资金使用效益作为方向性意见提出，要求压减排场、保障既定承诺，不直接批钱' },
            { tier: 'good', mods: {}, text: '砍掉排场部分，把核心动作办成，差额走特批' },
            { tier: 'pass', mods: {}, text: '缩小规模，按能花的钱办一半' },
            { tier: 'poor', mods: {}, text: '先答应下面，钱的事拖到明年再说' }
          ]
        }
      }
    },
    {
      id: 'gov.D6.c', affair: 'executive', phase: 6, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '科里有人迟到早退，别人开始有意见',
      body: '{subject}这段时间老不在位，说是家里有事，也没请假。其他人开始议论，有人直接问你「是不是有的人可以不来」。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '私下问清缘由，该补假的按程序补，科务会重申考勤并记进考核' },
        { tier: 'good', mods: {}, text: '私下问清情况，该给假的给假，该说的规矩说清' },
        { tier: 'pass', mods: {}, text: '科务会上不点名提一句纪律，先看效果' },
        { tier: 'poor', mods: {}, text: '不管，反正不影响交活' }
      ]
    },
    {
      id: 'gov.D1.c', affair: 'executive', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '分管这块明年的计划怎么报，{subject}要不要列进去',
      body: '办公室收明年的工作计划，要求「有目标、有举措、有量化」。{subject}这事今年没做成，列进去怕又交不了账，不列又显得没想法。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '只列能落地的，把{subject}拆成分步推进的实事，每步定人定时限' },
        { tier: 'good', mods: {}, text: '只列真能落地的，把没做成的改成小步推进的目标' },
        { tier: 'pass', mods: {}, text: '照去年的框架写，把数调一调' },
        { tier: 'poor', mods: {}, text: '多列几条好看的，明年再说明年的话' }
      ]
    },
    {
      id: 'gov.D2.c', affair: 'executive', phase: 2, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: true },
      title: '内部审批卡在{subject}这一环，下面催着要说法',
      body: '一叠材料在你这里等签。按流程该先过法制那边，但那边说「这次不用」，你签了就等于认了。下面的人一天来问三趟。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '问清法制为何不审，要书面意见；拿不到就退回补审，程序不补不签' },
        { tier: 'good', mods: {}, text: '要么补法制意见，要么让法制出个书面「无需」的说明' },
        { tier: 'pass', mods: {}, text: '让经办写个情况说明附在后面，再签' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先签了，程序上的事以后补' }
      ]
    },

    /* ======================= E 常务副职：单位内部运转 ======================= */
    {
      id: 'gov.E2.c', affair: 'deliberative', phase: 2, roles: ['E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '单位内部流程要改，{subject}这一步到底谁审',
      body: '现在的流程是多头审、层层签，一个{subject}的件要走七个环节。科室提意见要求简化，但每个环节背后都有一位领导。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把各环节的依据和责任人列清，按谁负责谁签重排，上会定后就发新流程' },
        { tier: 'good', mods: {}, text: '把环节按「谁负责谁签」重排，能合并的合并，上会定' },
        { tier: 'pass', mods: {}, text: '先减两个重复环节，剩下的以后再说' },
        { tier: 'poor', mods: {}, text: '照旧，别动别人的权' }
      ]
    },
    {
      id: 'gov.E3.c', affair: 'executive', phase: 3, roles: ['E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '内部协调会开成僵局，{subject}两个科室都不让',
      body: '会开了两个小时，一个科室说人手不够，一个说职责不在自己。{subject}的事今天不定，下周就交不了账。你主持这场会。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '当场定牵头与配合、定时限，会议纪要当天发' },
        { tier: 'good', mods: {}, text: '会上把两家职责摆出来，先定牵头和时限，人手问题会后单独协调' },
        { tier: 'pass', mods: {}, text: '先定个牵头单位，人手问题会后协调' },
        { tier: 'poor', mods: {}, text: '让两家各自写个意见报上来，下次再议' }
      ]
    },
    {
      id: 'gov.E5.c', affair: 'executive', phase: 5, roles: ['E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '单位内部要添{subject}，预算内还是走专项',
      body: '机关要添置{subject}，{amount}左右。走预算内要等下一年，走专项要报项目，还可能被审计问「为什么不是日常经费」。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '算清{subject}的配置底数，走预算内分年度添置，必要性写成材料备审计' },
        { tier: 'good', mods: {}, text: '按实际需要分年度走预算内，先解决最急的' },
        { tier: 'pass', mods: {}, text: '走专项报项目，把必要性写足' },
        { tier: 'poor', mods: { overreach: 1 }, text: '拆成几笔小额，避开审批门槛' }
      ]
    },
    {
      id: 'gov.E7.c', affair: 'executive', phase: 7, roles: ['E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '年度总结要报，{subject}这块写不出亮点',
      body: '办公室催年度总结，{subject}这块今年按部就班，没有能写的成绩。主任说「总得有三条亮点」，让你先把这块拟出来。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '翻出{subject}的台账，挑真做成的写实、数据照台账，写不出的不硬凑' },
        { tier: 'good', mods: {}, text: '把做成的几件小事写实，用数据说话，不硬凑亮点' },
        { tier: 'pass', mods: {}, text: '按「举措—成效—经验」三段写，数字照台账' },
        { tier: 'poor', mods: {}, text: '把去年的总结改改标题和数字' }
      ]
    },

    /* ======================= M 政府正职：机关内部 ======================= */
    {
      id: 'gov.M3.c', affair: 'deliberative', phase: 3, roles: ['M'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '组委会会议题排不下，{subject}要不要上会',
      body: '这次组委会会已经排了五项，{subject}是临时提出来的。有人说「不着急，下个月」，也有人说「拖不得」。议题表今天要定。',
      slots: { subject: { kind: 'word', words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案'] , words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']} },
      opts: [
        { tier: 'great', mods: {}, text: '按紧急和风险排一遍，{subject}该上就上、其余顺延并通知提报单位' },
        { tier: 'good', mods: {}, text: '按紧急与风险排序，把{subject}先议，其他顺延' },
        { tier: 'pass', mods: {}, text: '加进去，压缩其他议题的汇报时间' },
        { tier: 'poor', mods: {}, text: '先不上，让提的人再准备准备' }
      ]
    },
    {
      id: 'gov.M5.c', affair: 'executive', phase: 5, roles: ['M'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { corrupt: true },
      title: '机关内部人事调整，{subject}这个位置空着',
      body: '一个科室负责人的位置空了三个月，三个人选各有各的说法：一个资历够但年龄偏大，一个能干但争议多，一个是外面调进来的。',
      slots: { subject: { kind: 'word', words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案'] } },
      opts: [
        { tier: 'great', mods: {}, text: '先定岗位职责和条件，交组织部门按程序考察比选，全程留痕' },
        { tier: 'good', mods: {}, text: '按岗位需要定标准，让组织部门走程序考察' },
        { tier: 'pass', mods: {}, text: '先让资历够的那位主持工作，观察一段' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '先安排自己熟的人顶上，程序后面补' }
      ]
    },
    {
      id: 'gov.M6.c', affair: 'supervisory', phase: 6, roles: ['M'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '机关作风督查通报下来了，{subject}被点了名',
      body: '上级作风督查通报里，{subject}被点了两处：一是值班不在位，二是文件流转慢。通报要各单位对照整改，要求一周内报结果。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '查实到人、到环节，该批评的批评到位，整改清单定人定时限按期报' },
        { tier: 'good', mods: {}, text: '把两处都查实到人，该批评的批评，整改清单报上去' },
        { tier: 'pass', mods: {}, text: '开个会强调一遍，报一份整改情况' },
        { tier: 'poor', mods: {}, text: '解释成「个别现象」，报个说明' }
      ]
    },
    {
      id: 'gov.M3.d', affair: 'executive', phase: 3, roles: ['M'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '{subunit}的考核结果排在末位',
      body: '年度考核里{subunit}排在末位，该单位负责人来找你，说指标定得不合理，还提到「有人打了招呼」。考核结果下周要公示。',
      slots: { subunit: { kind: 'subunit' } },
      opts: [
        { tier: 'great', mods: {}, text: '扣分项逐条摆出来跟该单位负责人当面核，对得上照公示，说情的报纪检' },
        { tier: 'good', mods: {}, text: '让考核组把扣分项逐条摆出来，对得上就公示' },
        { tier: 'pass', mods: {}, text: '公示照发，同时约谈该单位负责人' },
        { tier: 'poor', mods: { overreach: 1 }, text: '把排名调一调，别让人太难堪' }
      ]
    },

    /* ======================= P 委员会中央主席：班子内部 ======================= */
    {
      id: 'gov.P2.c', affair: 'deliberative', phase: 2, roles: ['P'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '常委会议题把关：{subject}的材料还不成熟',
      body: '{subject}要上常委会，材料昨天才送来，只有两页，关键数据没有，风险也没提。提报单位说「先上会定个方向」。',
      slots: { subject: { kind: 'word', words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案'] , words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']}, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '退回补齐数据、风险和备选方案，要害问题先跟{dept}过一遍再上' },
        { tier: 'good', mods: {}, text: '退回补材料，把数据、风险、备选方案都摆出来再上' },
        { tier: 'pass', mods: {}, text: '上会但只定方向，具体方案下次再议' },
        { tier: 'poor', mods: {}, text: '照上，会上再说' }
      ]
    },
    {
      id: 'gov.P3.c', affair: 'deliberative', phase: 3, roles: ['P'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '班子会上两种意见相持，{subject}要你拍板',
      body: '一种意见是快办，先干起来再说；一种意见是先算清账，别留后患。两边都有道理，会议记录上都要写「主持会议并讲话」。',
      slots: { subject: { kind: 'word', words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定下原则、时限和不超过的底线，具体交给专班' },
        { tier: 'good', mods: {}, text: '先定方向、给个时限，把算清账的要求写进纪要，具体办法下次再议' },
        { tier: 'pass', mods: {}, text: '按多数意见定，把少数意见记进纪要' },
        { tier: 'poor', mods: {}, text: '先不定，让两家再各自论证一轮' }
      ]
    },
    {
      id: 'gov.P6.c', affair: 'executive', phase: 6, roles: ['P'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '班子成员{subject}的事被反映上来，要不要谈',
      body: '有反映说班子成员{subject}在分管领域有些做法不太妥当，没有实据，但不止一个人提。按规矩，这类反映要有个处置。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '反映按程序移交纪检，自己先谈一次把话讲透，谈话记录在案并跟踪' },
        { tier: 'good', mods: {}, text: '按程序移交纪检，同时自己先谈一次提醒' },
        { tier: 'pass', mods: {}, text: '先个别谈话提醒，看后续表现' },
        { tier: 'poor', mods: {}, text: '压下来，班子内部的事不上纲上线' }
      ]
    }

  ], 'gov');

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
