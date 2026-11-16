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
        { tier: 'great', mods: {}, text: '把任务分解到科室到人，倒排时限，每周对一次进度' },
        { tier: 'good', mods: {}, text: '先开协调会统一口径，再把任务分解下去' },
        { tier: 'pass', mods: {}, text: '按老办法往下推，遇到问题再说' },
        { tier: 'poor', mods: {}, text: '挑容易的部分先做，难的往后放' }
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
        { tier: 'great', mods: {}, text: '把各方叫到一起，把责任和时限当面敲定' },
        { tier: 'good', mods: {}, text: '先找关键部门一对一沟通，再上协调会' },
        { tier: 'pass', mods: {}, text: '发文催办，把分歧记录在案' },
        { tier: 'poor', mods: {}, text: '先绕开阻力部位，把能推的先推了' }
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
        { tier: 'great', mods: {}, text: '带着两套解决路径去汇报，当场请领导拍板' },
        { tier: 'good', mods: {}, text: '先和协办部门把分歧列成清单，能谈拢的先谈拢' },
        { tier: 'pass', mods: {}, text: '把责任边界写成专题报告，先分清是谁的问题' },
        { tier: 'poor', mods: {}, text: '把进度慢归因于客观困难，先应付这次汇报' }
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
        { tier: 'great', mods: {}, text: '如实整理简报，把协办部门的贡献也写进去' },
        { tier: 'good', mods: {}, text: '按实际进度报，不拔高也不缩水' },
        { tier: 'pass', mods: {}, text: '让办公室按通用格式写一份交差' },
        { tier: 'poor', mods: {}, text: '把还没做的事也写成「正在推进」' }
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
        { tier: 'great', mods: {}, text: '继续牵头专班，善后方案和责任认定一并拿出去' },
        { tier: 'good', mods: {}, text: '先抓善后安抚，责任认定等调查组的意见' },
        { tier: 'pass', mods: {}, text: '按惯例发情况通报，等上级安排下一步' },
        { tier: 'poor', mods: {}, text: '把善后推给属地和下属，自己只管对上报平安' }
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
        { tier: 'great', mods: {}, text: '如实说明情况，把整改清单当场列出来' },
        { tier: 'good', mods: {}, text: '先自我检讨，再提整改措施和时间表' },
        { tier: 'pass', mods: {}, text: '强调客观困难和当时的条件所限' },
        { tier: 'poor', mods: {}, text: '把责任往值班人员和下属身上推' }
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
        { tier: 'great', mods: {}, text: '亲自把关，把处置流程固化成预案下发' },
        { tier: 'good', mods: {}, text: '让办公室整理成文，自己审一遍再发' },
        { tier: 'pass', mods: {}, text: '交办公室按上级模板套一份' },
        { tier: 'poor', mods: {}, text: '口头表扬下属，预案材料不着急弄' }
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
        { tier: 'great', mods: {}, text: '实事求是逐条说明，主动附上佐证材料' },
        { tier: 'good', mods: {}, text: '如实说明，请相关同志出具旁证' },
        { tier: 'pass', mods: {}, text: '按函询问题逐条回应，不多不少' },
        { tier: 'poor', mods: {}, text: '避重就轻，先把函询应付过去' }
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
        { tier: 'great', mods: {}, text: '把这次函询整理成警示案例，在班子会上讲一次' },
        { tier: 'good', mods: {}, text: '向班子和分管口通报澄清结果，恢复正常工作' },
        { tier: 'pass', mods: {}, text: '按程序销案，不再多提' },
        { tier: 'poor', mods: {}, text: '心存怨气，在私下场合抱怨组织' }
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
        { tier: 'great', mods: {}, text: '主动向组织交代全部问题，争取宽大处理' },
        { tier: 'good', mods: {}, text: '补充说明并上交相关材料，配合核实' },
        { tier: 'pass', mods: {}, text: '维持原说法，寄希望于查无实据' },
        { tier: 'poor', mods: {}, text: '找说情人打招呼，试图把事情压下去' }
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
        { tier: 'great', mods: {}, text: '立即停止执行、补齐程序，并向上级当面说明原因' },
        { tier: 'good', mods: {}, text: '一周内补齐程序，形成书面整改报告' },
        { tier: 'pass', mods: {}, text: '先补文件手续，执行结果维持现状' },
        { tier: 'poor', mods: {}, text: '认为只是程序瑕疵，拖着不改' }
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
        { tier: 'great', mods: {}, text: '主动提交集体研究，把当时的考虑如实摆到桌面' },
        { tier: 'good', mods: {}, text: '按权限重新报批，期间做好工作衔接' },
        { tier: 'pass', mods: {}, text: '让办公室补会议记录和签批手续' },
        { tier: 'poor', mods: {}, text: '想办法让上级追认既成事实' }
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
        { tier: 'great', mods: {}, text: '顶住压力把错误决定纠正到位，如实报告' },
        { tier: 'good', mods: {}, text: '制定纠正方案，请法制把关后执行' },
        { tier: 'pass', mods: {}, text: '再发一份补充整改通知应付督办' },
        { tier: 'poor', mods: {}, text: '把矛盾上交，等上级给个说法' }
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
        { tier: 'great', mods: {}, text: '对照清单逐项自查，短板限期补齐' },
        { tier: 'good', mods: {}, text: '先抓进度滞后环节，如实准备台账' },
        { tier: 'pass', mods: {}, text: '让承办科室准备汇报材料' },
        { tier: 'poor', mods: {}, text: '挑好看的准备，问题环节先瞒住' }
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
        { tier: 'great', mods: {}, text: '趁势建立长效机制，防止松劲反弹' },
        { tier: 'good', mods: {}, text: '总结经验形成简报，报上级备案' },
        { tier: 'pass', mods: {}, text: '组织学习通报精神，按部就班推进' },
        { tier: 'poor', mods: {}, text: '觉得已经过关，把工作专班撤了' }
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
        { tier: 'great', mods: {}, text: '对照问题清单逐项整改，约谈时如实说明' },
        { tier: 'good', mods: {}, text: '先纠治虚报问题，再谈进度追赶' },
        { tier: 'pass', mods: {}, text: '把责任归到承办科室，自己做补充说明' },
        { tier: 'poor', mods: {}, text: '质疑督查标准，试图淡化问题' }
      ]
    }
  ], 'follow');
})();
