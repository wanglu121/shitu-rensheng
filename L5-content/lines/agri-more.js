/* ============================================================================
 * L5-content/lines/agri-more.js —— 农业农村线 补写 6 张（薄条线加密）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'agri'。
 * 与原 agri.js 的 8 张错开题材：农机补贴代办、养殖粪污、储备化肥出库、
 * 耕地「非粮化」整改、灾后保险理赔口径、户厕改造验收与尾款。
 * 本线味道不变：农时等不了人，地界说不清理还乱；钱从手上过，字往下签，
 * 每一张都有人盯着你那一笔。
 * 6 张：C×3（C1/C4/C5）、D×2（D4/D5）、M×1（M3）。
 * 变体字母按「格」续排（含 spec-gap.js 借用本线条目的格）：
 *   C1 已有 a/b→c；C4 已有 a→b；C5 已有 a→b；
 *   D4 无→a；D5 无→a；M3 无→a。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：补贴材料初审）--- */
    {
      id: 'agri.C1.c', affair: 'clerical', line: 'agri', phase: 1, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '农机补贴集中申报，一家经销商代办了一大摞',
      body: '农机购置补贴集中申报交给你初审，{days}内要审完。一家经销商替{place}几十户统一代办，发票和身份证复印件齐得像同一台打印机出来的，补贴打到谁的卡上材料里看不出来。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按机身编号逐台核对，电话问农户本人知情与否，批量代办的那批实地走访' },
        { tier: 'good', mods: {}, text: '大件机具逐台核，小件抽查，存疑的记进底册' },
        { tier: 'pass', mods: {}, text: '按报送材料汇总，备注「以核实为准」' },
        { tier: 'poor', mods: {}, text: '整摞签字，省得得罪经销商，让他自己补材料' }
      ]
    },

    /* --- C4 审批执行（科员：养殖粪污投诉）--- */
    {
      id: 'agri.C4.b', affair: 'service', line: 'agri', phase: 4, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '养猪场粪水流进排水沟，下游几户不放心吃水',
      body: '一家规模养猪场的粪水淌进排水沟，下游{place}几户的水井受了影响，代表来反映好几趟。畜牧口说该场手续齐全，环保说没到立案标准，这条子转到你手上，{days}内要给答复。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '会同环保取水送检，责令场方截污建储粪池，限期把结论书面答复村民' },
        { tier: 'good', mods: {}, text: '先让场里临时封堵排口，水样送检，约双方坐下来谈补偿' },
        { tier: 'pass', mods: {}, text: '转给乡镇调解，检测的事等忙过这阵再说' },
        { tier: 'poor', mods: {}, text: '说手续是合法的，等水真喝出毛病再来反映' }
      ]
    },

    /* --- C5 要素与资金配置（科员：储备化肥出库）--- */
    {
      id: 'agri.C5.b', affair: 'clerical', line: 'agri', phase: 5, roles: ['C'], size: 0.5, cluster: 'supply',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '储备化肥应急投放，仓库账实差了几十吨',
      body: '上级调度一批应急化肥从{place}储备库投放，保管员说台账和实数差着几十吨，盘点表{days}前才签过字。出库单压在你手上，等着化肥下地的乡镇天天来催。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '暂停出库重新盘点，查明差异原因再排投放，台账问题单独上报' },
        { tier: 'good', mods: {}, text: '先按现场清点的实数出库，差额列清单限期查' },
        { tier: 'pass', mods: {}, text: '按台账签了再说，投放完了慢慢对' },
        { tier: 'poor', mods: {}, text: '先放货救人紧，库存的事翻篇就平了' }
      ]
    },

    /* --- D4 审批执行（分管副职：非粮化整改）--- */
    {
      id: 'agri.D4.a', affair: 'executive', line: 'agri', phase: 4, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '基本农田种上果树，限期恢复的通知发不发',
      body: '卫星图斑指出一块基本农田改了果园，村里说是前年动员种的，果树刚挂果。上级限{days}内整改到位，村干部说挖树就要出事，反映最凶的{person}正是当年签字的受益户。',
      slots: { days: { kind: 'days' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '查图斑时间和动员责任，新旧问题分开，定分步恢复和青苗补助方案并公示' },
        { tier: 'good', mods: {}, text: '先止住新增，存量的谈妥恢复时序和补助再动手' },
        { tier: 'pass', mods: {}, text: '把通知转给乡镇，怎么恢复何时恢复让乡镇自己拿主意' },
        { tier: 'poor', mods: {}, text: '连夜组织砍树，拍照报上级销号再说' }
      ]
    },

    /* --- D5 要素与资金配置（分管副职：保险理赔）--- */
    {
      id: 'agri.D5.a', affair: 'service', line: 'agri', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '灾后保险理赔定三成，农户说庄稼全泡光了',
      body: '报灾之后保险公司下来查勘，定的受灾比例比乡里报的低一截，农户说地都泡光了怎么才算三成。涉及理赔{money}，名单要公示，上级要{days}内给出协调结果。',
      slots: { money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '组织乡、村、保险三方联合复勘，按条款重定比例并公示，口径分歧书面上报' },
        { tier: 'good', mods: {}, text: '抽几块受灾最重的田块联合复量，按双方认可的比例执行' },
        { tier: 'pass', mods: {}, text: '先按保险公司定的数兑付，农户意见登记在案' },
        { tier: 'poor', mods: {}, text: '做工作让农户先认了，许诺明年投保给倾斜' }
      ]
    },

    /* --- M3 决策拍板（正职：改厕验收与尾款）--- */
    {
      id: 'agri.M3.a', affair: 'executive', line: 'agri', phase: 3, roles: ['M'], size: 1.0, cluster: 'agri_water',
      source: 'key', urgency: 1, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '户厕改造验收不合格，尾款拨不拨要拍板',
      body: '户厕改造还差折{money}的任务没过验收，财政说不合格的户不拨尾款，施工方说验收标准太严，乡里报的进度两边都不认。{days}后要向上级报整体进度，会上等你定调。',
      slots: { money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '先联合复核几户统一验收标准，欠账列清单交办，尾款与复验结果挂钩' },
        { tier: 'good', mods: {}, text: '验收分档放宽，先把量干完，尾款复验后再结' },
        { tier: 'pass', mods: {}, text: '压乡镇限期完工，尾款先挂着' },
        { tier: 'poor', mods: {}, text: '数字先报满，验收的事等检查来了再说' }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
