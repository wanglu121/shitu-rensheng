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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实人机对应后报送补贴台账：标记疑点上报并建议入户核机，按“人机合一”拍照定位复核后再拨付；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟将疑点批次与普通申请分开报送：连号发票机具逐台核验后再拨付，其余已核实件正常办理，以增加疑点等待换取普通件及时结算；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报送集中购机疑点请示核查：附机号和发票清单，待负责人确定核验安排后再提出拨付意见；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "篡改购机日期掩盖集中申报：帮经销商错开填写日期，规避上级核查" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "退回不合格标段返工复验：不合格标段一律返工复验，返工清单书面告知并约谈监理，合格部分先验不等人" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "暂缓整体验收统一整改：要求三标段按图纸纠正后一起复验，以延后合格部分结算换取整体验收口径一致" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请技术复核埋深争议：附巡查记录和图纸，复核前暂停出具验收意见" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "忽略埋深缺陷盖章验收：以雨季临近为由放行不合格工程" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按法定条件核验并加急补审：现场核查防疫条件，补齐兽医资格材料后依法办理，运输仍按检疫规定执行" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开安排补审和合规出栏：证件续审加急流转，具备独立合法运输条件的批次另行核验，以增加批次审查换取减少集中出栏损失" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "退回缺件续审材料：一次性告知兽医资格证明要求，补齐前暂不出具合格结论" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "凭熟悉老场的印象放行运输：绕过防疫资格与检疫要求，承诺证件以后补办" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "将移交与管护经费一并落实：定“移交与管护经费挂钩”方案：接管的村按设施量拨年度管护费，水费收益归村，签三方协议并公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "选择有接管意愿的村试点移交：经费和收益权随试点明确，其余设施暂由现责任单位管护，以较慢全面移交换取验证可持续管护" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请上级协调移交和运维经费：并列村级负担与资金依据，协议未定前保持原管护责任" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "私下甩给施工方无限期代管：不签管护协议也不落实费用，把移交责任留在账外" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟提出独立检测与临时供水的处置方案：带检测机构当天入户取水化验，结果公开；管网确有破损的立项维修并公布临时供水点；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟保障替代水源再查管网：建议乡镇安排安全供水，水厂限期排查并公开结果，以增加临时供水成本换取群众不再饮用存疑水；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟移送饮水异常线索申请联合检测：登记村民水样，待有资质机构核定原因和处置措施；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用农村水压波动敷衍村民：不送检也不登记线索，掩盖可能的水质风险" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "分开无异议与争议船户发放补助：无异议的先按名单发放，争议三船单独核实，把进度和原因在村公示栏张贴到户" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "核清三船后统一发放全名单：加急核对产权并更正信息，以延后无争议户到账换取同一批名单一次准确发放" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报系统退件原因申请复核：附三船产权资料和其余无争议名单，待财务明确拆分或更正程序" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拿争议船户当理由扣住全部补助：拒绝核查和拆分，把群众生活困难推给系统规则" }
      ]
    },

    /* --- M3 跨部门协调（cross：采砂与航运）--- */
    {
      id: 'agri.M3.b', affair: 'executive', line: 'agri', phase: 3, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 1, priority: 2, decay: 2, scope: 'external',
      flags: {},
      title: '河道采砂规划要批，交通说碍航水利说可采',
      body: '{place}河段年度采砂规划会审，水利按河道演算说可采{amount}万吨，交通海事提出采区紧贴主航道，枯水期碍航；采砂业主催着开工，说许可再批不下来汛前就干不了活。三家意见都有理，会开了两轮没结果。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按联合勘测与航道保护条件核定采砂规划：组织联合实地勘测定采区边线，枯水期禁采条款写进许可，三方签字报备后再批" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "缩减采区和开采时段：避开主航道并限季限量，经水利、海事会审后许可，以减少可采量换取航行安全边界" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "暂缓许可并报请联合会审：列水利演算与海事异议，边线和枯水期要求未定前不批" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "迁就税源大户违规批采：未核碍航风险就允许业主开工" }
      ]
    },

    /* --- E2 方案与部署（bureau：遥感图斑核查）--- */
    {
      id: 'agri.E2.a', affair: 'executive', line: 'agri', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省里下发撂荒图斑{amount}个，{days}内核处销号',
      body: '省里用遥感比对下发了{place}撂荒疑似图斑{amount}个，要求{days}内逐一实地核查、分类处置、系统销号。图斑有的在山顶灌木里、有的其实是新栽的果园，乡镇说跑一遍就要半个月，还要拍照定位举证。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按图斑核实分类处置后销号：按图斑建档包干到人，无人机协查提效，核查、处置、销号三本账同步公开进度" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批核查先办可确认图斑：重点和争议图斑实地核，其他按允许的影像证据办理，以较晚全部销号换取有限人力优先查清高风险点" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报核查条件申请调整安排：列山地通达困难和证据要求，待上级明确期限或支持后再销号" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造未核图斑复耕记录：只查容易到达的，其余统一填已复耕" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
