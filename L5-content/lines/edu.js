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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法核实适龄儿童与分流缺口：按招生政策核登记身份与实际居住，纠正重复数据，不擅自剥夺符合条件儿童入学权；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟采用邻近学校分流预案：核准需求后优先调剂可用空额，新增建设留后续计划，接受部分通学距离增加；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交学位缺口待划片审定：将真实儿童数和空额表报分管，待正式方案后书面答复家长；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照旧数隐瞒新增需求：不报真实学位缺口，让家长一直等通知" }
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
            { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实政策并提出入学兜底：依法接收租住与随迁材料，联系学籍转出，政策允许时申请先保障就读，手续同步办理；将拟办意见报主管负责人审定" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟补齐学籍后安排正式转学：先出收件凭证并函催原学校，临时学习支持另协调，接受正式转学延后；将拟办意见报主管负责人审定" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请审核转学条件：附租房与已交材料，待主管负责人确定学位和学籍路径；将拟办意见报主管负责人审定" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "推给原学校拒办转学：不收材料也不函催，让家长自行反复回外地" }
          ]
        },
        'D': { affair: 'executive', phase: 4, size: 0.5,
          title: '家长拿着租房合同来办转学，学籍卡在对方学校不放',
          body: '孩子从外地转回来，家长在{place}租了房，材料交了三趟。对方学校说学籍要等期末才能转，家长站在窗口不走，说再拖孩子就落下半学期。',
          slots: { place: { kind: 'place' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "统一转学口径并依法协调学籍：把学籍政策与转学时限的口径定下来，函催对方学校限期回复，明确插班与补课的兜底安排" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用先辅导后正式转学：依法为孩子安排学习衔接，学籍转出后正式办理，接受两阶段安置成本" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交学籍时限争议审查：函请原学校说明依据，待主管部门确认政策后安排" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "借原学校未同意拒绝协调：不查政策与时限，把符合条件的申请推给家长" }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 0.5,
          title: '家长拿着租房合同来办转学，学籍卡在对方学校不放',
          body: '孩子从外地转回来，家长在{place}租了房，材料交了三趟。对方学校说学籍要等期末才能转，家长站在窗口不走，说再拖孩子就落下半学期。',
          slots: { place: { kind: 'place' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "统筹合法学位与学籍办理：统筹学籍与学位两张表，先解决插班学位，再督办对方学校限期转出，时限内没回音的如实上报" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "调剂替代学校保障学习：政策允许时先找可用学位，原校学籍按程序转出，接受并非首选学校" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "上报跨地学籍协调请示：附材料和原校答复，待两地主管部门明确办理路径" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "放弃学位统筹让家长跑关系：不协调原校也不查空额，把入学需求推掉" }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 0.5,
          title: '家长拿着租房合同来办转学，学籍卡在对方学校不放',
          body: '孩子从外地转回来，家长在{place}租了房，材料交了三趟。对方学校说学籍要等期末才能转，家长站在窗口不走，说再拖孩子就落下半学期。',
          slots: { place: { kind: 'place' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "明确合法入学兜底与转学时限：定口径并担责：按随迁子女政策先收材料、限期函催，插班上课与后续学籍兜底一并写进办理意见" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "分步安置并保留回转机会：依法先安排可用学位，学籍完整后再按条件转正式学位，接受家庭需两次衔接" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交转学政策集体会审：附个案与同类问题，待审定统一口径后由学校办理" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "默许学校互相推诿：不提供统一政策，只让家长自行求原校放学籍" }
          ]
        },
        'P': { affair: 'supervisory', phase: 3, size: 0.5,
          title: '家长拿着租房合同来办转学，学籍卡在对方学校不放',
          body: '孩子从外地转回来，家长在{place}租了房，材料交了三趟。对方学校说学籍要等期末才能转，家长站在窗口不走，说再拖孩子就落下半学期。',
          slots: { place: { kind: 'place' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "监督随迁入学政策并跟踪落实：把随迁子女入学的政策边界与督导要点提到会上，要求依程序办理并跟踪落实情况，不替学校定个案" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点监督学籍时限与告知：要求主管部门公开办理节点，学校按权限办个案，接受监督不直接指定学位" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交跨地学籍政策监督议题：收集问题交有权主管部门答复，待结果后评估落实" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "袒护学校拒办转学：明知政策要求保障入学仍让家长自行求人" }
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
            { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实设备用途并提出合并采购：把两校清单并成一张表比对，重复的合并采购，省下的额度留给缺设备的学校；将拟办意见报主管负责人审定" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批保障教学急需设备：先报真实急缺与可共享项目，重复非急需项留下一批，接受两校同时配齐延后；将拟办意见报主管负责人审定" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交两校清单财务审核：附用途与现有存量，请负责人审定采购及分配口径；将拟办意见报主管负责人审定" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "按报送关系抢分设备：不查重复与存量，谁催得早就优先占额度" }
          ]
        },
        'D': { affair: 'executive', phase: 5, size: 1,
          title: '{project}的设备清单报上来，两所学校的单子几乎一样',
          body: '两所学校同时报实验室设备，清单逐条对得上，预算各算各的。{days}内要汇总报财政。学校说各报各的很正常，反正钱是分下来的。',
          slots: { project: { kind: 'project' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "按重复合并与缺口优先定口径：把两校清单的差异项列清，按「重复合并、缺口优先」定一个分配口径，超出本级权限的报上去" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用共享实验室配置：核实课程安排后集中配一处供两校使用，以通学和排课成本换取较低设备支出" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交设备分配两案会审：列合并采购与分校配置的依据，待上级或班子审定" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "忽略缺口按先到先得分设备：不核实际需求，让报得早的学校独占采购" }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 1,
          title: '{project}的设备清单报上来，两所学校的单子几乎一样',
          body: '两所学校同时报实验室设备，清单逐条对得上，预算各算各的。{days}内要汇总报财政。学校说各报各的很正常，反正钱是分下来的。',
          slots: { project: { kind: 'project' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "并表核需求并依法统筹采购：并表核重复、按缺口排序，先锁定能合并采购的额度，差额与依据一并报财政，不私下许诺" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "分期采购急缺项：先保障课程必需设备，其他按下一年度计划安排，接受短期两校条件仍不完全相同" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "报送设备预算待财政审定：附真实存量与重复金额，未获审定不许诺学校" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "纵容重复采购保各校面子：不核用途就照单划钱，浪费专项经费" }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 1,
          title: '{project}的设备清单报上来，两所学校的单子几乎一样',
          body: '两所学校同时报实验室设备，清单逐条对得上，预算各算各的。{days}内要汇总报财政。学校说各报各的很正常，反正钱是分下来的。',
          slots: { project: { kind: 'project' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "确定合并采购与公开分配机制：定口径并担责：重复项合并、缺口校优先，节余额度用途与审批路径写进方案，责任落到人" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "设置校际共享设备池：依法统一采购并明确使用排班，学校不重复购置，接受协调维护成本增加" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交节余额度用途会审：附设备差异和预算约束，待合法审批后再调整" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "把额度优先给关系学校：忽略缺设备学校需求，用先报理由掩盖偏袒" }
          ]
        },
        'P': { affair: 'executive', phase: 3, size: 1,
          title: '{project}的设备清单报上来，两所学校的单子几乎一样',
          body: '两所学校同时报实验室设备，清单逐条对得上，预算各算各的。{days}内要汇总报财政。学校说各报各的很正常，反正钱是分下来的。',
          slots: { project: { kind: 'project' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "提出公平配置原则并监督公开：把财政资金使用的公平原则作为方向性意见提出，要求公开分配口径，不替部门核定具体数额" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点监督重复采购风险：要求主管部门核库存与共享可能，具体额度按程序决定，接受监督先聚焦节约" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交设备配置监督议题：将重复清单交有权部门核查，等待公开分配说明" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "干预额度照顾熟悉学校：不核课程需求就示意优先拨给关系校" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核原始台账并纠正雷同数据：挑差异最大的几项要学校拿原始台账和照片，对不上的退回重填再报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批报送已核实学校：先报证据齐的学校，雷同疑点表退回重核，接受排名数据暂不完整；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请复核填表口径：附同数表与学校模板说明，待负责人审定核验安排；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照抄模板虚报监测：明知各校条件不同仍填一模一样的达标数据" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "实地核路距班额再定划片：带着方案实地把两边走一遍，距离和班额摊开讲，改一版再征求一次" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "采用学位与通学距离折中分流：在政策范围内均衡班额，配套通学引导，接受部分小区离校更远" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交家长意见与两案会审：暂缓定稿，待评审统一边界后再次公示" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意拖延规避划片责任：不核需求也不报方案，一律说尚未定" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实收费与捐赠性质依法处理：当天带人去查收费台账和入账凭证，每笔捐赠的去向核清楚，该退的当场退" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "暂停争议收款集中核账：学校提交完整凭证后分笔判断与退款，接受查处结论晚于止收" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交收费举报正式审查：附转账证据与校方说明，待查实结果后定处置" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "帮学校压住择校费投诉：不查资金去向，只让学校说服家长别闹" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清变更并合法整改供餐：把变更单和验收记录调出来对，缺的那间限期补建，先定一份临时供餐方案" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "使用合规外部供餐过渡：暂不验收缺项操作间，采购合格供餐服务，接受额外费用与配送管理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓争议食堂验收：提交图纸与变更记录待审查，正式验收条件齐备再签" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "签假验收放行缺项食堂：明知操作间不符要求仍确认合格，提前投入供餐" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按合法标准测算并保小校底线：按生均加规模系数算一版底账，小规模学校单设保底，连测算表一起上会" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中保障刚性运转：生均基础外优先安排小规模学校必要开支，非急需项目顺延，接受大校一般支出压缩" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交经费缺口分配审议：附各校人数与刚性需求，待班子和财政核定再分" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按闹声大小分经费：先给施压的大校，不核小校最低运转需要" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核清放学通知记录并协助家长：当天到校把放学时间、通知记录、通话记录一笔笔摆出来，同时派人陪家长把后事办好" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中接待与第三方调解：会同街道说明已核事实，责任依法另查，接受个别争议需要后续程序" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交事件责任正式调查：封存放学与通话记录，待有权部门认定后答复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让学校独扛风险：为避免被拍拒绝协调与核查，把局内应担任务全推掉" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "测算缺科课表并协调合法编制：把各校缺科教师的课表拉出来算实缺口，带着课表去编办谈，乡村岗位单列" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按现有编制先补急缺岗位：符合退补规则的岗位优先音体美与乡村，其他缺口另申报，接受数量不足" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定编制追加需求：附真实课程缺口与现有人员，待编办审核后发布招聘" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "空报方案推迟解决缺课：不核学校实际需求，只把招不满当明年问题" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核用地与班数并确定过渡安排：带着班数和用地指标去规划部门现场核，要么调地块要么改规模，过渡方案一并定了" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩减首期规模规划二期：依法按现地块建设合规学校，缺班额用邻校调剂，接受二期尚需争地" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交用地规模两案审议：附班额与指标测算，待规划审定后调整建设方案" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按虚大地块申报学校：明知地块装不下仍报原规模，隐瞒缺口" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按产出与验收条件安排专项：按轻重缓急排一张表，每个项目的产出和验收标准写清，超出的当场砍掉" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保障续建和急需项目：在资金内落实已有承诺，其他项目分期缩减，接受新项目减少" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交超预算项目盘子会审：列明各科需求与资金上限，待班子审定再定项目" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "平均切钱不管项目可行：明知每项不足以实施仍分散额度，只求不得罪科室" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐校定责任时限并核真整改：每条问题落到具体学校和责任人，定完成时限，能当场解决的当场销号" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "解决可即时腾退与服务改进：功能室占用和课后服务优先改，大班额按长周期方案推进，接受部分问题仍未闭环" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送整改困难待审定：逐项写实未完成原因，申请省市确认后续期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改反馈为成效虚报解决：把原问题改写成已基本完成，不查学校实际变化" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核齐消防等硬条件再审许可：消防意见没到手就不上会表决，让申办方限期补齐，师资和场地硬条件逐项核" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "改作筹备方案咨询：先讨论师资与办学方案，正式许可留到消防条件齐备，接受申办进度分两阶段" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓办学许可表决：明确法定缺件与期限，材料齐了再上会" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "缺消防意见先发许可：相信口头没问题就批准开学，跳过安全审查" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按刚性与产出核定经费盘子：先把人员和运转的刚性支出锁死，剩下的按项目产出排优先级，一次定清不留活口" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保运转并分期安排建设培训：先兑现人员与必要服务，可缓信息化和基建留后续预算，接受升级较慢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交经费两案集体审议：附任务、产出和资金约束，待审定后下达额度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "照旧比例切钱甩掉统筹：不核财力变化和项目可做性，明年不足再让科室自己解决" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按查实责任处理并复核制度：按调查结论定责，该谁的写清楚，同时把全市学校的值班巡查制度拉一遍查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开人员处理与全线整改：依法处理该校责任，全市检查分批开展，接受覆盖周期较长" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "待正式调查结论再定处理：提交记录缺失与校长说明，不以舆情代替责任证据" },
        { tier: 'poor', mods: {}, attr: { sub: -1 }, decide: 'improper', text: "免校长压舆情：未依法核责就把校长当替罪者，制度漏洞继续不改" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立合法综合评价与反馈机制：过程和结果指标并用，避免唯分数配置资源，经审定后依法运用评价结果" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试行核心指标评价：先明确主体与核心指标，资金编制仍按原合法标准，接受评价暂不直接挂钩资源" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交评价体系会审：汇总指标与利益影响，待有权部门审定后发布" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "建空壳体系应付检查：文件写完整，实际仍接受各校随意自报不核" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法落实薄弱校资源倾斜：把经费、师资、编制向薄弱校倾斜写死，结对帮扶和轮岗按年落实，年底看流动台账" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展轮岗与结对支持：编制和大额经费逐年调整，以师资流动换取较低初期投入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定跨校资源方案：列经费、编制和轮岗权限，待有权部门批准后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "保留旧配置照顾强校：名义写均衡，实际继续把资源给关系好和声量大的城校" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按片区测缺口并落实三年条件：把缺口按片区按年拆成明细，缺多少班、几所学校、钱和人从哪来，一并报上去" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中建设学位缺口最大片区：总盘子内集中首年学位，其他片区调剂过渡，接受建设次序不平均" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交供给计划联合审议：将规划、财政和编制条件报政府会审，未审定不承诺建校规模" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "空报学位大数抢政绩：不落实土地资金和教师，先报好看三年目标" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按实绩完成推荐考察选任：按选任办法走民主推荐和考察，把三人的办学实绩摆出来，会上按程序定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按学校需求差异配任：履行完整组织程序，热点校配管理强者、薄弱校配长期扎根者，接受候选人不能按资历平均安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报送候选人待组织审定：附真实办学成绩和岗位条件，由有权组织完成考察后定任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按递话人情任命：跳过实绩比较，给有来头者热点校长位置" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核故障影响并按考试规程报处置：当晚把受影响的考场和时段查清，按规程报上级考试机构定处置，明天考点设备全部换掉重测" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留考点更换检验设备：经专业复测达到要求后继续原场地，接受夜间更换与全场测试成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级考试机构审定：封存故障记录与影响范围，重考加分等措施等法定机构决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压消息等考试结束：不及时报告已知听力故障，剥夺受影响考生正常救济" }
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
            { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐校核缺项并录真实数据：联系教导处查原始台账，获学校确认后协助录入，不以估数补缺；将拟办意见报主管负责人审定" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批补报已核实学校：证据齐的关网前提交，未齐的注明原因申请补报，接受数据暂不完整；将拟办意见报主管负责人审定" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请缺报项延时报送：附催报与缺项记录，待负责人协调补报权限，不填旧数；将拟办意见报主管负责人审定" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "放任缺报不履职：不催不报风险，只认定每年都会补报而任空项关网" }
          ]
        },
        'D': { affair: 'executive', phase: 1, size: 0.5,
          title: '教育统计年报明天关网，还有几所学校没交',
          body: '系统明天关网，几所学校的数还是空的。打电话过去，教导主任说正忙期末，让你再宽两天。关网前不补齐，今年的数就得拿旧数顶。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "倒排关网节点并督促真实补报：把关网倒排成时限表，按缺项轻重拟一份催报清单，超出权限的及时报分管，不替学校填数" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "补齐关键统计项：按真实数据报主项，其余缺项申请补报，接受年报暂不全覆盖" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交关网缺项请示：报真实未报学校与原因，待分管审定延期或协调方案" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "默许空项关网逃催报：不追查未报学校，缺数后再把责任推给学校" }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 0.5,
          title: '教育统计年报明天关网，还有几所学校没交',
          body: '系统明天关网，几所学校的数还是空的。打电话过去，教导主任说正忙期末，让你再宽两天。关网前不补齐，今年的数就得拿旧数顶。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "统筹缺项台账与统一录入口径：拉一张按校缺项台账，先保关网节点，督促各校限时补报，录入口径统一后报上去" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批组织已核实年报：先保真实可报项目，困难项另申请延期，接受完整数据稍晚" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "上报年报缺项待协调：提交学校清单与催报情况，待有权部门确认补报渠道" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "把缺数留给下一年：不核不协调，只报已有数掩盖统计任务未完成" }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 0.5,
          title: '教育统计年报明天关网，还有几所学校没交',
          body: '系统明天关网，几所学校的数还是空的。打电话过去，教导主任说正忙期末，让你再宽两天。关网前不补齐，今年的数就得拿旧数顶。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "明确真实补报底线与责任节点：定口径并担责：明确不拿旧数顶替的底线，倒排关网前补报节点，缺项按实标注并说明原因" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小首报到核实数据：不虚顶旧数，缺项单列申请补报，接受本机关年报完整率下降" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交年报困难集体协调：附各校缺项与关网限制，待有权机关确定延时办法" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "纵容学校缺报不问责：明知关网风险仍不调度，把数据缺口推给以后补" }
          ]
        },
        'P': { affair: 'executive', phase: 3, size: 0.5,
          title: '教育统计年报明天关网，还有几所学校没交',
          body: '系统明天关网，几所学校的数还是空的。打电话过去，教导主任说正忙期末，让你再宽两天。关网前不补齐，今年的数就得拿旧数顶。 这件事的办理时限是{days}。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "监督年报真实性并跟踪补报：把数据真实性与年报口径作为督导要点，要求按实补报、不得虚顶，跟踪整改不代替学校填表" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "重点监督缺报学校责任：要求主管部门以真实数据补齐，不代学校录表，接受监督不直接解决每项数据" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交年报异常监督议题：将缺项与关网风险交主管部门依法答复，待反馈后评估" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "默许旧数或空项交差：为了按时完成的表象，不追查统计失真" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核验备选会场并重排会务：当天跑两个备选会场，量座位、试话筒，定下来就把座次和材料清单重排一遍；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟改为合规分会场参会：主会场容量不足时依法安排视频分会场，接受设备联调成本和现场交流减少；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请变更会议时间地点：提交维修证明与备选条件，待会务负责人审定后发更正通知；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "挤入不合容量的会场：明知座位与话筒不足仍强排参会，忽视会务秩序与安全" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实伤害并明确后续保护：当天把双方家长和学校叫到一起，把经过和处置摆清，定下后续跟进的人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "落实安全照护再调解争议：保障孩子返校与就医，双方责任另核，以分线办理换取及时保护" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "转交学校正式调查并限期反馈：登记伤情和校方处置，请学校按规程认定，局内暂不预判" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把家长推出接待室：称局里不管具体事，拒绝履行监督协调" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拆分三摊任务并落实交接：把三摊活按流程拆开，谁接哪摊当场写清，留一个月让他带人过一遍" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中由一科接手设专责人：依法移交权限与台账，再分期优化分工，接受接手科短期负担增加" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交分工争议请分管审定：列任务、人员与权限缺口，待正式定岗再转权限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "继续挂在退休人员名下：不交接实际工作，让无人承担的责任留在已离岗者身上" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按督导清单统一材料并核现场：按督导要点列一张清单，缺什么点谁补，两天合一次稿，现场点位提前走一遍" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "统一实证目录分批补件：已核实台账先装订，缺项保留清单后补，接受迎检材料暂不齐全" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认迎检缺项与期限：附各科实报资料，待负责人审定补报安排" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "堆材料冒充已核验：不看口径与整改证据，靠册数掩盖实质缺项" }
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
            { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核候选资格并提出公开推荐意见：按科室把推荐名单和教龄、带课量逐项登记造册，缺材料的退回补齐，列好清册报上去；将拟办意见报主管负责人审定" },
            { tier: 'good', mods: {}, attr: { sub: 0.5 }, decide: 'tradeoff', text: "拟采用符合规则的轮训建议：在资格齐备者中按往年参训与科室轮次排候选，接受不完全按课题成绩优先；将拟办意见报主管负责人审定" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交培训清册待分配审定：报推荐人资格与缺项，未经审定不确定名额；将拟办意见报主管负责人审定" },
            { tier: 'poor', mods: {}, attr: { sub: -1 }, decide: 'improper', text: "把关系近者排前：不核带课与参训情况，用亲疏决定培训机会" }
          ]
        },
        'D': { affair: 'executive', phase: 5, size: 0.5,
          title: '骨干教师培训名额分下来，几个科室都在争',
          body: '名额就几个，基教说该给一线，教研说该给带课题的，职教说年年没份。名单{days}内要报上去。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "按培训导向测算并提交两案：先把分配原则定下来（一线优先或课题优先），各科室名额按原则测算，争议项列成两案上会" },
            { tier: 'good', mods: {}, attr: { sub: 0.5 }, decide: 'tradeoff', text: "按合法轮训原则分配：资格合格后兼顾各口往年参训缺口，接受一线优先程度降低" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交名额争议集体审议：列各科诉求与候选资料，待会议审定分配" },
            { tier: 'poor', mods: {}, attr: { sub: -1 }, decide: 'improper', text: "按私人关系分名额：优先给熟悉干部，压掉更符合条件的一线教师" }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 0.5,
          title: '骨干教师培训名额分下来，几个科室都在争',
          body: '名额就几个，基教说该给一线，教研说该给带课题的，职教说年年没份。名单{days}内要报上去。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "核对诉求按导向统筹候选：把各口子诉求拢成一张对照表，按既定的培训导向排出优先序，名额与理由一并提出" },
            { tier: 'good', mods: {}, attr: { sub: 0.5 }, decide: 'tradeoff', text: "实行跨科均衡轮训：在合格人员中按往年未参训情况安排，接受最强课题人选未必优先" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "上报培训候选顺序待审定：附资格与导向依据，待班子核定名单" },
            { tier: 'poor', mods: {}, attr: { sub: -1 }, decide: 'improper', text: "替关系近者抢培训：不顾公开条件与其他口需求，私下预留名额" }
          ]
        },
        'M': { affair: 'executive', phase: 6, size: 0.5,
          title: '骨干教师培训名额分下来，几个科室都在争',
          body: '名额就几个，基教说该给一线，教研说该给带课题的，职教说年年没份。名单{days}内要报上去。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "按实绩与参训历史公开遴选：把各科室推荐的候选人拉一张表，看教龄、带课量和往年参训，会上一次定清" },
            { tier: 'good', mods: {}, attr: { sub: 0.5 }, decide: 'tradeoff', text: "采用合格候选轮训：兼顾职教长期未参训的缺口，接受不只按带课量排序" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交培训名单集体审议：附推荐资格和争议理由，待有权会议审定后报" },
            { tier: 'poor', mods: {}, attr: { sub: -1 }, decide: 'improper', text: "把名额当人情分配：先给平时走得近者，不核培训需求" }
          ]
        },
        'P': { affair: 'executive', phase: 3, size: 0.5,
          title: '骨干教师培训名额分下来，几个科室都在争',
          body: '名额就几个，基教说该给一线，教研说该给带课题的，职教说年年没份。名单{days}内要报上去。',
          slots: { days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "提出公平培训导向并监督遴选：把培训导向与公平原则作为议题提出，要求按程序公开遴选，不插手具体名额分配" },
            { tier: 'good', mods: {}, attr: { sub: 0.5 }, decide: 'tradeoff', text: "重点监督轮训机会均衡：要求主管部门公开资格与往年参训情况，接受实绩排名不作为唯一标准" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交培训公平监督议题：收集各口争议交有权部门按程序审定，不插手个别名额" },
            { tier: 'poor', mods: {}, attr: { sub: -1 }, decide: 'improper', text: "干预遴选照顾关系人：示意把熟悉教师放入名单，破坏公开公平" }
          ]
        }
      }
    }

  ], 'edu');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
