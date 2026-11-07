/* ============================================================================
 * L5-content / events-sample.js —— M2 前置：6 选 3 事件屏的示范数据
 * ----------------------------------------------------------------------------
 * ⚠ 这不是正式事件内容。正式事件由 3.5.5 生成引擎 + 3.5.14 矩阵产出（M2）。
 *   这里只给 12 条手工样例，用来把「6 选 3」的交互骨架跑通、方便你验收排版。
 *
 * 结构：{ id, source, urgency, decay, title, body, opts:[{ text, tier, d }] }
 *   source  : bureau 上级下发 / people 民生诉求 / cross 跨部门转交 /
 *             incident 突发事件 / key 重点事项（项目链节点，不可跳过）
 *   urgency : 2 急 / 1 平
 *   decay   : true = 易恶化（拖着不办会自己变烂，卡片上打「易恶化」标签）
 *   tier    : 结算档位 poor/pass/good/great（决定结算条上的措辞与配色）
 *   d       : 属性Δ与风险Δ（M2 起改由 L0-config/settle.js 计算，这里手写）
 *
 * ⚠ 日常事件不给政绩（pol）。政绩是长期结果，只由 3.5.17 项目链的阶段性结算产出
 *   （立项→开工→建成→达产，每阶段差−2/合格+2/良好+6/优秀+11 × S × panelCoef）。
 *   日常事务影响的是「当年绩效」（4.1）与面板指标，不是政绩台账 —— 否则一年 36 件
 *   各给 1~9 点，38 年可堆到三千多，而 6.9 的 Bz 处级分母只有 60，政绩项永远钉在 1.0。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var C = ST.content = ST.content || {};

  C.eventSources = {
    bureau:   { name: '上级下发', cls: 'src-bureau' },
    people:   { name: '民生诉求', cls: 'src-people' },
    cross:    { name: '跨部门转交', cls: 'src-cross' },
    incident: { name: '突发事件', cls: 'src-incident' },
    key:      { name: '重点事项', cls: 'src-key' }
  };

  C.sampleEvents = [
    {
      id: 'S01', decay: true, source: 'bureau', urgency: 2,
      title: '关于城东片区改造资金被挪用的核查',
      body: '市审计局转来线索：城东片区改造专项资金中，有 430 万元流向与工程无关的账户。要求本地在十五个工作日内反馈核查结果。这笔钱当初是你上一任签的字，账目上的经手人现在在财政局。',
      opts: [
        { text: '立即成立核查组，暂停后续拨付', tier: 'good', d: { rep: 3, sub: 2, net: -1, risk: -4 } },
        { text: '先内部核实，视情况再决定是否上报', tier: 'pass', d: { rep: 0, sub: 0, risk: 2 } },
        { text: '压一压，拖过这个月再说', tier: 'poor', d: { rep: -4, sub: -1, risk: 12 } }
      ]
    },
    {
      id: 'S02', source: 'people', urgency: 2,
      title: '个别脱贫户出现返贫风险',
      body: '防返贫监测系统亮起红灯：几户刚脱贫的农户因大病和意外事故收入骤降，眼看要重新滑回贫困线以下。其中一户的户主上周到镇上找过两次，被值班人员劝回去了。',
      opts: [
        { text: '精准帮扶，开发公益性岗位', tier: 'good', d: { rep: 3, sub: 1, health: -1 } },
        { text: '完善监测机制，动态管理', tier: 'pass', d: { rep: 1 } },
        { text: '简单走访慰问了事', tier: 'poor', d: { rep: -3, risk: 2 } }
      ]
    },
    {
      id: 'S03', decay: true, source: 'incident', urgency: 2,
      title: '老城区一处危房凌晨开裂',
      body: '凌晨三点，老城区一处三层砖木结构住房墙体开裂，已疏散 11 户 32 人。房主情绪激动，说房子是祖宅，不肯签搬迁协议。现场围了二十多个人，有人在拍视频。',
      opts: [
        { text: '赶赴现场，先安置后谈补偿', tier: 'good', d: { rep: 4, sub: 2, health: -3 } },
        { text: '派分管副职到场处理', tier: 'pass', d: { rep: 1, sub: 0 } },
        { text: '电话指示，等天亮再看', tier: 'poor', d: { rep: -4, sub: -2, risk: 6 } }
      ]
    },
    {
      id: 'S04', decay: true, source: 'cross', urgency: 1,
      title: '市场监管局请求联合整治保健品会销',
      body: '邻县发生一起老年人保健品会销纠纷，涉事公司在我们县也有门店。市场监管局希望由政府办牵头，联合公安、卫健搞一次专项整治，需要你这边出协调意见。',
      opts: [
        { text: '同意牵头，明确分工与时限', tier: 'good', d: { rep: 2, net: 2, sub: 1 } },
        { text: '让市场监管局自己牵头', tier: 'pass', d: { net: -1 } },
        { text: '不接这个口子', tier: 'poor', d: { net: -3, rep: -1 } }
      ]
    },
    {
      id: 'S05', source: 'people', urgency: 1,
      title: '城区新小学学位不足，家长联名写信',
      body: '城区两所小学今年一年级报名超员 300 余人，家长联名写信要求解决。教育局的方案是临时借用职业学校教室，但家长不认可，说「借的地方没有操场」。',
      opts: [
        { text: '协调职校腾挪 + 承诺两年内新建', tier: 'good', d: { rep: 2 } },
        { text: '按教育局方案先过渡', tier: 'pass', d: { rep: 0 } },
        { text: '让教育局自行答复家长', tier: 'poor', d: { rep: -2, risk: 3 } }
      ]
    },
    {
      id: 'S06', source: 'bureau', urgency: 1,
      title: '关于报送上半年重点工作进展的通知',
      body: '市政府办要求各单位报送上半年重点工作进展，格式有严格模板，下周三前截止。你手上关于产业园区的那部分材料，统计口径和市里要求的不太一样。',
      opts: [
        { text: '按市里口径重做一遍', tier: 'good', d: { sub: 2, health: -1 } },
        { text: '沿用本地口径，附说明', tier: 'pass', d: { sub: 0 } },
        { text: '让科室照抄去年的', tier: 'poor', d: { sub: -2, risk: 4 } }
      ]
    },
    {
      id: 'S07', decay: true, source: 'cross', urgency: 1,
      title: '自然资源局请求协调一宗地块权属争议',
      body: '城南一宗 12 亩地块，两个村都主张权属，已经僵了半年。自然资源局不敢单方面确权，希望政府出面协调。两个村的支书是远房亲戚，这事在县里传得挺开。',
      opts: [
        { text: '召开专题协调会，按历史档案定界', tier: 'good', d: { rep: 2, sub: 2, net: 1 } },
        { text: '暂缓确权，等两村自行协商', tier: 'pass', d: { rep: 0 } },
        { text: '倾向一方，尽快了结', tier: 'poor', d: { rep: -3, risk: 8 } }
      ]
    },
    {
      id: 'S08', source: 'incident', urgency: 1,
      title: '网上出现本地水质超标传言',
      body: '本地论坛和短视频平台出现「自来水发黄、检出超标」的说法，转发量已经过千。自来水公司说水质检测全部合格，但化验单还没对外公布。',
      opts: [
        { text: '当天公布检测数据并开放水厂参观', tier: 'good', d: { rep: 4, risk: -3 } },
        { text: '发布简短辟谣通告', tier: 'pass', d: { rep: 1 } },
        { text: '不作回应，等热度过去', tier: 'poor', d: { rep: -5, risk: 6 } }
      ]
    },
    {
      id: 'S09', decay: true, source: 'people', urgency: 1,
      title: '老旧小区加装电梯，一楼住户反对',
      body: '某小区 3 号楼 12 户同意加装电梯，一楼两户坚决反对，说影响采光和房价。双方已经在楼道里吵过两次，社区调解失败。',
      opts: [
        { text: '按政策给一楼补偿方案，再推进', tier: 'good', d: { rep: 2, health: -1 } },
        { text: '按多数意见推进', tier: 'pass', d: { rep: -1 } },
        { text: '搁置，让街道自己处理', tier: 'poor', d: { rep: -2, sub: -1 } }
      ]
    },
    {
      id: 'S10', source: 'bureau', urgency: 1,
      title: '市里要求上报一个可复制推广的经验',
      body: '市改革办要求每个县报一个「可复制推广」的基层治理经验，年底要汇编成册。你手上正好有一个网格化管理的做法，但数据还不完整。',
      opts: [
        { text: '组织专班补齐数据，认真报一个', tier: 'good', d: { sub: 1 } },
        { text: '把材料整理一下报上去', tier: 'pass', d: {} },
        { text: '随便凑一篇', tier: 'poor', d: { risk: 3 } }
      ]
    },
    {
      id: 'S11', source: 'cross', urgency: 1,
      title: '卫健局请求追加防疫物资预算',
      body: '卫健局报上来一份追加预算，金额比去年同期高出四成，理由是「应对秋冬季可能出现的聚集性疫情」。财政局长在会上的态度是「先压一压」。',
      opts: [
        { text: '先核实际库存与需求，再批一半', tier: 'good', d: { sub: 2, rep: 1 } },
        { text: '全额批准', tier: 'pass', d: { sub: -1 } },
        { text: '直接退回', tier: 'poor', d: { sub: -2, rep: -1, risk: 5 } }
      ]
    },
    {
      id: 'S12', source: 'key', urgency: 2,
      title: '县城外环连接线工程 · 开工建设',
      body: '外环连接线的立项、征地、招标都已走完，本月正式开工。这条线打通后，城区到高速口从 40 分钟压到 12 分钟。开工仪式定在下周三，施工方希望你能到场。',
      /* 3.5.17 项目链阶段结算：政绩 = 档位基准(差−2/合格+2/良好+6/优秀+11) × S。
       * 本件为「大项目 S=1.5」的开工建设阶段 → 良好 6×1.5=9、合格 2×1.5=3、差 −2×1.5=−3。
       * 注意：政绩不乘 panelCoef（那是面板与经济量级用的），只乘 S。 */
      opts: [
        { text: '到场开工，现场办公解决征拆遗留', tier: 'good', d: { pol: 9, rep: 3, health: -2 } },
        { text: '委托分管副职到场', tier: 'pass', d: { pol: 3, rep: 0 } },
        { text: '不出席，按程序推进', tier: 'poor', d: { pol: -3, rep: -1 } }
      ]
    }
  ];

  /* 取月度 6 件（M2 会换成 3.5.5 生成引擎） */
  /* 放一放后「出池」概率：按来源类型给基础权重，每被放一次累积一次
   *   —— 3.5.12 的精神：拖着不办的事要么恶化、要么自己走掉，不是免费跳过 */
  C.skipDropRate = { incident: 0.40, bureau: 0.35, people: 0.25, cross: 0.30, key: 0 };

  /* 项目链节点（重点事项）只发给做得了大项目的人：科员/主任科员（lv0–1）没有这个权限。
   * 依据 3.5.14 角色位 + 用户口径「低级职员权力范围有限，很难做长期大型项目」。 */
  C.KEY_MIN_LV = 3;
  C.KEY_MONTH_CHANCE = 0.08;   /* 每月出一次链节点的概率（≈0.96 次/年） */

  C.pitchEvents = function (s, n) {
    /* 项目链节点只发给 lv≥3（正科及以上）；科员/主任科员没有做大项目的权限。
     * 频率也受限：一条项目链两年走完三四个阶段，不是每月都有节点要跑。
     * ⚠ 临时口径，M2 由 chain 队列（3.5.17）接管，届时这里整个函数作废。 */
    var keyOk = (s.lv || 0) >= C.KEY_MIN_LV && ST.svc.rng.stream(s, 'draw').chance(C.KEY_MONTH_CHANCE);
    var list = C.sampleEvents.filter(function (e) {
      return e.source !== 'key' || keyOk;
    });
    var r = ST.svc.rng.stream(s, 'draw');
    /* 每个月初洗一次，保证同 seed 同月同序 */
    for (var i = list.length - 1; i > 0; i--) {
      var j = r.int(i + 1);
      var t = list[i]; list[i] = list[j]; list[j] = t;
    }
    /* 排序：重点事项最前（3.5.17 链节点必做）→ 紧急度降序 → 来源权重 */
    var W = { key: 0, incident: 1, bureau: 2, people: 3, cross: 4 };
    /* 放一放 → 出池（按类型加权）。先按出池概率筛，筛完不够 6 条再按「被放次数最少」补回 */
    var rng = ST.svc.rng.stream(s, 'draw');
    if (s.evSkip) {
      var kept = [], gone = [];
      list.forEach(function (e) {
        var k = s.evSkip[e.id] || 0;
        if (!k) { kept.push(e); return; }
        var base = C.skipDropRate[e.source] || 0.3;
        var p = Math.min(0.85, 1 - Math.pow(1 - base, k));   // k 次累积概率，封顶 0.85（留一线再给你一次机会）
        if (rng.next() > p) kept.push(e); else gone.push(e);
      });
      if (kept.length < n) {
        gone.sort(function (a, b) { return (s.evSkip[a.id] || 0) - (s.evSkip[b.id] || 0); });
        while (kept.length < n && gone.length) kept.push(gone.shift());
      }
      list = kept;
    }

    list.sort(function (a, b) {
      var ka = a.source === 'key' ? 0 : 1, kb = b.source === 'key' ? 0 : 1;
      if (ka !== kb) return ka - kb;
      if ((b.urgency || 0) !== (a.urgency || 0)) return (b.urgency || 0) - (a.urgency || 0);
      return (W[a.source] || 9) - (W[b.source] || 9);
    });
    return list.slice(0, n || 6);
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
