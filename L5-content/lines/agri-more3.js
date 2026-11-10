/* ============================================================================
 * L5-content/lines/agri-more3.js —— 农业农村线补写 8 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'agri'。
 * 本批构成：own 4 / people 2 / cross 1 / bureau 1。
 * 本线味道：田里的账最好算也最难算——补贴差一百块，能吵出一个村的变化。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C7 归档检查（own：农机补贴台账）--- */
    {
      id: 'agri.C7.a', affair: 'clerical', line: 'agri', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '农机购置补贴台账，三十台“同款同色”的收割机',
      body: '汇总{place}的补贴台账，同一个经销商名下三十台同品牌收割机集中在{days}内购机申报，发票连号。手续都全，就是太齐了。台账要归档上报，经办的问：照报，还是先标记?',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '标记疑点上报并建议入户核机，按“人机合一”拍照定位复核后再拨付' },
        { tier: 'good', mods: {}, text: '抽三成入户核机，其余先按程序拨付' },
        { tier: 'pass', mods: {}, text: '手续齐全照报，备注集中购机系经销商促销' },
        { tier: 'poor', mods: {}, text: '帮经销商把日期错开填一填，免得上头多问' }
      ]
    },

    /* --- D2 方案与部署（own：高标准农田验收）--- */
    {
      id: 'agri.D2.a', affair: 'supervisory', line: 'agri', phase: 2, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '高标准农田要验收，施工方想赶在雨季前把章盖上',
      body: '{place}高标准农田项目完工报验，施工方催得急：雨季一到渠道没法看，验收材料已经送到你桌上。可前期巡查发现三个标段的管道埋深不够，图纸要求八十公分，实际只有六十。返工还是先验，签意见的笔在你手里。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '不合格标段一律返工复验，返工清单书面告知并约谈监理，合格部分先验不等人' },
        { tier: 'good', mods: {}, text: '暂缓整体验收，责成施工方出整改方案，限期复验' },
        { tier: 'pass', mods: {}, text: '按竣工图验收，管道埋深问题记入整改台账后续跟踪' },
        { tier: 'poor', mods: {}, text: '埋深差一点不影响出水，雨季前把章盖上要紧' }
      ]
    },

    /* --- D5 处置（own：防疫合格证到期）--- */
    {
      id: 'agri.D5.b', affair: 'clerical', line: 'agri', phase: 5, roles: ['D'], size: 1.0, cluster: 'supply',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '生猪养殖场的防疫合格证到期，补审材料压着没报',
      body: '{dept}辖区两家规模养殖场的《动物防疫条件合格证》本月底到期，补审材料交上来缺兽医资格证明，经办拖了两周。现在催，场主说猪就这几天出栏，证一停运输车进不来，损失谁担?',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场核查防疫条件达标情况，达标的受理补审并出具“正在办理”证明给运输环节，不达标的依法停栏' },
        { tier: 'good', mods: {}, text: '一次性告知补齐材料，加急流转，出栏批次登记备查' },
        { tier: 'pass', mods: {}, text: '材料齐了再办，先口头让场主缓几天出栏' },
        { tier: 'poor', mods: {}, text: '老场子了知根知底，先让他们接着运，证后补' }
      ]
    },

    /* --- E5 要素与资金配置（own：小型水利产权移交）--- */
    {
      id: 'agri.E5.a', affair: 'executive', line: 'agri', phase: 5, roles: ['E'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '机井泵站要移交村里，村委会说不接这个“烫手山芋”',
      body: '{amount}的小型水利设施竣工要移交村级管护，{place}的村委会算过账：机井抽一次水电费自己贴，坏了修一次大几千，村里集体经济一年就几万块。三个村开会都说不接。可移交完不了，运维经费一直卡在县里。',
      slots: { amount: { kind: 'money' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '定“移交与管护经费挂钩”方案：接管的村按设施量拨年度管护费，水费收益归村，签三方协议并公示' },
        { tier: 'good', mods: {}, text: '先与两个积极性高的村试点，经费跟着试点走，其余缓一缓' },
        { tier: 'pass', mods: {}, text: '按文件要求办移交手续，管护经费问题写报告往上反映' },
        { tier: 'poor', mods: {}, text: '村里不接就先让施工方代管，移交手续缓缓再说' }
      ]
    },

    /* --- C4 审批执行（people：饮水浑浊）--- */
    {
      id: 'agri.C4.c', affair: 'supervisory', line: 'agri', phase: 4, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '拧开水龙头是黄泥水，{place}的村民把水样送到了局里',
      body: '{place}三个村的自来水月初开始发黄，村民自己取样装瓶送来，说水厂的答复是“管网正常波动”。村里老人开始去镇上拉水吃，群里已经有人拍了水壶里的沉淀物。水厂说管网上周刚做过冲洗。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '带检测机构当天入户取水化验，结果公开；管网确有破损的立项维修并公布临时供水点' },
        { tier: 'good', mods: {}, text: '送检水样并约谈水厂，要求一周内查清浑浊原因书面答复村民' },
        { tier: 'pass', mods: {}, text: '把水样转水厂自检，让他们按规程出报告' },
        { tier: 'poor', mods: {}, text: '农村水压不稳水色黄是常事，跟村民解释解释' }
      ]
    },

    /* --- D6 处置问责（people：禁渔补助不发）--- */
    {
      id: 'agri.D6.b', affair: 'service', line: 'agri', phase: 6, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '禁渔期都过了一半，渔民说补助还没到账',
      body: '{place}禁渔期补贴发放名单报上去{days}了还没动静，十几个渔民结伴到局里问：禁渔期不让下网，补贴又不到账，家里吃什么?查了一下，是名单里有三条渔船的产权信息与证载不符被系统退回，剩下几十户跟着卡住。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '无异议的先按名单发放，争议三船单独核实，把进度和原因在村公示栏张贴到户' },
        { tier: 'good', mods: {}, text: '当天核对争议信息，更正后全名单一次性发放并逐户短信告知' },
        { tier: 'pass', mods: {}, text: '让经办催财务，按系统流程走，回复渔民“正在办理”' },
        { tier: 'poor', mods: {}, text: '三船的信息不核清楚谁也别想领，规矩就是规矩' }
      ]
    },

    /* --- M3 跨部门协调（cross：采砂与航运）--- */
    {
      id: 'agri.M3.b', affair: 'executive', line: 'agri', phase: 3, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 1, priority: 2, decay: 2, scope: 'external',
      flags: {},
      title: '河道采砂规划要批，交通说碍航水利说可采',
      body: '{place}河段年度采砂规划会审，水利按河道演算说可采{amount}万吨，交通海事提出采区紧贴主航道，枯水期碍航；采砂业主催着开工，说许可再批不下来汛前就干不了活。三家意见都有理，会开了两轮没结果。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '组织联合实地勘测定采区边线，枯水期禁采条款写进许可，三方签字报备后再批' },
        { tier: 'good', mods: {}, text: '采区下调开采量并向航道侧外移，先批后管' },
        { tier: 'pass', mods: {}, text: '按水利意见先批，交通的异议记录在案' },
        { tier: 'poor', mods: {}, text: '业主是本地税源大户，先批后说，碍航是枯水期的事' }
      ]
    },

    /* --- E2 方案与部署（bureau：遥感图斑核查）--- */
    {
      id: 'agri.E2.a', affair: 'executive', line: 'agri', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省里下发撂荒图斑{amount}个，{days}内核处销号',
      body: '省里用遥感比对下发了{place}撂荒疑似图斑{amount}个，要求{days}内逐一实地核查、分类处置、系统销号。图斑有的在山顶灌木里、有的其实是新栽的果园，乡镇说跑一遍就要半个月，还要拍照定位举证。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按图斑建档包干到人，无人机协查提效，核查、处置、销号三本账同步公开进度' },
        { tier: 'good', mods: {}, text: '分批核查先易后难，重点图斑实地跑、边缘图斑影像举证' },
        { tier: 'pass', mods: {}, text: '把任务原样转发乡镇，让他们按时限自己报' },
        { tier: 'poor', mods: {}, text: '挑好走的跑一遍，剩下的统一填“已复耕”销号' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
