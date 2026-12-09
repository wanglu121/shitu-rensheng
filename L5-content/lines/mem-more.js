/* ============================================================================
 * L5-content/lines/mem-more.js —— 应急线补充（薄条线加卡 6 张）
 * ----------------------------------------------------------------------------
 * 原文件 mem.js 8 张打底；本文件只 addTemplates，不再 defineLine。
 * 原库写过：汛前排查表全正常、村民报堤脚冒水、抽水泵不够分、无脚本
 * 演练、重大隐患停产、水库泄洪、事故调查定责、年报对不上；本批写——
 * 冬春救助名单上有亡人、避难场所物资过期、灾损数字掺水、加油站安全
 * 距离遇上新房、防汛物资采购以次充好、危运侧翻下游断水协调。
 * 6 张：C×3（C1/C5/C7）、D×2（D2/D5）、E×1（E2）。id 从 .e 起排。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：冬春救助名单核对）--- */
    {
      id: 'mem.C1.e', affair: 'executive', line: 'mem', phase: 1, roles: ['C'], size: 0.5,
      cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '救助名单上，有个人去年冬天就没了',
      body: '冬春救助资金要打卡发放，你核对{place}上报的名单，发现两个去年已过世的人还挂着，另一户一户主在外省打工常年不在。村里解释说名额是按去年底的花名册报的。资金{days}内必须发放到位，退回去重报来不及。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核实家庭现状后依法更新救助名单：亡人停列，外出户按真实困难和资格核定，补位依法公示；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟剔除确定无资格者再核存疑户：亡人的剔掉，拿不准的让村里上门核实拍照后再定，误期的责任写进记录；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交名单缺项专项复核：争议户暂缓核拨，符合条件部分按期发，书面报告补核期限；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用亡人家属卡违规代领救助：让村会计拿亡人家属的卡代收，反正是一家人，钱到就行" }
      ]
    },

    /* --- C5 要素配置（科员：避难场所物资清点）--- */
    {
      id: 'mem.C5.f', affair: 'clerical', line: 'mem', phase: 5, roles: ['C'], size: 0.5,
      cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 0, decay: 2, scope: 'internal',
      flags: {},
      title: '避难场所的铁柜子，锁上锈了垫子长了霉',
      body: '省里暗访前抽查应急避难场所，你在{place}小学的避难仓库清点：折叠床缺一批，饮用水过了保质期两年，应急照明一半按不亮，照片随手一拍就是证据。暗访组{days}后就到。主任让你先把「问题清单」自己消化，别往上递。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟据实报废补采并定保管责任：如实登记造册报上去，过期物资集中报废、缺口列采购计划，同时跟学校把钥匙和保管人定到人；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟调剂应急缺口后分期报废补采：先把过期的清走、缺的凑齐应急数量，问题清单留底，限期整改；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报库存缺口申请采购审定：保留现场清单，说明暗访前合法应急调拨方案；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借物资摆拍冒充足额储备：去隔壁工地借几顶安全帽和几箱水摆上，检查完再还回去" }
      ]
    },

    /* --- C7 结果回写（科员：灾损数字把关）--- */
    {
      id: 'mem.C7.g', affair: 'executive', line: 'mem', phase: 7, roles: ['C'], size: 0.5,
      cluster: 'agri_water',
      source: 'bureau', urgency: 1, priority: 0, decay: 2, scope: 'internal',
      flags: {},
      title: '倒损房报了三百间，卫星图上看不出几处',
      body: '台风过境报灾情，{place}把倒损房屋数往上报了三百多间，争取补助好开口。你把卫星图斑和各村照片摆一起对，明显倒塌的对不上号，不少只是瓦片被掀了。市里{days}内要初报数，核数这栏填你的名字。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按倒损等级实核并上报依据：按倒损判定标准逐村过筛，倒塌、严重损坏、一般损坏分档统计，附图斑和照片依据上报，虚报的退回重查；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批初报有证据灾损：先按有照片佐证的据实初报，拿不准的标注待核实，二报时修正；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟申请灾损数据延期复核：提交原始村报和图斑差异，不用估计砍数替代事实；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "指导拍旧砖凑灾损补助：让各村把院子里旧砖垛拍进照片凑数，反正是历史受灾" }
      ]
    },

    /* --- D2 前置把关（分管：加油站安全距离）--- */
    {
      id: 'mem.D2.h', affair: 'service', line: 'mem', phase: 2, roles: ['D'], size: 1.0,
      cluster: 'urban',
      source: 'people', urgency: 0, priority: 2, decay: 2, scope: 'internal',
      flags: {},
      title: '加油站的油罐，跟新楼盘只隔一道墙',
      body: '{place}新楼盘交付在即，验收时发现跟隔壁加油站的安全距离不够，加油站的证是多年前发的，楼盘的规划是这几年批的。两边都有手续，谁都不挪。业主在群里问住进去会不会炸，{dept}让你牵头拿处置意见。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "评估安全距离并依法确定改迁：请第三方做安全评估，够不上标准的按评估结论定改造、降级或搬迁，责任按各自审批环节厘清，方案报集体研究并向业主公开" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "暂缓危险一侧入住再联合评估：先停楼盘涉及一侧的入住安排，组织两证机关会商，拿评估结论再定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交双重审批安全争议会审：附实测和证件，获审定前落实隔离监测" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "加高墙伪造达标距离：要求按原距离出评估，掩盖实际不符" }
      ]
    },

    /* --- D5 要素把关（分管：防汛物资采购）--- */
    {
      id: 'mem.D5.i', affair: 'executive', line: 'mem', phase: 5, roles: ['D'], size: 1.0,
      cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 2, scope: 'internal',
      flags: {},
      title: '编织袋一扯就破，供应商是招标公司推荐的',
      body: '汛前采购验收，你抽的编织袋泡水半小时就烂，抽水泵两台点不着火。供应商报价比市场低{money}，是招标代理推荐的，经办人说手续齐全、报告合格。可汛期只剩{days}，换供应商重招根本来不及。',
      slots: { money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拒收索赔并紧急调用合格储备：拒收不合格批次并按合同索赔，同时从协议储备点紧急调用代用物资保住汛期，事后把检测报告造假线索移交市场监管" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "换货并向邻县借合格物资：不合格的部分整批退回换货，限期到货，期间向邻县借调物资顶上" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交质量争议申请紧急采购审定：不将不合格批次验收付款，按程序检测保全证据" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "伪造合格报告放行坏物资：让供应商把检测报告重出一版「合格」的，货照收，别耽误入库考核" }
      ]
    },

    /* --- E2 前置把关（常务副职：危运污染协调）--- */
    {
      id: 'mem.E2.j', affair: 'executive', line: 'mem', phase: 2, roles: ['E'], size: 1.0,
      cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 2, scope: 'internal',
      flags: {},
      title: '槽罐车侧翻在河边，下游水厂的进水口开着',
      body: '一辆运醇类溶剂的槽罐车在{place}外侧翻，罐体裂了缝，少量渗漏进了沟渠，沟渠连着河。下游县城水厂的进水口就在河边上，县里要求{days}内给处置结论。生态环境说归交通和应急管，交通说危化品泄漏归应急牵头，两辆车都还在路上。水厂那边等你一句话。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "启动预案关闸并统一临时指挥：不必等分工，先令水厂关闸启用备用水源、下游断河段布围堰，指定现场临时指挥一家牵头，分工事后以纪要明确并报备" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "关闸后现场联合确定分工：电话里先拍板让水厂关闸，把两家拉到现场联合处置，分工开碰头会当场定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报应急指挥机构请求调度：立即执行既定水源防护预案，分工争议交主管审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "把关闸责任推给水厂：明知污染入水风险仍只发监测提醒" }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
