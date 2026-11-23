/* ============================================================================
 * L5-content/lines/health.js —— 条线「卫生健康」
 * ----------------------------------------------------------------------------
 * 依据 P0302（卫健：医疗机构与人员准入监管、公共卫生与疾病预防控制、
 *        突发公共卫生事件应急处置、药品耗材与大型设备采购、基层卫生与
 *        基本公卫项目、健康信息发布与舆情应对）
 *        ＋ L0-config/deptprofiles.js 第 13 条。
 *
 * 本线的味道：一手是刀，一手是嘴。
 *   ① 医院里的事故、耗材的账、基层的空编，件件都要有人担。
 *   ② 疾控的报表和应急的预案，平时没人看，出事就是命。
 *   ③ 一句对外发布的话能压住舆情，也能把自己搭进去。
 *
 * 8 张：C1／C4／C7（科员）＋ D2／D5（分管）＋ M3／M6（正职）＋ P2（委员会正职）。
 * 口径：金额用 {amount}、时限用 {days}，正文不写具体数字。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'health',
    name: '卫生健康',
    tier: '重要',
    depts: ['卫生健康委员会', '卫健委', '卫生局'],
    clusters: ['livelihood', 'supply', 'urban'],
    note: '卫健口：医院管理与耗材采购、疾控与应急、基层诊疗与公卫项目、信息发布与舆情'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：先把底摸清）--- */
    {
      id: 'health.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '基层诊疗量掉得厉害，主任让先摸个底',
      body: '上级要看基层诊疗占比，数一报上来比去年还低。主任让你去{place}几家卫生院看看：是人走了、设备坏了，还是病人直接跑城里去了。{days}内要个说法。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '跑几家卫生院，把门诊量、在岗医生、常用药配备逐项记下来，找出病人外流的真实原因' },
        { tier: 'good', mods: {}, text: '抽两三家实地看，其余电话问一遍，汇总成一份情况' },
        { tier: 'pass', mods: {}, text: '让卫生院自己报原因，归归类' },
        { tier: 'poor', mods: {}, text: '按去年的说法改改数字，先交上去' }
      ]
    },

    /* --- C4 审批执行（科员：许可窗口）--- */
    {
      id: 'health.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '小诊所来续许可证，消毒间还是老样子',
      body: '{person}来续诊所的执业许可，材料齐了，可现场一看，消毒间还堆着杂物，医疗废物桶也没盖。他说这条街就他一家能看，关了街坊没处去。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '列出整改项、给整改期限，先把能当场改的改掉，同时告诉他附近还有哪几家可看' },
        { tier: 'good', mods: {}, text: '限期整改，整改到位再换证，期间允许接诊但不做侵入性操作' },
        { tier: 'pass', mods: {}, text: '先换证，整改的事下回检查再说' },
        { tier: 'poor', mods: {}, text: '睁一眼闭一眼，盖章换证' }
      ]
    },

    /* --- C7 结果回写（科员：项目台账对不上）--- */
    {
      id: 'health.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '基本公卫的台账，老人签字一半是代签',
      body: '年度考核要看随访记录，你翻{place}的台账，一半的老人签字笔迹一样。卫生院说村里老人不识字，是村医代签的。{days}内要报自查情况，签字的还是你。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实说明代签情况，补电话回访记录佐证服务真实发生，同时改按指纹或家属确认' },
        { tier: 'good', mods: {}, text: '抽查回访核实服务，属实的要求补规范记录，问题写进自查报告' },
        { tier: 'pass', mods: {}, text: '让卫生院统一补签一遍，重新装订' },
        { tier: 'poor', mods: {}, text: '把有问题的几本台账抽出来，不报' }
      ]
    },

    /* --- D2 调研论证（分管：应急方案怎么定）--- */
    {
      id: 'health.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '学校发热的多了，应急预案要不要升档',
      body: '{place}一所学校两天里发热的多了起来，校医说是流感。{dept}报了初筛，疾控说再观察一天。要不要现在启动应急响应，谁也不敢先拍，方案摆在你这。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '先按预案启动低一级响应，采样送检、班级晨检加密，同时把停课标准提前告知学校' },
        { tier: 'good', mods: {}, text: '让疾控当天采样，学校加强晨检和通风，等结果再定' },
        { tier: 'pass', mods: {}, text: '先按普通流感处置，让学校自己注意' },
        { tier: 'poor', mods: {}, text: '压着不报，等事情闹大再说' }
      ]
    },

    /* --- D5 监督检查（分管：耗材账）--- */
    {
      id: 'health.D5.a', affair: 'clerical', phase: 5, roles: ['D'], size: 1.5, cluster: 'supply',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '医院耗材的进价和采购单对不上，差得不小',
      body: '审计把{org}的耗材账拉出来，几种常用耗材的入库价和采购单差了一截，供应商是{person}介绍进来的。院方说型号不同、价格有浮动。签字确认的权限在你手上。',
      slots: { org: { kind: 'org' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '按型号逐笔核对，差额的追来源，供应商关系一并查，属实的按程序移交并暂停该供应商' },
        { tier: 'good', mods: {}, text: '要求院方限期提供型号与比价依据，说不清的先停付款' },
        { tier: 'pass', mods: {}, text: '让他们补一份说明，账先挂着' },
        { tier: 'poor', mods: {}, text: '说审计口径不对，把这份账压下去' }
      ]
    },

    /* --- M3 决策拍板（正职：新院区选址与规模）--- */
    {
      id: 'health.M3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '新院区定在哪，两套方案吵了半年',
      body: '{place}要新建院区，投资{amount}。一套方案在老城边上，地便宜、离病人近，但扩不动；一套在新城，地大、能做增量，可十年内可能空着。两边都有人来说过。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按人口分布、就医半径和债务承受能力做测算，规模分期建，选址结论上会并公开理由' },
        { tier: 'good', mods: {}, text: '先定分期建设的方案，一期按现有需求规模，二期留地' },
        { tier: 'pass', mods: {}, text: '按上级倾向的新城方案报，规模先按大的报' },
        { tier: 'poor', mods: {}, text: '谁来说得勤就按谁的，先把项目立上' }
      ]
    },

    /* --- M6 监督问责（正职：事故的处理口径）--- */
    {
      id: 'health.M6.a', affair: 'service', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '手术台上出了事，家属堵在院办门口',
      body: '{place}一家{org}的手术出了事故，家属堵在院办，要求给说法。院方说术前告知签过字，病历却有两页是事后补的。鉴定还没做，网上已经有帖子了。',
      slots: { place: { kind: 'place' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '当天封存病历，组织专家鉴定，如实告知家属进度，补记病历的事单独查、按程序处理' },
        { tier: 'good', mods: {}, text: '先封存病历并启动鉴定，安排专人接待家属，院方暂停涉事医生的手术权限' },
        { tier: 'pass', mods: {}, text: '让医院自己和家属谈，谈不成再介入' },
        { tier: 'poor', mods: {}, text: '先把病历「理一理」，再对外说手术风险已告知' }
      ]
    },

    /* --- M5 体系运转（正职：公共卫生服务体系）--- */
    {
      id: 'health.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '公共卫生的活越来越重，服务体系该建起来了',
      body: '慢病管理、传染病监测、基层的预防保健，这些活都在涨，但机构各管一摊，经费和人没跟着走。上面要求建{subject}，框架有了，运转起来还得正职定机制。',
      slots: { subject: { kind: 'word', words: ['公共卫生服务体系', '基层医疗卫生服务体系', '疾病预防控制体系', '慢病管理服务体系', '医防融合机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定服务体系框架：明确机构分工、经费和人员按服务量配置，医防融合的机制写死' },
        { tier: 'good', mods: {}, text: '先把基层慢病管理网络建起来，监测和分工分步完善' },
        { tier: 'pass', mods: {}, text: '把框架发到各机构，让他们按职责自己理' },
        { tier: 'poor', mods: {}, text: '建个名义体系，各机构照旧各管一摊' }
      ]
    },

    /* --- M6 机制监督（正职：医疗服务监管机制）--- */
    {
      id: 'health.M6.b', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'supply',
      source: 'own', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '医疗行为监管靠投诉，该把监管机制固定下来',
      body: '对医疗机构的监管，主要靠投诉和检查，发现问题时紧时松。{subject}还没有形成机制，各科室对同一类问题处置口径不一，正职要盯这个机制。 这件事的办理时限是{days}。',
      slots: { subject: { kind: 'word', words: ['医疗服务监管机制', '医疗行为监督体系', '医疗质量监管机制', '医疗机构巡查机制', '医疗服务评估体系'] }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '定监管机制：日常巡查、专项检查和投诉分析结合，问题分级处置、定期通报' },
        { tier: 'good', mods: {}, text: '先统一处置口径，把医疗质量监管的频次和标准定下来' },
        { tier: 'pass', mods: {}, text: '按老办法继续查，发现问题再处理' },
        { tier: 'poor', mods: {}, text: '监管机制写个文件，实际还是靠投诉驱动' }
      ]
    },

    /* --- P2 调研论证（委员会正职：信息发布口径）--- */
    {
      id: 'health.P2.a', affair: 'supervisory', phase: 2, roles: ['P'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '网上传医院有传染病，发布口径定不下来',
      body: '一段视频在传，说{place}一家医院「封了一层楼」。实际情况是有几例散发病例，正在流调。宣传口问今天发不发、发多少，疾控说还在核，会上一圈人看着你。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '当天发一条只说已核实事实的通报，讲清已采取的措施和就诊安排，后续按进度续报' },
        { tier: 'good', mods: {}, text: '发简短通报，请疾控同步答疑，压住谣言不扩散' },
        { tier: 'pass', mods: {}, text: '先不发，等流调结果出来再说' },
        { tier: 'poor', mods: {}, text: '让医院自己「澄清一下」，委里不出面' }
      ]
    }

  ], 'health');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
