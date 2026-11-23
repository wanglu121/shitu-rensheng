/* ============================================================================
 * L5-content/lines/edu.js —— 条线「教育」（教育局/教育厅）
 * ----------------------------------------------------------------------------
 * 19 张外务（19 个合法格各 1 张，id 用 .a）＋ 6 张内务（scope:'internal'，id 用 .b）
 *   外务：学位摸底与划片、学籍与转学、校舍与设备、均衡监测报表、择校举报、
 *         食堂验收、公用经费分配、学生出事、教师招聘编制、学校选址、专项经费、
 *         督导整改、民办校审批、经费大盘、安全问责、学位三年计划、校长选任、中考组织。
 *   内务：年报催报、会场筹备、督导迎检、家长来访、科室分工、培训名额。
 *
 * 本线的味道：编制和学位永远不够，家长永远比文件快一步。
 * 每件事的实质都是「这块资源给谁、以什么标准给、出了事谁负责」。
 * 口径：模板不写结算数值；金额一律用 {amount} 占位，时限用 {days}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'edu',
    name: '教育',
    tier: '核心',
    depts: ['县教育局', '市教育局', '省教育厅'],
    clusters: ['livelihood', 'office_affairs', 'urban', 'statistics'],
    note: '教育口：学位、师资、学校建设、招生、双减、校园安全、教育经费'
  });

  ST.content.addTemplates([

    /* ======================= 外务 19 格 ======================= */

    /* --- C1 动议酝酿（科员：摸底、汇数、起草）--- */
    {
      id: 'edu.C1.a', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}片区适龄儿童摸底数报上来，比学位多出一截',
      body: '开学前的摸底刚汇总，{place}片区报上来的孩子比两所小学的学位多出一截。家长群里已经在传「要摇号」，几个家长直接找到办公室，问自家孩子到底能不能上。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按户籍和房产逐户核一遍，把空挂户剔出去，缺口连同分流预案一起报分管' },
        { tier: 'good', mods: {}, text: '把摸底表按小区拆开核对，多出的先登记，等划片方案定了再答复' },
        { tier: 'pass', mods: {}, text: '按学校报的数汇总报上去，末尾附一句「学位紧张」' },
        { tier: 'poor', mods: {}, text: '照去年的数报，家长来问就说等通知，别把话说死' }
      ]
    },

    /* --- C4 审批执行（科员：具体办结）--- */
    {
      id: 'edu.C4.a', affair: 'service', line: 'edu', phase: 4, roles: ['C', 'D', 'E', 'M', 'P'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 变体族（升官差异）：同一件转学受理，科员收材料催学籍、分管定口径、主官定口径并担责；
       * tier/mods/size/source/priority 与原件一致，结算零改动，仅 great 文案随职级变形。 */
      variants: {
        'C': { affair: 'service', phase: 4, size: 0.5,
          title: '家长拿着租房合同来办转学，学籍卡在对方学校不放',
          body: '孩子从外地转回来，家长在{place}租了房，材料交了三趟。对方学校说学籍要等期末才能转，家长站在窗口不走，说再拖孩子就落下半学期。',
          slots: { place: { kind: 'place' } },
          opts: [
            { tier: 'great', mods: {}, text: '先按随迁子女政策收下材料，给对方学校发函催学籍，让孩子先插班上课' },
            { tier: 'good', mods: {}, text: '把材料收齐出一张受理单，给对方学校定个回函时限' },
            { tier: 'pass', mods: {}, text: '让他按流程等，学籍转过来了再办入学手续' },
            { tier: 'poor', mods: {}, text: '说这事得原学校同意，让他自己回去催' }
          ]
        },
        'D': { affair: 'executive', phase: 4, size: 0.5,
          title: '家长拿着租房合同来办转学，学籍卡在对方学校不放',
          body: '孩子从外地转回来，家长在{place}租了房，材料交了三趟。对方学校说学籍要等期末才能转，家长站在窗口不走，说再拖孩子就落下半学期。',
          slots: { place: { kind: 'place' } },
          opts: [
            { tier: 'great', mods: {}, text: '把学籍政策与转学时限的口径定下来，函催对方学校限期回复，明确插班与补课的兜底安排' },
            { tier: 'good', mods: {}, text: '把材料收齐出一张受理单，给对方学校定个回函时限' },
            { tier: 'pass', mods: {}, text: '让他按流程等，学籍转过来了再办入学手续' },
            { tier: 'poor', mods: {}, text: '说这事得原学校同意，让他自己回去催' }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 0.5,
          title: '家长拿着租房合同来办转学，学籍卡在对方学校不放',
          body: '孩子从外地转回来，家长在{place}租了房，材料交了三趟。对方学校说学籍要等期末才能转，家长站在窗口不走，说再拖孩子就落下半学期。',
          slots: { place: { kind: 'place' } },
          opts: [
            { tier: 'great', mods: {}, text: '统筹学籍与学位两张表，先解决插班学位，再督办对方学校限期转出，时限内没回音的如实上报' },
            { tier: 'good', mods: {}, text: '把材料收齐出一张受理单，给对方学校定个回函时限' },
            { tier: 'pass', mods: {}, text: '让他按流程等，学籍转过来了再办入学手续' },
            { tier: 'poor', mods: {}, text: '说这事得原学校同意，让他自己回去催' }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 0.5,
          title: '家长拿着租房合同来办转学，学籍卡在对方学校不放',
          body: '孩子从外地转回来，家长在{place}租了房，材料交了三趟。对方学校说学籍要等期末才能转，家长站在窗口不走，说再拖孩子就落下半学期。',
          slots: { place: { kind: 'place' } },
          opts: [
            { tier: 'great', mods: {}, text: '定口径并担责：按随迁子女政策先收材料、限期函催，插班上课与后续学籍兜底一并写进办理意见' },
            { tier: 'good', mods: {}, text: '把材料收齐出一张受理单，给对方学校定个回函时限' },
            { tier: 'pass', mods: {}, text: '让他按流程等，学籍转过来了再办入学手续' },
            { tier: 'poor', mods: {}, text: '说这事得原学校同意，让他自己回去催' }
          ]
        },
        'P': { affair: 'supervisory', phase: 3, size: 0.5,
          title: '家长拿着租房合同来办转学，学籍卡在对方学校不放',
          body: '孩子从外地转回来，家长在{place}租了房，材料交了三趟。对方学校说学籍要等期末才能转，家长站在窗口不走，说再拖孩子就落下半学期。',
          slots: { place: { kind: 'place' } },
          opts: [
            { tier: 'great', mods: {}, text: '把随迁子女入学的政策边界与督导要点提到会上，要求依程序办理并跟踪落实情况，不替学校定个案' },
            { tier: 'good', mods: {}, text: '把材料收齐出一张受理单，给对方学校定个回函时限' },
            { tier: 'pass', mods: {}, text: '让他按流程等，学籍转过来了再办入学手续' },
            { tier: 'poor', mods: {}, text: '说这事得原学校同意，让他自己回去催' }
          ]
        }
      }
    },

    /* --- C5 要素与资金配置（科员：钱和物从手上过）--- */
    {
      id: 'edu.C5.a', affair: 'clerical', line: 'edu', phase: 5, roles: ['C', 'D', 'E', 'M', 'P'], size: 1, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 变体族（升官差异）：同一件设备清单汇总，科员并表核重、分管定分配口径、主官定口径并担责。 */
      variants: {
        'C': { affair: 'clerical', phase: 5, size: 1,
          title: '{project}的设备清单报上来，两所学校的单子几乎一样',
          body: '两所学校同时报实验室设备，清单逐条对得上，预算各算各的。{days}内要汇总报财政。学校说各报各的很正常，反正钱是分下来的。',
          slots: { project: { kind: 'project' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把两校清单并成一张表比对，重复的合并采购，省下的额度留给缺设备的学校' },
            { tier: 'good', mods: {}, text: '让两校各自说明用途，重复的先报先排，其余排队等下一批' },
            { tier: 'pass', mods: {}, text: '照两校报的汇总报上去，注明各自需求' },
            { tier: 'poor', mods: {}, text: '谁报得早就先给谁，重复不重复不管' }
          ]
        },
        'D': { affair: 'executive', phase: 5, size: 1,
          title: '{project}的设备清单报上来，两所学校的单子几乎一样',
          body: '两所学校同时报实验室设备，清单逐条对得上，预算各算各的。{days}内要汇总报财政。学校说各报各的很正常，反正钱是分下来的。',
          slots: { project: { kind: 'project' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把两校清单的差异项列清，按「重复合并、缺口优先」定一个分配口径，超出本级权限的报上去' },
            { tier: 'good', mods: {}, text: '让两校各自说明用途，重复的先报先排，其余排队等下一批' },
            { tier: 'pass', mods: {}, text: '照两校报的汇总报上去，注明各自需求' },
            { tier: 'poor', mods: {}, text: '谁报得早就先给谁，重复不重复不管' }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 1,
          title: '{project}的设备清单报上来，两所学校的单子几乎一样',
          body: '两所学校同时报实验室设备，清单逐条对得上，预算各算各的。{days}内要汇总报财政。学校说各报各的很正常，反正钱是分下来的。',
          slots: { project: { kind: 'project' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '并表核重复、按缺口排序，先锁定能合并采购的额度，差额与依据一并报财政，不私下许诺' },
            { tier: 'good', mods: {}, text: '让两校各自说明用途，重复的先报先排，其余排队等下一批' },
            { tier: 'pass', mods: {}, text: '照两校报的汇总报上去，注明各自需求' },
            { tier: 'poor', mods: {}, text: '谁报得早就先给谁，重复不重复不管' }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 1,
          title: '{project}的设备清单报上来，两所学校的单子几乎一样',
          body: '两所学校同时报实验室设备，清单逐条对得上，预算各算各的。{days}内要汇总报财政。学校说各报各的很正常，反正钱是分下来的。',
          slots: { project: { kind: 'project' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '定口径并担责：重复项合并、缺口校优先，节余额度用途与审批路径写进方案，责任落到人' },
            { tier: 'good', mods: {}, text: '让两校各自说明用途，重复的先报先排，其余排队等下一批' },
            { tier: 'pass', mods: {}, text: '照两校报的汇总报上去，注明各自需求' },
            { tier: 'poor', mods: {}, text: '谁报得早就先给谁，重复不重复不管' }
          ]
        },
        'P': { affair: 'executive', phase: 3, size: 1,
          title: '{project}的设备清单报上来，两所学校的单子几乎一样',
          body: '两所学校同时报实验室设备，清单逐条对得上，预算各算各的。{days}内要汇总报财政。学校说各报各的很正常，反正钱是分下来的。',
          slots: { project: { kind: 'project' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把财政资金使用的公平原则作为方向性意见提出，要求公开分配口径，不替部门核定具体数额' },
            { tier: 'good', mods: {}, text: '让两校各自说明用途，重复的先报先排，其余排队等下一批' },
            { tier: 'pass', mods: {}, text: '照两校报的汇总报上去，注明各自需求' },
            { tier: 'poor', mods: {}, text: '谁报得早就先给谁，重复不重复不管' }
          ]
        }
      }
    },

    /* --- C7 结果回写（科员：汇总、填报）--- */
    {
      id: 'edu.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '均衡监测的报表，几所学校的数一模一样',
      body: '生均面积、师生比、设备值，几所学校填的数连小数点后两位都相同。上级要按这个排名，{days}内报出去。校长在电话里说：都是照模板填的。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '挑差异最大的几项要学校拿原始台账和照片，对不上的退回重填再报' },
        { tier: 'good', mods: {}, text: '把明显雷同的表退回去，其余先报，附一份数据核对说明' },
        { tier: 'pass', mods: {}, text: '按学校报的数汇总，注明数据由学校提供' },
        { tier: 'poor', mods: {}, text: '反正年年这么填，照抄上去交差' }
      ]
    },

    /* --- D1 动议酝酿（分管：出方案）--- */
    {
      id: 'edu.D1.a', affair: 'service', phase: 1, roles: ['D'], size: 1, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '划片方案征求意见，{place}两个片区的家长都不干',
      body: '新方案把{place}东边几个小区划到另一所学校，路远了一截。两个片区的家长代表一前一后到局里，一个说我们得就近，一个说别把生源都塞给我们。{days}内要出正式方案。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '带着方案实地把两边走一遍，距离和班额摊开讲，改一版再征求一次' },
        { tier: 'good', mods: {}, text: '把两边意见都收下来，按学位和路距做个折中版本报上去' },
        { tier: 'pass', mods: {}, text: '按原方案报，把家长意见附在后面' },
        { tier: 'poor', mods: {}, text: '谁来都说方案还没定，先拖着不表态' }
      ]
    },

    /* --- D2 动议酝酿（分管：把事提上会）--- */
    {
      id: 'edu.D2.a', affair: 'service', phase: 2, roles: ['D'], size: 1, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '有人举报学校收择校费，家长群传得正凶',
      body: '举报信说某小学收钱收学生，附了张转账截图，看不清。学校否认，说是家长自愿捐资助学。群里已经传开，{days}内要给个说法。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '当天带人去查收费台账和入账凭证，每笔捐赠的去向核清楚，该退的当场退' },
        { tier: 'good', mods: {}, text: '让学校限期交齐收费和捐赠凭证，先停收，核完再定性' },
        { tier: 'pass', mods: {}, text: '把举报信转学校，要他们书面说明情况' },
        { tier: 'poor', mods: {}, text: '让学校自己去跟家长解释，别把事情闹大' }
      ]
    },

    /* --- D4 审批执行（分管：盯办结）--- */
    {
      id: 'edu.D4.a', affair: 'executive', phase: 4, roles: ['D'], size: 1, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '学校食堂改扩建验收，操作间比图纸少了一间',
      body: '验收时发现操作间少了一间，承包方说图纸后来改过，学校说没收到变更。开学就要用，{days}后学生就得在校吃饭。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把变更单和验收记录调出来对，缺的那间限期补建，先定一份临时供餐方案' },
        { tier: 'good', mods: {}, text: '让学校和承包方拿出变更依据，没依据的按合同整改，供餐另行安排' },
        { tier: 'pass', mods: {}, text: '先验收能用的部分，缺的挂账，写进整改通知' },
        { tier: 'poor', mods: {}, text: '签字验收，让学生在教室吃盒饭，等明年再说' }
      ]
    },

    /* --- D5 要素与资金配置（分管：分蛋糕）--- */
    {
      id: 'edu.D5.a', affair: 'deliberative', phase: 5, roles: ['D'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '公用经费的缺口要分到各校，谁都不肯少',
      body: '今年的公用经费{amount}，按生均标准算下来差一截。几所大学校说按人头必须给足，小规模学校说我们更需要。{days}内要出分配方案。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按生均加规模系数算一版底账，小规模学校单设保底，连测算表一起上会' },
        { tier: 'good', mods: {}, text: '先按生均标准切块，缺口部分向小规模学校倾斜，写明理由' },
        { tier: 'pass', mods: {}, text: '按各校上报的在校生数平均分，谁也别多说' },
        { tier: 'poor', mods: {}, text: '先给闹得凶的几所，剩下的年底再说' }
      ]
    },

    /* --- D6 监督问责（分管：处置）--- */
    {
      id: 'edu.D6.a', affair: 'service', phase: 6, roles: ['D'], size: 1, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}一所学校门口被家长堵了，说孩子出事学校有责任',
      body: '孩子前一天放学后没回家，出了事。家长认为学校没通知到位，带人堵在门口，视频已经传上网。学校说当天是准点放的学，班主任也打过电话没打通。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '当天到校把放学时间、通知记录、通话记录一笔笔摆出来，同时派人陪家长把后事办好' },
        { tier: 'good', mods: {}, text: '先把家长请进会议室，会同街道一起谈，把学校的处置过程讲清' },
        { tier: 'pass', mods: {}, text: '让学校出面接待，局里等他们的书面报告' },
        { tier: 'poor', mods: {}, text: '让学校自己扛，局里不出面，怕被拍进去' }
      ]
    },

    /* --- E2 动议酝酿（正科-处级：把方向提上去）--- */
    {
      id: 'edu.E2.a', affair: 'executive', phase: 2, roles: ['E'], size: 1.5, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '教师招聘的编制方案要报编办，{days}内定不下来就得等明年',
      body: '今年的缺口主要在音体美和乡村学校，编办只认「退一补一」的口径。{dept}说按这个口径招不满，乡村学校再缺一年就开不齐课。',
      slots: { days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把各校缺科教师的课表拉出来算实缺口，带着课表去编办谈，乡村岗位单列' },
        { tier: 'good', mods: {}, text: '按退一补一先报，把音体美和乡村缺口作为追加事项一并说明' },
        { tier: 'pass', mods: {}, text: '按编办口径报方案，缺的科让学校内部自己调剂' },
        { tier: 'poor', mods: {}, text: '先报上去再说，招不满是明年的事' }
      ]
    },

    /* --- E3 方案审议（正科-处级：拿方案上会）--- */
    {
      id: 'edu.E3.a', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '新建小学选址定在{place}，规划部门说地块要缩',
      body: '规划给的{place}地块比原方案小了一块，按这个规模装不下原定的班数。周边三个小区已经入住，孩子明年就得入学。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '带着班数和用地指标去规划部门现场核，要么调地块要么改规模，过渡方案一并定了' },
        { tier: 'good', mods: {}, text: '先按现有地块做一版紧凑方案，缺口班数报到市里争取二期' },
        { tier: 'pass', mods: {}, text: '等规划部门定，方案先不改' },
        { tier: 'poor', mods: {}, text: '先按大方案报上去，地的事以后再说' }
      ]
    },

    /* --- E5 要素与资金配置（正科-处级：定盘子）--- */
    {
      id: 'edu.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '教育专项经费下来了，各科室报的项目加起来超了一倍',
      body: '专项经费{amount}，基教、职教、教研各报各的项目，加起来翻了一倍。{days}内要定盘子，谁的项目上、谁的项目下，得有个说法。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按轻重缓急排一张表，每个项目的产出和验收标准写清，超出的当场砍掉' },
        { tier: 'good', mods: {}, text: '先保在建和验收在即的，其余按比例压减，压下去的一次说清' },
        { tier: 'pass', mods: {}, text: '按各科室报的顺序排，排到哪算哪' },
        { tier: 'poor', mods: {}, text: '平均分一分，谁也别得罪，项目做不做得成不管' }
      ]
    },

    /* --- E7 结果回写（正科-处级：整改与反馈）--- */
    {
      id: 'edu.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '督导评估的反馈回来一长串问题，整改报告下周要交',
      body: '反馈列了十几条：大班额、功能室被占、课后服务走过场。学校说都是老问题，改不动。{days}内要报整改方案。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '每条问题落到具体学校和责任人，定完成时限，能当场解决的当场销号' },
        { tier: 'good', mods: {}, text: '逐条写整改措施和时限，一时改不动的说明原因并报市里' },
        { tier: 'pass', mods: {}, text: '按条目写已整改和正在整改，按期报上去' },
        { tier: 'poor', mods: {}, text: '把反馈改写成整改成效，问题写成基本解决' }
      ]
    },

    /* --- M3 方案审议（主官：会上定）--- */
    {
      id: 'edu.M3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '局长办公会要定民办学校的审批，材料里少一份消防意见',
      body: '申办方是本地一家企业，办学场地是租的，消防意见还没出。申办方说已经找过消防，口头讲没问题。会上一半人说先批了再说。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '消防意见没到手就不上会表决，让申办方限期补齐，师资和场地硬条件逐项核' },
        { tier: 'good', mods: {}, text: '先原则通过，把消防意见作为发证前置条件写进会议纪要' },
        { tier: 'pass', mods: {}, text: '按程序暂缓，等材料齐了下次再议' },
        { tier: 'poor', mods: {}, text: '先批了，消防的事让申办方自己去跑' }
      ]
    },

    /* --- M5 要素与资金配置（主官：审议大盘）--- */
    {
      id: 'edu.M5.a', affair: 'deliberative', phase: 5, roles: ['M'], size: 2, cluster: 'statistics',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '明年教育经费的大盘子要上会，比去年紧',
      body: '财政给的盘子{amount}，比去年紧。基建、教师培训、信息化、课后服务都在伸手。会上要一次定下来，定完不再调。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先把人员和运转的刚性支出锁死，剩下的按项目产出排优先级，一次定清不留活口' },
        { tier: 'good', mods: {}, text: '保刚性、压一般，把可缓的项目单列出来，会上逐项过' },
        { tier: 'pass', mods: {}, text: '按各科室报的数切块，会上原则通过' },
        { tier: 'poor', mods: {}, text: '今年先按去年的比例分，具体项目明年再议' }
      ]
    },

    /* --- M6 监督问责（主官：定责）--- */
    {
      id: 'edu.M6.a', affair: 'service', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一所学校出了安全事件，会上要定校长的处理',
      body: '学生在校内受伤，家长闹到网上。调查组说学校值班和巡查记录都不全，校长承认制度挂在墙上没落实。会上有人主张先免职平息舆情。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按调查结论定责，该谁的写清楚，同时把全市学校的值班巡查制度拉一遍查' },
        { tier: 'good', mods: {}, text: '按调查结论给校长相应处理，整改要求一并下达' },
        { tier: 'pass', mods: {}, text: '让调查组出正式报告，会上按报告定' },
        { tier: 'poor', mods: {}, attr: { sub: -1 }, text: '先把校长免了把事情压下去，制度的事以后再说' }
      ]
    },

    /* --- M3 体系设计（主官：定评价体系）--- */
    {
      id: 'edu.M3.d', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '各校办学质量各说各话，该把评价体系建起来了',
      body: '不同学校报上来的质量口径各说各话，有的只看分数，有的只讲活动。上面要求建{subject}，指标怎么设、谁来评、结果怎么用，都要会上定下来，定完各校照着走。',
      slots: { subject: { kind: 'word', words: ['办学质量评价体系', '教育质量监测体系', '学校考核评价体系', '教育督导评估体系', '办学水平评价机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定评价指标体系：过程性指标与结果性指标结合，评价结果与经费、编制挂钩，形成完整闭环' },
        { tier: 'good', mods: {}, text: '先把核心指标和评价主体定下来，分步完善指标细节' },
        { tier: 'pass', mods: {}, text: '照上级指标转发到各校，让他们自己对照' },
        { tier: 'poor', mods: {}, text: '建个名义体系，指标写在纸上，实际还是各校各报' }
      ]
    },

    /* --- M5 体系运转（主官：均衡配置体系）--- */
    {
      id: 'edu.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '城乡学校差距越拉越大，均衡配置的机制要运转起来',
      body: '城里学校条件好、师资强，乡下学校留不住人，家长用脚投票。{subject}定了框架，但经费、师资、编制怎么往薄弱校流，运转起来没有着落，正职要盯这个机制。',
      slots: { subject: { kind: 'word', words: ['教育资源均衡配置体系', '城乡学校结对帮扶机制', '教师交流轮岗体系', '薄弱学校提升机制', '教育资源调配机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '把经费、师资、编制向薄弱校倾斜写死，结对帮扶和轮岗按年落实，年底看流动台账' },
        { tier: 'good', mods: {}, text: '先落实教师轮岗和结对帮扶，经费倾斜分步到位' },
        { tier: 'pass', mods: {}, text: '把框架发给各校，让他们自己提需求，汇总上去' },
        { tier: 'poor', mods: {}, text: '体系只写在文件里，实际配置还是按老办法' }
      ]
    },

    /* --- P2 动议酝酿（一把手：定调）--- */
    {
      id: 'edu.P2.a', affair: 'executive', phase: 2, roles: ['P'], size: 2, cluster: 'livelihood',
      source: 'key', urgency: 0, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '市里要定学位供给三年计划，{place}的缺口最大',
      body: '人口流入比预测的快，{place}几个片区的学位三年内都不够。规划、财政、编制三家各有各的难处，计划要一次报市政府。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '把缺口按片区按年拆成明细，缺多少班、几所学校、钱和人从哪来，一并报上去' },
        { tier: 'good', mods: {}, text: '先定三年总盘子，分年度列建设任务，缺口大的片区优先' },
        { tier: 'pass', mods: {}, text: '按教育局的口径报一版，其他部门的意见附在后面' },
        { tier: 'poor', mods: {}, text: '先报个大数，具体到哪年再说' }
      ]
    },

    /* --- P3 方案审议（一把手：拍板）--- */
    {
      id: 'edu.P3.a', affair: 'executive', phase: 3, roles: ['P'], size: 2, cluster: 'livelihood',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两所学校的校长要换，递话的电话已经打到办公室',
      body: '一所是城里的热点校，一所是乡村薄弱校。候选人有三个，其中一个是有来头的。组织程序要走，但定谁得你拍板。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按选任办法走民主推荐和考察，把三人的办学实绩摆出来，会上按程序定' },
        { tier: 'good', mods: {}, text: '先听考察组意见，热点校配强、薄弱校配能扎根的，报组织部备案' },
        { tier: 'pass', mods: {}, text: '按组织部门推荐的人选定，程序走完就报' },
        { tier: 'poor', mods: {}, text: '谁递话就定谁，另外两个给个说法打发' }
      ]
    },

    /* --- P6 监督问责（一把手：重大处置）--- */
    {
      id: 'edu.P6.a', affair: 'service', phase: 6, roles: ['P'], size: 2, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '中考考点出了状况，家长在网上追问，明天还有一场',
      body: '一个考点的听力设备中途出故障，几个考场受影响。家长要求重考或加分，舆情正在起。明天还有一场考试，考点要不要换得你定。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '当晚把受影响的考场和时段查清，按规程报上级考试机构定处置，明天考点设备全部换掉重测' },
        { tier: 'good', mods: {}, text: '先按规程逐级上报，明天考前把所有考点设备再测一遍' },
        { tier: 'pass', mods: {}, text: '让考点写情况说明，按上级答复执行' },
        { tier: 'poor', mods: {}, text: '先把消息压住，等考完再说' }
      ]
    },

    /* ======================= 内务 6 张 ======================= */

    {
      id: 'edu.C1.b', affair: 'executive', line: 'edu', phase: 1, roles: ['C', 'D', 'E', 'M', 'P'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 变体族（升官差异）：同一件年报催报，科员逐校催录、分管定催报口径、主官定底线并担责。 */
      variants: {
        'C': { affair: 'executive', phase: 1, size: 0.5,
          title: '教育统计年报明天关网，还有几所学校没交',
          body: '系统明天关网，几所学校的数还是空的。打电话过去，教导主任说正忙期末，让你再宽两天。关网前不补齐，今年的数就得拿旧数顶。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '挨个学校打电话，缺哪项点哪项，让教导处当场报数，你这边替他们录' },
            { tier: 'good', mods: {}, text: '把缺的学校列个单子报给分管，同时一家家催，能补多少补多少' },
            { tier: 'pass', mods: {}, text: '在群里再发一遍通知，注明关网时间' },
            { tier: 'poor', mods: {}, text: '先把能交的交上去，空着的留着，反正年年补报' }
          ]
        },
        'D': { affair: 'executive', phase: 1, size: 0.5,
          title: '教育统计年报明天关网，还有几所学校没交',
          body: '系统明天关网，几所学校的数还是空的。打电话过去，教导主任说正忙期末，让你再宽两天。关网前不补齐，今年的数就得拿旧数顶。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把关网倒排成时限表，按缺项轻重拟一份催报清单，超出权限的及时报分管，不替学校填数' },
            { tier: 'good', mods: {}, text: '把缺的学校列个单子报给分管，同时一家家催，能补多少补多少' },
            { tier: 'pass', mods: {}, text: '在群里再发一遍通知，注明关网时间' },
            { tier: 'poor', mods: {}, text: '先把能交的交上去，空着的留着，反正年年补报' }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 0.5,
          title: '教育统计年报明天关网，还有几所学校没交',
          body: '系统明天关网，几所学校的数还是空的。打电话过去，教导主任说正忙期末，让你再宽两天。关网前不补齐，今年的数就得拿旧数顶。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '拉一张按校缺项台账，先保关网节点，督促各校限时补报，录入口径统一后报上去' },
            { tier: 'good', mods: {}, text: '把缺的学校列个单子报给分管，同时一家家催，能补多少补多少' },
            { tier: 'pass', mods: {}, text: '在群里再发一遍通知，注明关网时间' },
            { tier: 'poor', mods: {}, text: '先把能交的交上去，空着的留着，反正年年补报' }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 0.5,
          title: '教育统计年报明天关网，还有几所学校没交',
          body: '系统明天关网，几所学校的数还是空的。打电话过去，教导主任说正忙期末，让你再宽两天。关网前不补齐，今年的数就得拿旧数顶。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '定口径并担责：明确不拿旧数顶替的底线，倒排关网前补报节点，缺项按实标注并说明原因' },
            { tier: 'good', mods: {}, text: '把缺的学校列个单子报给分管，同时一家家催，能补多少补多少' },
            { tier: 'pass', mods: {}, text: '在群里再发一遍通知，注明关网时间' },
            { tier: 'poor', mods: {}, text: '先把能交的交上去，空着的留着，反正年年补报' }
          ]
        },
        'P': { affair: 'executive', phase: 3, size: 0.5,
          title: '教育统计年报明天关网，还有几所学校没交',
          body: '系统明天关网，几所学校的数还是空的。打电话过去，教导主任说正忙期末，让你再宽两天。关网前不补齐，今年的数就得拿旧数顶。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把数据真实性与年报口径作为督导要点，要求按实补报、不得虚顶，跟踪整改不代替学校填表' },
            { tier: 'good', mods: {}, text: '把缺的学校列个单子报给分管，同时一家家催，能补多少补多少' },
            { tier: 'pass', mods: {}, text: '在群里再发一遍通知，注明关网时间' },
            { tier: 'poor', mods: {}, text: '先把能交的交上去，空着的留着，反正年年补报' }
          ]
        }
      }
    },
    {
      id: 'edu.C4.b', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '全市教育工作会后天开，{place}的会场还没定下来',
      body: '会议通知已经发了，会场原定在{place}的一所学校，学校说礼堂在维修，用不了。参会的有各校校长和分管县长，座位、材料、话筒都得重排。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '当天跑两个备选会场，量座位、试话筒，定下来就把座次和材料清单重排一遍' },
        { tier: 'good', mods: {}, text: '先定局机关会议室，按人数排座次，材料提前一天送到' },
        { tier: 'pass', mods: {}, text: '让学校修好再用，通知参会人员改半天' },
        { tier: 'poor', mods: {}, text: '会照开，挤一挤，话筒不够就让大家大声点' }
      ]
    },
    {
      id: 'edu.D4.b', affair: 'service', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '家长来局里反映孩子被同学欺负，坐在接待室不走',
      body: '孩子在学校被同学推倒磕破了头，家长说学校只让班主任道了个歉。学校说已经处理过了。家长要求见分管领导，今天不给说法就不走。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '当天把双方家长和学校叫到一起，把经过和处置摆清，定下后续跟进的人' },
        { tier: 'good', mods: {}, text: '先听家长说完，记下诉求转学校限期答复，约定回访时间' },
        { tier: 'pass', mods: {}, text: '按接访登记转学校处理，让家长回去等答复' },
        { tier: 'poor', mods: {}, text: '让家长去找学校，说局里不管具体的事' }
      ]
    },
    {
      id: 'edu.D5.b', affair: 'executive', phase: 5, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '分管科室的老同志退了，他那摊活没人接',
      body: '学籍、资助、民办校年检三摊活都在他手上，台账只有他自己看得懂。两个科长都说不缺人，但谁都不接。下周要定分工。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把三摊活按流程拆开，谁接哪摊当场写清，留一个月让他带人过一遍' },
        { tier: 'good', mods: {}, text: '指定一个科先接，年检那摊明确到人，年底再理顺' },
        { tier: 'pass', mods: {}, text: '让两个科长自己商量，商量好了报你' },
        { tier: 'poor', mods: {}, text: '先挂在他名下，人走了再慢慢分' }
      ]
    },
    {
      id: 'edu.E5.b', affair: 'executive', phase: 5, roles: ['E'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '省里的督导组下周来，迎检材料要你牵头',
      body: '要的是一整套：近三年台账、整改报告、现场点位。各科室交上来的材料装订和口径都不一样，{days}内要合到一起。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按督导要点列一张清单，缺什么点谁补，两天合一次稿，现场点位提前走一遍' },
        { tier: 'good', mods: {}, text: '统一目录和格式，让各科室按条目补，汇完自己再校一遍' },
        { tier: 'pass', mods: {}, text: '把各科室材料按顺序装订，做个目录交上去' },
        { tier: 'poor', mods: {}, text: '先把各科室交的堆到一起，来不及看，能装几本装几本' }
      ]
    },
    {
      id: 'edu.M6.b', affair: 'executive', line: 'edu', phase: 6, roles: ['C', 'D', 'E', 'M', 'P'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 变体族（升官差异）：同一件培训名额分配，科员造册核材料、分管定原则、主官定口径并担责。 */
      variants: {
        'C': { affair: 'executive', phase: 5, size: 0.5,
          title: '骨干教师培训名额分下来，几个科室都在争',
          body: '名额就几个，基教说该给一线，教研说该给带课题的，职教说年年没份。名单{days}内要报上去。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '按科室把推荐名单和教龄、带课量逐项登记造册，缺材料的退回补齐，列好清册报上去' },
            { tier: 'good', mods: {}, attr: { sub: 0.5 }, text: '按科室轮流的原则分，把理由写进名单说明' },
            { tier: 'pass', mods: {}, text: '让各科室各报一个，凑齐报上去' },
            { tier: 'poor', mods: {}, attr: { sub: -1 }, text: '先给平时关系近的几个，剩下的明年再说' }
          ]
        },
        'D': { affair: 'executive', phase: 5, size: 0.5,
          title: '骨干教师培训名额分下来，几个科室都在争',
          body: '名额就几个，基教说该给一线，教研说该给带课题的，职教说年年没份。名单{days}内要报上去。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '先把分配原则定下来（一线优先或课题优先），各科室名额按原则测算，争议项列成两案上会' },
            { tier: 'good', mods: {}, attr: { sub: 0.5 }, text: '按科室轮流的原则分，把理由写进名单说明' },
            { tier: 'pass', mods: {}, text: '让各科室各报一个，凑齐报上去' },
            { tier: 'poor', mods: {}, attr: { sub: -1 }, text: '先给平时关系近的几个，剩下的明年再说' }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 0.5,
          title: '骨干教师培训名额分下来，几个科室都在争',
          body: '名额就几个，基教说该给一线，教研说该给带课题的，职教说年年没份。名单{days}内要报上去。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把各口子诉求拢成一张对照表，按既定的培训导向排出优先序，名额与理由一并提出' },
            { tier: 'good', mods: {}, attr: { sub: 0.5 }, text: '按科室轮流的原则分，把理由写进名单说明' },
            { tier: 'pass', mods: {}, text: '让各科室各报一个，凑齐报上去' },
            { tier: 'poor', mods: {}, attr: { sub: -1 }, text: '先给平时关系近的几个，剩下的明年再说' }
          ]
        },
        'M': { affair: 'executive', phase: 6, size: 0.5,
          title: '骨干教师培训名额分下来，几个科室都在争',
          body: '名额就几个，基教说该给一线，教研说该给带课题的，职教说年年没份。名单{days}内要报上去。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把各科室推荐的候选人拉一张表，看教龄、带课量和往年参训，会上一次定清' },
            { tier: 'good', mods: {}, attr: { sub: 0.5 }, text: '按科室轮流的原则分，把理由写进名单说明' },
            { tier: 'pass', mods: {}, text: '让各科室各报一个，凑齐报上去' },
            { tier: 'poor', mods: {}, attr: { sub: -1 }, text: '先给平时关系近的几个，剩下的明年再说' }
          ]
        },
        'P': { affair: 'executive', phase: 3, size: 0.5,
          title: '骨干教师培训名额分下来，几个科室都在争',
          body: '名额就几个，基教说该给一线，教研说该给带课题的，职教说年年没份。名单{days}内要报上去。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把培训导向与公平原则作为议题提出，要求按程序公开遴选，不插手具体名额分配' },
            { tier: 'good', mods: {}, attr: { sub: 0.5 }, text: '按科室轮流的原则分，把理由写进名单说明' },
            { tier: 'pass', mods: {}, text: '让各科室各报一个，凑齐报上去' },
            { tier: 'poor', mods: {}, attr: { sub: -1 }, text: '先给平时关系近的几个，剩下的明年再说' }
          ]
        }
      }
    }

  ], 'edu');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
