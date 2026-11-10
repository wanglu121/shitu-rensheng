/* ============================================================================
 * L5-content/lines/united.js —— 条线「统一战线工作部」（委员会工作部门，核心档）
 * ----------------------------------------------------------------------------
 * 依据 P0318：社会各界代表人士队伍建设与政治安排、非公有制经济人士统战工作、
 *   民族与宗教事务、海外侨民联谊与出境人士统战、新的社会阶层人士联络联谊；
 *   主办典型——社会各界人士与代表人士安排、民营企业座谈会与纾困、
 *   民族宗教问题处置、海外侨资引进与联谊、新的社会阶层人士引导。
 *
 * 本线的味道：不审批、不执法，全靠「交朋友、搭台子、递话」。
 *   ① 手上没有硬权力，只有面子和名单——请得动谁、安排得下谁
 *   ② 事都软，责任却硬：民族宗教一出就是政治问题
 *   ③ 企业家、侨商、社会各界人士都客气，客气里带着要东西
 *
 * 8 张：C 3 / D 2 / M 2 / E 1。口径：模板不写数值，时限用 {days}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'united',
    name: '统一战线工作部',
    tier: '核心',
    depts: ['统一战线工作部', '统战部'],
    clusters: ['office_affairs', 'culture', 'commerce_soe'],
    note: '统战口：社会各界人士安排、民营经济纾困、民族宗教事务、侨务联谊、新的社会阶层；以联络协调与政治安排为主，不代替执法与审批'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：名单要重新摸一遍）--- */
    {
      id: 'united.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社会各界代表人士名单，得重新摸一遍',
      body: '上级要一份社会各界代表人士名单，要求分领域、分层次、有培养方向。现有的名单还是几年前报的，有的人调走了，有的联系不上。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按界别逐个单位核，调走的、失联的注清楚，补上新的代表人物和培养意向' },
        { tier: 'good', mods: {}, text: '先按现有名单更新职务和联系方式，缺的标注待补' },
        { tier: 'pass', mods: {}, text: '把旧名单改个年份报上去' },
        { tier: 'poor', mods: {}, text: '凭印象把几个熟人的名字填上' }
      ]
    },

    /* --- C4 审批执行（科员：企业找上门的第一道口）--- */
    {
      id: 'united.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '企业家找上门，说检查来得太勤',
      body: '一家民营企业的负责人找到部里，说这个月被不同部门查了几轮，每次都要停下生产线。他说不是不配合，是真扛不住，问能不能帮着说句话。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把检查记录调出来核，属重复检查的按涉企检查规范反映给主管单位，诉求记进台账' },
        { tier: 'good', mods: {}, text: '先记录下来，报分管后按程序转有关部门，一个月内回访' },
        { tier: 'pass', mods: {}, text: '劝企业多配合，说检查也是为了规范' },
        { tier: 'poor', mods: { overreach: true }, text: '答应帮着打招呼，让企业以后有事直接找你' }
      ]
    },

    /* --- C5 要素与资金配置（科员：项目材料在手上转）--- */
    {
      id: 'united.C5.a', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '侨资项目材料，转一圈多几条意见',
      body: '一个侨资项目要落地，侨商那边催着签约，招商部门要改投资额，国土那边说选址还得再核。材料在你手上转了几圈，每圈都多几条意见。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把各家意见整理成对照表，标出分歧点，报分管开一次碰头会一次说清' },
        { tier: 'good', mods: {}, text: '按最新意见改一版，未定的项单列，先报上去' },
        { tier: 'pass', mods: {}, text: '照上一版改个日期交上去' },
        { tier: 'poor', mods: {}, text: '谁催得急按谁的意见改，先把材料送出去' }
      ]
    },

    /* --- D2 前置把关（分管副职：座谈会议题怎么定）--- */
    {
      id: 'united.D2.a', affair: 'service', phase: 2, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '民企座谈会前摸底，问题还是那几条',
      body: '座谈会前摸底，企业提的问题集中在融资、用工和检查频次上，有几条是往年提过、一直没解决的。会上要是照本宣科，企业下次就不来了。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把往年提过未解决的筛出来，逐条标办理进展，会上先答这几条，其余现场交办' },
        { tier: 'good', mods: {}, text: '按问题分类整理，会上请相关部门到场答，答不了的承诺期限' },
        { tier: 'pass', mods: {}, text: '按老套路安排几家发言，会后出个简报' },
        { tier: 'poor', mods: {}, text: '只请几家关系好的企业，把会开得热闹点' }
      ]
    },

    /* --- D6 监督问责（分管副职：宗教场所那根红线）--- */
    {
      id: 'united.D6.a', affair: 'executive', phase: 6, roles: ['D'], size: 1.5, cluster: 'culture',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '宗教场所活动超范围，有人反映上来',
      body: '有人反映一处宗教场所办了超出范围的活动，还收了捐赠。场所负责人说是信众自发，街道说不知情。上级要{days}内报处置意见。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '会同宗教事务部门现场核查，按条例定性，该纠正的限期纠正，涉违法的移送，一并报' },
        { tier: 'good', mods: {}, text: '先核实活动范围和收款情况，形成核查报告，报上级定处置口径' },
        { tier: 'pass', mods: {}, text: '让街道去谈一次话，让场所自己整改' },
        { tier: 'poor', mods: { overreach: true }, text: '让街道直接把人清走，别闹大，事后补个说明' }
      ]
    },

    /* --- M3 决策拍板（正职：界别之间的名额平衡）--- */
    {
      id: 'united.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社会各界人士安排名额，几个界别都不满意',
      body: '换届要安排社会各界人士进班子，名额有限，几个界别都递了人选。教育界说有代表性，医卫界说基层贡献大，工商联说企业家不能少。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按结构要求和界别人数、人选条件排一遍，理由写清报上级，同时逐界别沟通' },
        { tier: 'good', mods: {}, text: '先定结构和原则，人选让各界别自己推，部里统一平衡' },
        { tier: 'pass', mods: {}, text: '按上一届的界别比例套，人选换一下' },
        { tier: 'poor', mods: {}, text: '谁找的人多给谁，剩下的下次再说' }
      ]
    },

    /* --- M5 要素与资金配置（正职：纾困资金给谁）--- */
    {
      id: 'united.M5.a', affair: 'service', phase: 5, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '纾困资金给谁，几家商会都递名单',
      body: '一笔民营企业纾困资金要落地，几家商会都递了名单，有的还附了企业家的「情况说明」。钱不多，给谁不给谁，背后都是人情。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按纾困条件定门槛，名单交叉比对，一家一家核经营和用工情况，定完公示' },
        { tier: 'good', mods: {}, text: '按商会推荐和部门掌握的情况各占一半，报班子定' },
        { tier: 'pass', mods: {}, text: '按商会报的名单平均分，省得得罪人' },
        { tier: 'poor', mods: { corrupt: true }, text: '按打招呼的先后和轻重给，剩下的明年再说' }
      ]
    },

    /* --- E5 要素与资金配置（常务副职：外事接待的规格与人情）--- */
    {
      id: 'united.E5.a', affair: 'service', phase: 5, roles: ['E'], size: 1.5, cluster: 'culture',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '海外侨团来访，接待规格定不下来',
      body: '一个海外侨团要来访问，团里有几位在当地有点影响。接待规格、谁出面、看不看项目，几家单位意见不一，行程已经改了几稿。 对方要求{days}内回话。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按外事接待规定定规格，只安排与本地产业相关的考察，行程一次定死不再改' },
        { tier: 'good', mods: {}, text: '按对口部门接待，班子出一副职出面，行程压到半天' },
        { tier: 'pass', mods: {}, text: '照上次侨团来访的方案套一遍' },
        { tier: 'poor', mods: {}, text: '把行程排满、层层陪同，显得重视' }
      ]
    }

  ], 'united');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
