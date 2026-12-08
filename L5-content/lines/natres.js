/* ============================================================================
 * L5-content/lines/natres.js —— 自然资源条线（P0299）
 * ----------------------------------------------------------------------------
 * 依据：P0299（国土空间规划与用途管制、确权登记与有偿出让、耕地保护与
 *       占补平衡、地质灾害防治、测绘与不动产登记）；deptprofiles ref=10。
 * 典型事件：年度供地计划与结构权衡、国有土地出让收支与违规让利、矿业权
 *       出让与整合、违法用地与违章建筑整治、耕地非农化非粮化督查、
 *       历史遗留不动产登记化解。
 *
 * 本线的味道：一本家底账。指标、坐标、亩数、红线，每一样都对得上图，
 *   每一样都能把人送进问责名单；群众办证跑断腿，企业盯着地块打电话。
 *   口径极专业，签字极重，业务上外行插不上话，责任上谁也躲不开。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'natres',
    name: '自然资源',
    tier: '核心',
    depts: ['自然资源局', '国土资源局', '规划局'],
    clusters: ['agri_water', 'urban', 'commerce_soe'],
    note: '土地矿产的家底账：供地计划、出让方案、占补平衡、违法用地与不动产登记历史遗留，专业口径重、签字风险高'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：摸底、汇数）--- */
    {
      id: 'natres.C1.a', affair: 'clerical', phase: 1, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '下一年度供地计划要报，各科室先把需求摊开',
      body: '上级要{place}下一年度的供地计划，让各科室和平台公司报需求。报上来一堆，商住、工业、民生项目都要地，指标就那么些，谁先谁后没人肯让。',
      slots: { place: { kind: 'place' } },
      /* 2026-12-08 选项改写样板（决策式写法）：每个选项开头就是「决定怎么办」，
       * 四档为四种决定——办成的决定 / 另一种取舍 / 程序性决定（上交、暂缓）/ 不当决定。
       * 文字须以动词开头：运行时会在前面拼接施事短语（你亲自／你核过后让人／你一句话让人）。
       * 绩效与政绩按决定类型结算（cfg.settle.decisions）：未写 decide 的选项按档位对应
       * 优秀→办成、良好→取舍、合格→程序、差→不当；「违规推进让事项快速落地」的选项另标 advance。 */
      opts: [
        { tier: 'great', mods: {}, text: '逐项核清用地规模、拟供时间和立项依据，按轻重缓急重排后报分管审定，缺口单列' },
        { tier: 'good', mods: {}, text: '按往年比例给各类用地切块，只排进已立项、有资金渠道的项目，其余列入下一年度' },
        { tier: 'pass', mods: {}, text: '把各家报的数加总，不做取舍，附上缺口说明原样上报，请上级定夺' },
        { tier: 'poor', mods: {}, text: '把熟人的项目排到前面，其余写「视指标情况安排」' }
      ]
    },

    /* --- C4 审批执行（科员：窗口办件）--- */
    {
      id: 'natres.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '房子住了多年证办不下来，群众又来问',
      body: '房子住了多年证一直办不下来，卡在早年那份规划许可缺了页。群众手里只有一张收据和当年的分房名单，窗口说没这份材料过不了系统，让他{days}后再来。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按历史遗留问题受理：调当年的规划档案和验收资料，走容缺受理加部门核验，不让群众自己去找材料' },
        { tier: 'good', mods: {}, text: '先受理、限期补件：收材料做容缺登记，出具受理单写明补齐期限，同类问题汇总上报' },
        { tier: 'pass', mods: {}, text: '依规不予受理，书面告知：按现行规定答复，告知补齐路径，让他去档案馆查' },
        { tier: 'poor', mods: {}, text: '口头打发：说系统里就是过不去，让他过段时间再来看看' }
      ]
    },

    /* --- C5 要素与资金配置（科员：指标账）--- */
    {
      id: 'natres.C5.a', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '补充耕地指标刚核下来，几个项目都在伸手',
      body: '今年的补充耕地指标刚核下来，两个平台公司和一个民生项目都报了需求。指标给谁，年底考核都盯着，分管让你先把这笔账算清楚。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '拉平指标账，按先补后占、占优补优排出分配顺序，缺口大的单列报分管' },
        { tier: 'good', mods: {}, text: '保在建项目、其余排下批：已开工、有工期节点的优先，其余列入下批' },
        { tier: 'pass', mods: {}, text: '按报送先后分配，缺口以后再平衡，顺序报分管备案' },
        { tier: 'poor', mods: {}, text: '把指标先给关系最硬的，账上的缺口以后再补' }
      ]
    },

    /* --- D1 动议酝酿（分管副职：矿业权整合）--- */
    {
      id: 'natres.D1.a', affair: 'executive', phase: 1, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '几家小矿要整合，谁留下来成了难题',
      body: '上级要求把{place}那片的小矿整合成一个主体，几家矿主各有各的证、各有各的工人。谈了几轮，谁都不肯当被整合的那家，还都来找你说情。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按条件定主体，谈不拢的补偿退出：按资源储量、安全生产条件和证照有效期排序，整合方案连同退出补偿口径一起公示' },
        { tier: 'good', mods: {}, text: '指定牵头主体，其余按评估价退出：方案报上级备案后再谈' },
        { tier: 'pass', mods: {}, text: '暂不介入，让几家自行协商：商量出牵头人再定，商量不成再报' },
        { tier: 'poor', mods: {}, text: '保交情最深的那家，其余拖着，等他们自己撑不住退出' }
      ]
    },

    /* --- D4 审批执行（分管副职：出让方案）--- */
    {
      id: 'natres.D4.a', affair: 'executive', phase: 4, roles: ['D'], size: 1.5, cluster: 'commerce_soe',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '出让方案要定起拍价，说情的电话已经来了',
      body: '一块{place}的地要出让，起拍价和竞买条件还在草拟。有企业托人问能不能把门槛设成他们够得着的样子，说这块地他们志在必得。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按市场价公开出让：起拍价按基准地价和周边成交案例定，竞买条件只留资质和产业要求，方案经业务会审定后公告' },
        { tier: 'good', mods: {}, text: '按底价出让并绑定产业条件：起拍价按评估价定，删掉指向性条款，竞得人须承诺产业投入和运营年限' },
        { tier: 'pass', mods: {}, text: '把方案暂缓，报上级定夺：价格和条件不自行确定，连同企业诉求一并上报' },
        { tier: 'poor', mods: { corrupt: 1 }, decide: 'improper', advance: true, text: '按那家企业的情况量身设置门槛和付款节奏，调到刚好够得着' }
      ]
    },

    /* --- M3 决策拍板（正职：选址与耕地）--- */
    {
      id: 'natres.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '招商项目选址压到耕地上，局务会吵起来',
      body: '一个重点项目等着落地，选址圈进来一片耕地，还压着规划绿线。招商那边催得紧，耕保科室说动了就要被问责，两边把材料都摆到了会上。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '先调地块再定选址：让两边摆出地块比选图，调出耕地的调出，避不开的按占用程序办并同步落实补划，记入会议纪要' },
        { tier: 'good', mods: {}, text: '另选地块，限期再定：定下先调后占的原则，让招商报两个备选地块，限期提交' },
        { tier: 'pass', mods: {}, text: '把选址议题压到下次会议再议：让科室再核一核' },
        { tier: 'poor', mods: {}, text: '答应招商先落地：占补的事以后想办法补上' }
      ]
    },

    /* --- M6 监督问责（正职：违法用地整治）--- */
    {
      id: 'natres.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一片厂房没手续盖了两年，如今要拆还要追责',
      body: '{place}那边一片厂房没办手续就盖起来了，镇里当初默许，如今被上级督查点了名。拆是肯定要拆，问到责任，镇里和科室互相推。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '同步推进拆违和追责：调齐违建底数、形成时间和历年巡查记录，拆的同时按履职链条分清责任，该移送的移送' },
        { tier: 'good', mods: {}, text: '先拆，责任另行核查：定下拆除方案和时间表，责任问题另组核查，一并报上级' },
        { tier: 'pass', mods: {}, text: '只拆不追责：拆除照办，责任部分写「正在核查」' },
        { tier: 'poor', mods: {}, text: '挑两个经办的人顶责，镇里的事往后放' }
      ]
    },

    /* --- P2 前置把关（委员会正职：规划调整）--- */
    {
      id: 'natres.P2.a', affair: 'deliberative', phase: 2, roles: ['P'], size: 2.0, cluster: 'urban',
      source: 'key', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一块地要调成经营性用地，材料先到你桌上',
      body: '调规申请写得周全，可这块地原是给公共服务留的。申请方说片区里不缺这类设施，还附了一份周边群众的同意签字，请你上会前先定个调。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把公共设施缺口补齐再上会：让编制单位算清片区缺口，缺就先补；同意签字逐份核实，意见写成书面材料交会' },
        { tier: 'good', mods: {}, text: '同意调规方向，但把补建公共设施作为前置条件写进上会材料' },
        { tier: 'pass', mods: {}, text: '把材料原样交会，不先表态，让委员们议' },
        { tier: 'poor', mods: {}, text: '点头放行：调规对片区发展有利，先同意，公共服务的事以后再补' }
      ]
    }

  ], 'natres');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
