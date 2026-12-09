/* 仕途人生 · L5 内容 · 后续事件（follow 线）
 * ------------------------------------------------------------------
 * 用户 2026-11-17：「领导关注XX、两个方案让领导过」这类事务出了很多次，
 * 而且办完就完——要做成衍生：选「两个方案都报上去」→ 下次衍生「领导圈了
 * 方案，安排你们执行」；自己直接拍板 → 衍生「执行遇到阻力，选解决办法」。
 * 同日追加减：事务形态不能只做档案区分，该有的后续要真正建起来——
 *   突发（crisis）→ 善后追责链；违纪（corrupt）→ 纪委函询链；
 *   越权（overreach）→ 纠正补程序链；重点（key）→ 督查回头看链。
 *
 * 本文件给后续通道一套专属模板（line = 'follow'）：
 *   · 日常池 / 突发池都抽不到（pickable 按 line 排除），只有 generate.js
 *     的后续通道（markDone 入队 → monthly 消费）会取；
 *   · {subject} 声明为 word 槽（过 lint），build 时由 instances 用原事件的
 *     当事人/事项覆盖注入（与原事件同一个 subject，语境连续）；
 *   · 四档 opts 决策语义同构，mods 留空走正常结算。
 * 环路（ring）：原事件 → ring1（按类别分流）→ ring2（按办理档位分流），
 * ring2 办结即收束；中档（良/合格）多数在 ring1 办结即收束，链有长有短。
 * ------------------------------------------------------------------ */
(function () {
  'use strict';
  var ST = window.ST;
  if (!ST || !ST.content) return;
  var C = ST.content;

  C.defineLine({
    key: 'follow',
    name: '后续事件（办结后的下文）',
    tier: '重要',
    depts: [],
    clusters: ['office_affairs'],
    note: '只由 generate.js 后续通道使用：领导关注/突发/违纪/越权/重点类事务办结后按所选档位接续'
  });

  /* 公共字段：阶段 3 合法角色位只有 E/M/P（matrix.js 3.5.19 格白名单） */
  var ROLES = ['E', 'M', 'P'];
  var SLOTS = { subject: { kind: 'word' } };

  C.addTemplates([
    /* ================= pick / exec 族：领导关注·方案类 ================= */

    /* ---- ring1 · 原事件选优秀/良好（方案报领导定了）→ 领导圈定方案 ---- */
    {
      id: 'flw.A1.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：领导圈了方案，安排你们落实',
      body: '你们报上去的两套方案，主要领导圈了其中一套，批示第二天就转到了你手上。{subject}从「拿方案」变成了「抓落实」：任务要分解，口径要统一，时限要倒排。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "落实圈定方案并逐项闭环：把任务分解到科室到人，倒排时限，每周对一次进度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段落实方案：先完成可独立任务，协同部分通过协调会明确接口" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认任务授权：提交责任和资源清单，待主管负责人审定后分解" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "规避难点虚报落实：只挑容易任务做，却把整体任务报成已落实" }
      ]
    },
    /* ---- ring1 · 原事件选合格/差（自己拍了板）→ 执行遇阻力 ---- */
    {
      id: 'flw.B1.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：方案定了，执行却卡住了',
      body: '方案是定下来了，可推了没几天就卡住：协办部门按兵不动，经费口径也没对齐，下面科室也有情绪——「当时就没商量好」。球又回到了你手里。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "组织协调责任和经费口径：把各方叫到一起，把责任和时限当面敲定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分段推进无争议任务：先与关键部门协商，争议部分另报协调" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请分管领导裁定分歧：提交职责及经费争议清单，等待协调意见" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "擅自绕过协办和经费审核：把争议环节跳过，直接推进执行" }
      ]
    },
    /* ---- ring2 · B1 没办好 → 阻力升级，上面过问 ---- */
    {
      id: 'flw.B2.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 2, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：阻力没化解，分管领导要听专题汇报',
      body: '{subject}推了一个月还在原地：协办部门互发函件划责任，进度表停在第 2 周。分管领导要听取专题汇报——再拿不出解决办法，这事就要从「推进问题」变成「态度问题」。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "提请审定解决路径：核清堵点，带比选方案请主管负责人确定后落实" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分步化解部门分歧：先和协办部门把分歧列成清单，能谈拢的先谈拢" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请明确职责边界：提交互发函件和争议，待主管负责人协调" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒停滞原因应付汇报：只讲客观困难，掩盖未协调的责任" }
      ]
    },
    /* ---- ring2 · A1 办得好 → 正向收尾（变好衍生：做法被上级注意到）---- */
    {
      id: 'flw.Z1.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：落实得顺，做法被上级注意到了',
      body: '{subject}按圈定的方案推进得比预想顺：任务按期分解，协办部门也都动了。上级办公室来电话，要把这事的推进做法整理成简报——是好事，但也意味着后面不能松。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "总结真实做法并落实后续机制：如实整理简报，把协办部门的贡献也写进去" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小简报范围：只报已有实证的阶段成果，保留常规推进安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审核经验简报：提交事实和各方贡献，审定后对外报送" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚报未开展任务：把尚未做的工作写成正在推进" }
      ]
    },

    /* ================= inc 族：突发（crisis 线）善后追责链 ================= */

    /* ---- ring1 · 突发处置告一段落 → 善后与责任认定 ---- */
    {
      id: 'flw.I1.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：突发处置告一段落，善后和责任认定摆上桌面',
      body: '{subject}的现场处置告一段落，但善后补偿、责任认定、对上报告接踵而来。处置专班还要继续运转：谁牵头、谁兜底、报告怎么写，都得在几天内定下来。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统筹善后并配合责任调查：明确专班分工，依法形成补偿建议和调查材料" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展善后救助另行配合责任调查：先解决现实困难，责任认定交有权调查组" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定善后方案：提交损失、政策和责任争议，待授权后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推卸善后责任虚报平安：把欠缺交给属地和下属，向上隐瞒问题" }
      ]
    },
    /* ---- ring2 · I1 办得差 → 追责谈话 ---- */
    {
      id: 'flw.I2.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 2, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：处置被复盘出疏漏，追责谈话的通知到了',
      body: '{subject}的处置被上级复盘时点出了疏漏：预警响应慢了半拍，信息报送晚了一天。追责谈话的通知已经到了——是工作问题还是态度问题，取决于接下来怎么说明、怎么整改。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实说明并落实整改清单：如实说明情况，把整改清单当场列出来" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段纠正响应疏漏：先修正信息报送流程，再完善预警值守机制" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请核对复盘材料：按时接受谈话，待核环节补充记录后说明" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "转嫁领导责任：把响应迟缓和报送延误全推给值班人员" }
      ]
    },
    /* ---- ring2 · I1 办得好 → 复盘获肯定，转机制 ---- */
    {
      id: 'flw.I3.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：处置复盘获肯定，做法要形成机制',
      body: '{subject}的处置被上级点名肯定：响应快、口径稳、善后实。办公室要把这次的处置流程整理成预案——是好事，但也意味着这套标准从此就是你的日常底线。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "形成处置预案并组织演练：提炼有效流程，经主管负责人审定后实施" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "试行简明操作清单：覆盖高频风险，演练反馈后完善完整预案" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定预案内容：提交流程及职责分歧，审定后下发" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒机制缺口报成已完善：只口头表扬，谎称预案已落实" }
      ]
    },

    /* ================= disc 族：违纪线索（corrupt）纪委函询链 ================= */

    /* ---- ring1 · 违纪类事务办结 → 纪委函询 ---- */
    {
      id: 'flw.D1.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：纪委的函询到了，限期说明情况',
      body: '关于{subject}的反映被转到了纪委，一纸函询通知送到你案头，要求限期书面说明。是正常工作交往还是界限不清，说明材料怎么写、佐证怎么给，都很讲究。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实说明并主动提交证据：实事求是逐条说明，主动附上佐证材料" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项核实后补充说明：先答已确认事实，不确定往来列明核查期限" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请按函询程序补充材料：按时回复已有事实，说明待调证据" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒关键往来应付函询：避重就轻，故意省去不利事实" }
      ]
    },
    /* ---- ring2 · D1 办得好 → 采信了结、澄清正名 ---- */
    {
      id: 'flw.D2.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：函询说明被采信，予以了结澄清',
      body: '你就{subject}作出的说明被采信，纪委按规定予以了结，并在适当范围为你澄清。事情翻篇了，但和商人、下属打交道的分寸，从此要立得更严。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "规范交往边界并开展案例提醒：在授权范围使用匿名案例，避免泄露函询材料" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "通报必要澄清结果：在规定范围恢复工作交往，保留个人信息" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "按组织通知归档办理：核对澄清范围，未获授权不扩大传播" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "打击反映问题人员：借澄清结果报复举报人，滥用职权排挤" }
      ]
    },
    /* ---- ring2 · D1 没办好 → 函询升级为立案审查 ---- */
    {
      id: 'flw.D3.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 2, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：说明没过关，函询转为立案审查',
      body: '你就{subject}的说明被认为避重就轻，关键问题没有说清，函询升级为初步核实。纪委的同志约你下次面谈——走到这一步，任何侥幸都是把自己往深里推。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "主动交代并配合核实：主动向组织交代全部问题，争取宽大处理" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补充关键事实和材料：先更正遗漏，待核往来注明补查安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "申请查阅问题清单后补充说明：按时接受面谈，依程序交材料" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "找人说情干预核查：利用关系试图把问题压下去" }
      ]
    },

    /* ================= ovr 族：越权（overreach）纠正补程序链 ================= */

    /* ---- ring1 · 越权事项办结 → 限期纠正补程序（两变体按原事件指纹轮换）---- */
    {
      id: 'flw.O1.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：越权事项被指出，限期纠正补程序',
      body: '{subject}在上级检查中被指出程序越位：该上会的没上会，该报备的没报备。上级要求限期纠正、补齐程序，并说明当时为什么这么办。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "停止越权执行并依法纠正：说明当时原因，报有权机关重新审查" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分段保留合法工作衔接：暂停越权部分，已合规部分照常办理并如实报告" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请有权机关审查原决定：提交全过程材料，待正式处理意见" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "拒绝纠正继续越权执行：把问题当作小瑕疵，绕过审查继续办" }
      ]
    },
    {
      id: 'flw.O1.b', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：越权拍板的事，被要求重新走程序',
      body: '{subject}当时是为了快办才拍的板，现在被指出超越了权限：该集体研究的没研究，该报上级的没报。上级的意见很明确——推倒重来，重新走程序。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "撤回越权决定重新报审：如实说明既成事实和损失，按权限重新研究" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分阶段重新履行程序：暂停争议实施部分，先完成调查和工作衔接" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交有权机关集体研究：保全原始记录，等待审议结论" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造原有会议和签批手续：把事后补造文件写成当时已获同意" }
      ]
    },
    /* ---- ring2 · O1 没办好 → 挂牌督办 ---- */
    {
      id: 'flw.O2.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 2, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：纠正不彻底，被挂牌督办',
      body: '{subject}的整改被认定不彻底：程序补了，但决定本身没纠正，相关利益方还在反映。上级把它列为挂牌督办事项——再不过关，就要问你的责。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "纠正错误决定并落实救济：顶住压力把错误决定纠正到位，如实报告" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分步纠正利益影响：经法制审核后先处理已查实部分，其余依法核实" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定纠正方案：说明原决定和利益争议，待有权机关决定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚发整改通知骗取销号：实质错误不纠正，拿纸面材料应付督办" }
      ]
    },

    /* ================= key 族：重点事项（key）督查回头看链 ================= */

    /* ---- ring1 · 重点事项办结 → 列入督查回头看 ---- */
    {
      id: 'flw.K1.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：重点事项被列入督查，回头看就要来了',
      body: '{subject}被列入本级重点督查事项，督查组近期要开展「回头看」：进度、质量、群众反映都在清单上。材料要经得起核对，现场要经得起踏勘。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "逐项自查并补齐实际短板：对照清单逐项自查，短板限期补齐" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "纠正滞后环节分期完善质量：先打通关键节点，其余质量问题按期限处理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请复核督查资料：如实提交现场和台账，等待检查意见" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "筛选好看环节掩盖问题：故意隐去未整改现场，误导回头看" }
      ]
    },
    /* ---- ring2 · K1 办得好 → 督查通报表扬 ---- */
    {
      id: 'flw.K2.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：督查结果获通报表扬',
      body: '{subject}的督查结果出来了：进度实、质量好，被督查通报点名表扬，经验做法被转发各条线借鉴。荣誉是好事，也意味着这项工作从此被盯得更紧。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立长期监管机制：趁势建立长效机制，防止松劲反弹" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留重点抽查替代专班：集中盯住高风险环节，其他转日常管理" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认转常态条件：提交督查结果和责任清单，待主管负责人同意" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "擅自撤掉必要监管：借表扬认定全部过关，放任问题反弹" }
      ]
    },
    /* ---- ring2 · K1 没办好 → 督查通报批评、书面检查 ---- */
    {
      id: 'flw.K3.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：督查发现突出问题，要写检查了',
      body: '{subject}的督查结果不理想：进度滞后、台账不实，还被点名存在虚报。单位要向督查组作书面检查，你作为分管领导躲不开这次约谈。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "纠正虚报并落实全面整改：对照问题清单逐项整改，约谈时如实说明" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "纠治虚假台账再追赶进度：先重报真实进度，再分阶段追赶任务" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请复核争议认定：接受查实问题，附原始依据申请审查" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推责承办科室淡化虚报：隐去分管把关责任，拒绝承认已查实问题" }
      ]
    },

    /* ================= 2026-11-18 补充：后续链缺口（16→34 张） ================= */

    /* ---- exec 族 · ring2 补充 ---- */
    {
      id: 'flw.A2.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：落实中卡了资源，领导要听一次专报',
      body: '{subject}进入落实阶段后，最紧的口卡在资源和权限上：钱从哪出、人往哪调、跨部门的口子谁来协调。主要领导点名要听一次专题汇报，汇报的口径和要支持的力度，得提前拿方案。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "提请审定资源解决方案：核清资金人员权限缺口，带比选路径报主管负责人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩减首期任务匹配现有资源：与财政编制核实条件，后续扩展另报审" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请协调资源和权限：据实列明缺口及影响，等待领导定夺" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒资源缺口虚报进度：只报成绩，掩盖无法兑现的任务安排" }
      ]
    },
    {
      id: 'flw.A3.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：落实得漂亮，上级要来开现场会',
      body: '{subject}的落实情况被上级看中，决定在你这里开现场会，各条线都要来人。是露脸的机会，也是压力：会怎么开、点怎么看、经验怎么讲，都要经得起问。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "展示真实现场和可复制做法：把现场和台账都过一遍，讲实在做法不堆辞藻" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩小观摩范围：只展示已成熟环节，未完成部分如实说明" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定现场会议方案：按上级要求提交路线和材料，待审定后落实" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "粉饰现场注水材料：突击遮盖问题，虚报尚未取得的成效" }
      ]
    },
    {
      id: 'flw.B3.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：阻力上报后，领导给了支持也给了时限',
      body: '你把{subject}的阻力和盘托出，领导拍了板：该协调的协调，该增派的增派——但时限没有松。支持到了位，剩下的就是拿结果说话。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "把获批支持落实到具体节点：把支持逐项落到节点，倒排到周" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中攻克关键堵点：先攻最卡的一环，再全面铺开" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认支持落实权限：核对批示和责任范围，待具体授权后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "扣住已获支持不落实：为避责任拖延任务，仍向领导报正常推进" }
      ]
    },

    /* ---- crisis 族 · ring2 补充 ---- */
    {
      id: 'flw.I4.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 2, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：善后补偿谈不拢，家属要讨说法',
      body: '{subject}的善后卡在补偿上：家属的诉求和政策口径之间有差距，情绪激动，已经放出话要越级反映。接访、核算、救助渠道怎么组合，直接决定这事是平息还是升级。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核算补偿并衔接合法救助：亲自接待，政策讲透，救助渠道一并摆开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保障家属生活再协商补偿：安排专班对接，先解决生活困难再谈补偿" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请核定补偿争议：书面告知现行政策，提交争议等待有权部门处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推卸接访和善后责任：让信访科敷衍家属，拒绝回应实际诉求" }
      ]
    },
    {
      id: 'flw.I5.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：追责结果下来了，处分决定要宣布',
      body: '{subject}的追责结果定了：相关责任人分别受到处理，处分决定要在一定范围宣布。谁来宣读、怎么表态、队伍情绪怎么稳，都是要过脑子的环节。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按规定宣布处分并落实整改：严肃宣布处分，同步讲清整改方向，稳住队伍" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批宣布并开展谈心：遵守规定范围，兼顾岗位衔接和队伍情绪" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确定宣布范围和方式：核对处分文件，待授权后组织宣布" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私泄未公布处分结果：让当事人私下处理，规避正式宣布程序" }
      ]
    },
    {
      id: 'flw.I6.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：整改清单报上去了，等复核销号',
      body: '{subject}的整改清单已经上报，复核组下周进场。台账、现场、制度三样都要对得上——复核销了号，这一页才算真正翻过去。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "完成自验后接受复核：对照清单逐项自验，缺一样补一样" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "消除现场风险分期完善制度：先补现场措施和真实台账，制度修订另报审批" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请复核整改是否到位：如实提交未完成事项和补正安排，等待验收" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "美化台账掩盖现场未改：用纸面成果骗取整改销号" }
      ]
    },

    /* ---- disc 族 · ring2 补充 ---- */
    {
      id: 'flw.D4.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 2, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：写说明时想起别的往来，要不要一并交代',
      body: '就{subject}写说明材料时，你翻出了另一笔可能越界的往来：数额不大，但经不起细看。函询在即，是主动一并交代，还是按下不表，影响的是组织对你的整体判断。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "主动一并交代并纠正越界往来：主动一并交代，附上退款和佐证" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "及时退款并补充说明：先纠正退款，在说明里如实提及" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请组织核定交代范围：如实列明新增往来，申请按程序补充材料" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒新增往来销毁证据：未被问到就不交代，把材料清理掉" }
      ]
    },
    {
      id: 'flw.D5.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：澄清之后，有人开始重新跟你走动',
      body: '{subject}的函询了结后，风言风语散了，之前疏远你的人又开始热络起来。这时候的分寸感，比风声正紧时更考验人。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确交往界限恢复正常工作：往来照旧按规矩来，界限当面讲清" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "限定为公务接触：保持工作往来，谢绝可能影响公正的私人饭局" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认交往纪律边界：遇到难以判断的邀请，暂缓接受待组织意见" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "接受商人补偿式宴请：以此前受委屈为由参加可能影响公正的饭局" }
      ]
    },
    {
      id: 'flw.D6.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：初核谈话通知到了，陪同的人被换成了纪委的',
      body: '关于{subject}的初核进入谈话环节：通知由办公室转来，谈话地点不在单位。去之前把情况在脑子里过一遍——哪句是事实、哪句是推断，谈话时一个字都不能错位。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实接受谈话并补交证据：只讲事实，不猜不瞒，需要材料次日就交" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "整理书面事实清单：区分事实和推断，待核部分注明补查安排" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "按通知到场接受询问：如实回答，需补充材料依程序提交" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "串联当事人统一口供：提前商量假说法，妨碍初核" }
      ]
    },

    /* ---- ovr 族 · ring2 补充 ---- */
    {
      id: 'flw.O3.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：补齐的程序过了审，事项重回正轨',
      body: '{subject}补走的程序通过了审核，事项重新进入正常轨道。上级在批复里留了一句「下不为例」——程序上的欠账补上了，规矩上的弦不能松。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "完善议事规则防止越权：把这次程序教训写进班子议事规则" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "落实重点程序提醒：对高风险事项设权限核对，完整制度后续报审" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "按批复重新办理：归档批复，遇权限疑问再报主管负责人" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "继续绕过程序办理：认为上级小题大做，沿用越权办法" }
      ]
    },
    {
      id: 'flw.O4.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：重新研究后，原方案被大改',
      body: '{subject}按程序重新研究后，原方案被改得面目全非：预算砍了、范围缩了、时限延了。程序是补上了，但怎么面对「早知如此」的议论和既定进度的落空，得有个说法。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按新方案重排实施计划：按新方案重排计划，向各方说明调整理由" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分步执行已确定任务：先执行已定部分，争议项再行报告" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请明确方案调整接口：说明原进度影响和新分工，待授权后执行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "故意拖延新方案落实：为证明原方案正确，放任已定任务停滞" }
      ]
    },
    {
      id: 'flw.O5.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：督办验收通过，问题销号',
      body: '{subject}的整改通过了督办验收，问题正式销号。督办组临走时提了两句「程序意识还要再强」——话不重，但值得记在本子上。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "把督办意见纳入常态培训：把督办意见纳入年度依法行政培训" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "开展重点程序案例提醒：先覆盖易出错岗位，其他纳入后续培训" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "按销号通知归档：保留整改依据和批复，按要求报备" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "丢弃整改原始材料：借销号拒绝保存依据，妨碍以后复核" }
      ]
    },

    /* ---- key 族 · ring2 补充 ---- */
    {
      id: 'flw.K4.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：回头看通过，转入常态监管',
      body: '{subject}的督查回头看顺利通过，不再挂牌、不再周报，转入常态监管。专班可以散了，但责任要落进日常——常态化的第一月最容易松，也是最容易被抽查的一个月。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "建立常态调度和责任台账：把专班机制转成月度调度，责任到人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留重点抽查机制：明确常态监管分工，保留抽查台账" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定常态监管分工：提交人员和职责清单，待主管负责人确定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "撤掉监管恢复违规旧办法：封存台账，放任已纠正问题反弹" }
      ]
    },
    {
      id: 'flw.K5.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：通报批评之后，要向督查组报整改承诺',
      body: '{subject}被督查通报点名的第三天，督查组要一份带时限的整改承诺书。写轻了过不了关，写重了兑现不了——每个承诺都得能对账。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "提交可兑现的逐项整改承诺：逐条承诺、逐条定时限，附责任清单" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批报送整改承诺：先报主要问题的整改承诺，其余分批报" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请核定整改期限：如实提交条件和缺口，申请审定后正式承诺" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "托熟人打听口风压低承诺：绕开问题事实，选择性隐去整改责任" }
      ]
    },
    {
      id: 'flw.K6.a', affair: 'executive', phase: 3, roles: ROLES, size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}：督查整改带动了面上排查',
      body: '{subject}的整改做法被上级转发，要求各条线举一反三开展面上排查。自己的问题变成全区的考题——排查方案怎么定、标准怎么统一，别人都会看着你这份卷子。',
      slots: SLOTS,
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "制定统一排查标准并跟踪整改：牵头制定排查标准，把整改经验写进去" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分条线开展自查后复核：按条线分发自查表，汇总后统一把关" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请确认面上排查职责：提交风险分类和任务建议，待统一部署" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把牵头责任推给新副职：只压任务不作协调，自己回避落实责任" }
      ]
    }
  ], 'follow');
})();
