/* ============================================================================
 * L5-content / event-types.js —— 一次性事件类型注册表（重构第二波·类型层）
 * ----------------------------------------------------------------------------
 * 设计稿第二、五、六节：事务类型 = 节点序列 + 实情先验 + 线索词汇 + 事件钩子；
 * 单节点事务（一次性事件）是多节点事务（项目链）的退化情形。
 * 口诀：类型管结构、部门管味道、层级管切面。现有 2000+ 模板的身份是
 * 「类型 × 层级」内容包，正文与选项文案已原样收割进 L5-content/harvest/。
 *
 * 本文件只写结构：每个类型一个「办理」节点，声明实情维度、先验基准、
 * 线索词汇（玩家只见线索不见真值）与事件钩子。动作集沿用全局四动作
 * （verify 核 / condition 折中 / defer 拖 / push 抢推；conceal 仅重考卡），
 * 选项与档位的对应关系由 event-catalog.js 按位派生；结算自第四波起走
 * mattertype.oneOffOf（动作×实情查矩阵），先验已整体重调——
 * 差档真实可达（单维 4%~15%、双维合并 11%~19%），排雷与冒进才有分量；
 * 原先验多数类型差档不可达，verify 永远白核、阶梯倒挂。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.svc.mattertype;
  var E = ST.content.eventTypes = {};

  /* 线索词汇按 节点×维度×成色档 归档；玩家只读线索，真值由先验掷点。 */
  function clues(table) { return { handle: table }; }

  /* ---- 承办核验·办文：材料口径与程序衔接，烂在数字和依据上 ---- */
  E['handling-doc'] = M.define({
    key: 'handling-doc', label: '承办核验·办文', family: 'gen',
    nodes: [{ id: 'handle', label: '办理', dims: ['calc'] }],
    priors: { calc: { base: 0.6, spread: 0.26 } },
    clues: clues({ calc: {
      good: ['材料口径前后对得上，依据都注了出处。', '该附的说明都在，数字能一路追到原始台账。'],
      mid: ['口径大体规矩，个别表述含糊，经得起一般性追问。', '依据基本齐全，只有一两处出处写得笼统。'],
      bad: ['几处关键数字对不上原始台账，口径是临时圆的。', '依据注得含糊，追问下去多半接不上。'] } }),
    hooks: {}
  });

  /* ---- 承办核验·资金：钱的进出，水分常挂在配套和兑付上 ---- */
  E['handling-fund'] = M.define({
    key: 'handling-fund', label: '承办核验·资金', family: 'liv',
    nodes: [{ id: 'handle', label: '办理', dims: ['fund', 'calc'] }],
    priors: { fund: { base: 0.58, spread: 0.26 }, calc: { base: 0.64, spread: 0.22 } },
    clues: clues({
      fund: {
        good: ['每笔资金来源都落到了具体科目，配套缺口有安排。', '支付凭证和预算指标一一对应，没有说不清去向的钱。'],
        mid: ['资金来源大体能对上，配套部分写得笼统。', '主要科目清楚，零星支出还在补手续。'],
        bad: ['配套资金基本挂在纸上，来源经不起对账。', '几笔大额支出只有口头说法，见不到原始凭据。'] },
      calc: {
        good: ['金额测算按实际口径重算过，经得起逐笔核对。', '申报数与合同、票据能对上。'],
        mid: ['测算口径还算规矩，敏感项集中在个别单价上。', '数字大体可信，个别汇总口径有待统一。'],
        bad: ['金额按最好的情形凑的，一核就穿。', '申报数和台账差着一截，差额说不清。'] } }),
    hooks: {}
  });

  /* ---- 承办核验·现场：实物与运行状况，烂在工程量和签证上 ---- */
  E['handling-site'] = M.define({
    key: 'handling-site', label: '承办核验·现场', family: 'eng',
    nodes: [{ id: 'handle', label: '办理', dims: ['build', 'calc'] }],
    priors: { build: { base: 0.6, spread: 0.26 }, calc: { base: 0.66, spread: 0.2 } },
    clues: clues({
      build: {
        good: ['现场状况和上报口径对得上，关键工序都按规范走了。', '实物量与记录一致，没有抢工赶工的痕迹。'],
        mid: ['现场总体正常，个别部位存在抢工痕迹。', '实物大体相符，零星整改项没有销号。'],
        bad: ['实际状况和上报的口径对不上，隐蔽工程有赶工迹象。', '关键环节的记录压着没报，现场一看就露馅。'] },
      calc: {
        good: ['工程量按签证逐项核定，计量有据可查。', '测算与图纸、变更记录一致。'],
        mid: ['计量大体清楚，个别签证还在补办。', '工程量口径基本一致，边缘部分有待核。'],
        bad: ['工程量是按申报数报的，签证撑不住。', '计量口径越对越糊，几笔大项对不上图纸。'] } }),
    hooks: {}
  });

  /* ---- 审批许可：准入与要件，烂在条件虚化和带病申报上 ---- */
  E['approval'] = M.define({
    key: 'approval', label: '审批许可', family: 'gen',
    nodes: [{ id: 'handle', label: '办理', dims: ['calc', 'fund'] }],
    priors: { calc: { base: 0.62, spread: 0.24 }, fund: { base: 0.6, spread: 0.26 } },
    clues: clues({
      calc: {
        good: ['申报要件齐全，前置手续都有有权机关的书面意见。', '材料要件逐项可核，没有缺项。'],
        mid: ['要件基本齐备，个别前置还在补办。', '申报口径规矩，边缘条件写得笼统。'],
        bad: ['要件是凑出来的，前置手续没走完就想先办。', '关键条件只有口头承诺，书面依据拿不出。'] },
      fund: {
        good: ['资金安排已落实，出资方出具了书面意见。', '投入来源清楚，与申报规模匹配。'],
        mid: ['资金大体有谱，来源表述笼统。', '出资意向有了，落实文件还没到。'],
        bad: ['资金缺口靠承诺填，落实文件一张没有。', '申报规模和真实出资能力差着量级。'] } }),
    hooks: {}
  });

  /* ---- 统计报送：数字往上走，最容易越写越好 ---- */
  E['stats-report'] = M.define({
    key: 'stats-report', label: '统计报送', family: 'gen',
    nodes: [{ id: 'handle', label: '办理', dims: ['calc'] }],
    priors: { calc: { base: 0.58, spread: 0.26 } },
    clues: clues({ calc: {
      good: ['数据与原始报表、交叉校验资料一致，修订记录完整。', '口径统一，能逐级追到基层填报。'],
      mid: ['数据大体可信，个别口径有待统一。', '汇总过程清楚，边缘项还有出入。'],
      bad: ['数据和原始报表对不上，差异说不清。', '增速好得反常，交叉校验一核就露馅。'] } }),
    hooks: {}
  });

  /* ---- 信访诉求：群众身边的事，烂在办结回访上 ---- */
  E['petition'] = M.define({
    key: 'petition', label: '信访诉求', family: 'liv',
    nodes: [{ id: 'handle', label: '办理', dims: ['build'] }],
    priors: { build: { base: 0.6, spread: 0.26 } },
    clues: clues({ build: {
      good: ['诉求事项已经实际解决，回访记录当事人签了字。', '办理过程留痕，答复和实际交付一致。'],
      mid: ['主要诉求有了着落，个别事项还在跟进。', '答复已发，实际解决程度有待回访。'],
      bad: ['转办和自动回复被算成了实际解决。', '诉求没办完就填了办结，回访多半要翻车。'] } }),
    hooks: {}
  });

  /* ---- 督查督办：上面盯的事，烂在销号和整改范围上 ---- */
  E['supervision'] = M.define({
    key: 'supervision', label: '督查督办', family: 'gen',
    nodes: [{ id: 'handle', label: '办理', dims: ['build', 'calc'] }],
    priors: { build: { base: 0.60, spread: 0.26 }, calc: { base: 0.62, spread: 0.24 } },
    clues: clues({
      build: {
        good: ['整改现场核过，范围与交办清单一致。', '实物整改到位，回报证据齐全。'],
        mid: ['整改大体推进，个别事项还没销号。', '现场看过一半，其余靠台账。'],
        bad: ['销号靠发文凑，现场整改没有发生。', '两次销号的范围对不上，实物一核就穿。'] },
      calc: {
        good: ['整改台账与交办清单一一对应。', '销号依据逐项可查。'],
        mid: ['台账基本齐整，个别事项口径待统一。', '销号材料大体有据。'],
        bad: ['台账把不同范围的整改混在一起算。', '销号依据是临时补的，对不上交办清单。'] } }),
    hooks: { exposureGate: { risky: 3, audit: 5 } }
  });

  /* ---- 应急处置：时间紧、事项本身急，实情方差小 ---- */
  E['emergency'] = M.define({
    key: 'emergency', label: '应急处置', family: 'eng',
    nodes: [{ id: 'handle', label: '办理', dims: ['build'] }],
    priors: { build: { base: 0.66, spread: 0.2 } },
    clues: clues({ build: {
      good: ['险情信息已经核实，处置力量与需求匹配。', '报送口径与现场一致，衔接顺畅。'],
      mid: ['信息基本清楚，个别环节还在核实。', '处置在推进，资源缺口有待补。'],
      bad: ['险情口径是压着报的，实际状况更重。', '处置力量和需求对不上，衔接有断点。'] } }),
    hooks: { exposureGate: { risky: 3, audit: 6 } }
  });

  /* ---- 廉政陷阱：围猎与说情，任何不当选择直接挂审计风险 ---- */
  E['integrity-trap'] = M.define({
    key: 'integrity-trap', label: '廉政陷阱', family: 'gen',
    nodes: [{ id: 'handle', label: '办理', dims: ['build'] }],
    priors: { build: { base: 0.6, spread: 0.26 } },
    clues: clues({ build: {
      good: ['往来是正常工作接触，没有额外好处。', '对方诉求在职责范围内，可以按程序办。'],
      mid: ['往来有些热络，还没到说不清的地步。', '对方热情过头，诉求尚在边缘。'],
      bad: ['好处已经递到手里，诉求明显越界。', '对方话里有话，退路正在被堵。'] } }),
    hooks: { exposureGate: { risky: 2, audit: 2 } }
  });

  /* ---- 窗口服务：群众办事体验，烂在流程断点上 ---- */
  E['window-service'] = M.define({
    key: 'window-service', label: '窗口服务', family: 'liv',
    nodes: [{ id: 'handle', label: '办理', dims: ['build'] }],
    priors: { build: { base: 0.62, spread: 0.24 } },
    clues: clues({ build: {
      good: ['办事流程走得通，材料一次性告知清楚。', '窗口办件和系统记录一致。'],
      mid: ['流程基本顺畅，个别环节要多跑一次。', '办件大体正常，零星积压。'],
      bad: ['流程卡在衔接上，群众反复跑腿。', '办件积压和系统记录对不上。'] } }),
    hooks: {}
  });

  /* ---- 文书档案：归档、保密与用印，烂在手续缺项上 ---- */
  E['clerical'] = M.define({
    key: 'clerical', label: '文书档案', family: 'gen',
    nodes: [{ id: 'handle', label: '办理', dims: ['calc'] }],
    priors: { calc: { base: 0.62, spread: 0.24 } },
    clues: clues({ calc: {
      good: ['卷目、清单与实物一一对应。', '手续齐全，签字链完整。'],
      mid: ['大体齐整，个别卷目待补。', '手续基本清楚，边缘项待核。'],
      bad: ['清单和实物对不上，缺卷去向不明。', '手续有缺项，签字链断了。'] } }),
    hooks: {}
  });

  /* ---- 会议审议：拟稿→审议双节点（第三波）。
   * 拟稿节点是承办端的材料成色（写没写实情），审议节点是会上看到的口径；
   * session:'both' 声明该类型事务默认走党委+政府双会（meeting.route 的类型默认，
   * 逐模板覆盖仍在 L0-config/meetings.js）。 */
  E['deliberation'] = M.define({
    key: 'deliberation', label: '会议审议', family: 'gen', session: 'both',
    nodes: [{ id: 'draft', label: '拟稿', dims: ['calc'] },
            { id: 'deliberate', label: '审议', dims: ['calc'] }],
    /* 先验放宽（第三波）：拟稿实情 = base±spread 后再按动作修正
     * （verify +0.12 / condition −0.04 / defer 0 / push −0.14）。
     * 原 0.68±0.18 在 verify 下区间 [0.62,0.98]，bad 档不可达，追责链成死代码；
     * 放宽到 0.58±0.26 后：核实必救回、折中约两成烂、拖延约一成半烂。
     * 该先验此前从未被运行时掷点（一次性事件走旧结算桥），放宽无回归面。 */
    priors: { calc: { base: 0.58, spread: 0.26 } },
    clues: {
      draft: { calc: {
        good: ['材料按原始台账核过，不同意见都写进了底稿。', '依据充分，口径经得起逐条追问。'],
        mid: ['材料基本清楚，个别数据待核。', '口径大体规矩，边缘表述含糊。'],
        bad: ['底稿只写了一面之词，分歧被隐去。', '数据是按最好情形凑的，追问下去接不上。'] } },
      deliberate: { calc: {
        good: ['议题材料事实清楚，不同意见都已列明。', '材料依据充分，程序衔接没有断点。'],
        mid: ['材料大体清楚，个别数据待核。', '意见大体列明，边缘表述含糊。'],
        bad: ['议题材料口径单边，分歧被略过。', '数据当会被追问，程序有跳步。'] } }
    },
    hooks: {}
  });

  /* ---- 规划调研：谋划与评估，方案最容易写得美 ---- */
  E['planning'] = M.define({
    key: 'planning', label: '规划调研', family: 'gen',
    nodes: [{ id: 'handle', label: '办理', dims: ['calc'] }],
    priors: { calc: { base: 0.58, spread: 0.26 } },
    clues: clues({ calc: {
      good: ['测算按中间情形重算过，假设留了余地。', '调研样本有代表性，结论不脱离数据。'],
      mid: ['测算口径还算规矩，敏感假设集中。', '样本大体够用，个别结论偏乐观。'],
      bad: ['目标按最好情形顶格写，经不起追问。', '样本专挑条件好的，结论先于调研。'] } }),
    hooks: {}
  });

  /* ---- 人事考核：评价与程序，烂在材料与实绩脱节上 ---- */
  E['hr-eval'] = M.define({
    key: 'hr-eval', label: '人事考核', family: 'gen',
    nodes: [{ id: 'handle', label: '办理', dims: ['calc', 'build'] }],
    priors: { calc: { base: 0.62, spread: 0.24 }, build: { base: 0.6, spread: 0.26 } },
    clues: clues({
      calc: {
        good: ['考核材料与实绩记录一一对应。', '评分有据，程序走得完整。'],
        mid: ['材料大体齐整，个别项待补。', '评分口径基本一致。'],
        bad: ['材料是按印象补写的，实绩对不上。', '评分口径前后不一。'] },
      build: {
        good: ['实绩核过，当事人认可。', '日常表现有记录可查。'],
        mid: ['实绩大体清楚，个别项待核。', '表现评价基本客观。'],
        bad: ['实绩是包装出来的，一核就穿。', '评价和日常记录两套说法。'] } }),
    hooks: {}
  });

  /* ---- 项目督查卡：项目入口与督查，烂在资金和执行上 ---- */
  E['project-card'] = M.define({
    key: 'project-card', label: '项目督查卡', family: 'eng',
    nodes: [{ id: 'handle', label: '办理', dims: ['fund', 'build'] }],
    priors: { fund: { base: 0.6, spread: 0.26 }, build: { base: 0.62, spread: 0.24 } },
    clues: clues({
      fund: {
        good: ['项目资金逐笔落实，配套有明确安排。', '投资进度与拨付一致。'],
        mid: ['资金大体落实，配套表述笼统。', '拨付基本正常，零星待核。'],
        bad: ['资金缺口挂在承诺上，拨付对不上进度。', '配套没有着落，开工就要停摆。'] },
      build: {
        good: ['形象进度和监理日志对得上。', '实物量与上报口径一致。'],
        mid: ['进度总体正常，个别部位抢工。', '实物大体相符，整改项未销号。'],
        bad: ['进度是按上报数写的，现场对不上。', '关键工序记录缺失，验收过不去。'] } }),
    hooks: {}
  });

  /* ---- 衍生联动：由其他事务派生的节点，实情随母事项 ---- */
  E['linkage-derive'] = M.define({
    key: 'linkage-derive', label: '衍生联动', family: 'gen',
    nodes: [{ id: 'handle', label: '办理', dims: ['build', 'calc'] }],
    priors: { build: { base: 0.6, spread: 0.26 }, calc: { base: 0.66, spread: 0.20 } },
    clues: clues({
      build: {
        good: ['派生事项与母事项口径一致。', '衔接清楚，责任明确。'],
        mid: ['大体衔接，个别环节待核。', '口径基本一致。'],
        bad: ['派生口径和母事项对不上。', '衔接有断点，责任说不清。'] },
      calc: {
        good: ['数据与母事项台账一致。', '测算依据清楚。'],
        mid: ['数据大体一致，边缘项待核。', '口径基本统一。'],
        bad: ['数据和母事项差着一截。', '口径是临时凑的。'] } }),
    hooks: {}
  });

  /* ---- 跟进办理：跨月业务的接续节点，实情随前次选择 ---- */
  E['followup'] = M.define({
    key: 'followup', label: '跟进办理', family: 'gen',
    nodes: [{ id: 'handle', label: '办理', dims: ['build'] }],
    priors: { build: { base: 0.6, spread: 0.26 } },
    clues: clues({ build: {
      good: ['前次办理的事项有实际进展，材料齐全。', '接续清楚，承诺事项在兑现。'],
      mid: ['有所推进，个别承诺还在路上。', '进展基本属实，边缘项待核。'],
      bad: ['前次办结是虚的，接续全靠圆场。', '承诺事项没有兑现，痕迹对不上。'] } }),
    hooks: {}
  });

  /* 供对账与投放层读取的类型清单 */
  E.keys = Object.keys(E).filter(function (k) { return E[k] && E[k].key; });
})(typeof window !== 'undefined'
  ? (window.ST = window.ST || {})
  : (global.ST = global.ST));
