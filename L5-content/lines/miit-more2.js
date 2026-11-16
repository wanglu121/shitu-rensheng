/* ============================================================================
 * L5-content/lines/miit-more2.js —— 工信/通管线补写 3 张（people/cross 缺口）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'miit'。
 * 缺口依据 _dev/linecensus.js：miit 14 条 ppl3/crs0，E 格=0，P3 空。
 * 本批：E5×1（基站辐射阻工）、P3×1（无线电军地频段协调）、D5×1（宽带自动续约）。
 * 本线味道：铁塔竖起来是信号，竖不起来是舆情；投诉工单背后都是钱和怕。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- E5 要素与资金配置（E：基站阻工）--- */
    {
      id: 'miit.E5.a', affair: 'deliberative', line: 'miit', phase: 5, roles: ['E'], size: 1.5, cluster: 'tech',
      source: 'people', urgency: 1, priority: 0, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '老小区加装基站，低层业主拿辐射说事堵着不让施工',
      body: '{place}老小区手机信号常年两格，运营商在楼顶装基站，低层业主听说「辐射致癌」拉横幅堵施工，还组织人去信访。物业两头受气。检测报告和环评手续都齐，业主说「那报告是谁出的？」，运营商催着工期，抢修备件已经压了一周。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '组织第三方现场检测并向业主公开全过程，比对国家标准数据，同步公布周边既有基站实测值' },
        { tier: 'good', mods: {}, text: '开楼栋议事会答疑，邀请业主代表参观其他小区机房，施工暂缓一周' },
        { tier: 'pass', mods: {}, text: '把环评和检测报告复印件交给物业张贴，让运营商与业主自己谈' },
        { tier: 'poor', mods: {}, text: '趁夜里业主不在的时候把活干完，装都装了' }
      ]
    },

    /* --- P3 审议部署（P：无线电军地协调）--- */
    {
      id: 'miit.P3.a', affair: 'executive', line: 'miit', phase: 3, roles: ['P'], size: 1.5, cluster: 'tech',
      source: 'cross', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '民航频段反复受扰，军地两家的检测窗口定不到一起',
      body: '{place}机场进近频段{days}内三次受到不明干扰，民航那边威胁要发航行通告。排查指向一个新建园区，可干扰源可能在军管设施一侧——地方监测车进不去，部队的检测排期要等{days}。机场每停一班都在赔钱，几家都在等你给个协调口径。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '提请军地联席检测，地方设备先在外围定位缩小范围，书面明确时限，同步让民航启用备用程序保运行' },
        { tier: 'good', mods: {}, text: '商请部队支持优先排期，地方先做园区侧自查自纠' },
        { tier: 'pass', mods: {}, text: '发协查函给园区排查自有设备，检测结果出来再说' },
        { tier: 'poor', mods: {}, text: '让机场先降流量忍一忍，等部队的排期到了再查' }
      ]
    },

    /* --- D5 处置（D：宽带自动续约投诉）--- */
    {
      id: 'miit.D5.j', affair: 'supervisory', line: 'miit', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '宽带提速包到期自动续约，同一件事一周投诉四十多件',
      body: '{dept}的宽带「免费提速体验」到期后自动转为收费包，用户说当初电话里说好的「不满意随时取消」，现在取消要违约金。一周{amount}件投诉集中转来，运营商回复口径统一「按协议办理」。有用户把当时的通话录音挂到了网上。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '约谈运营商调取外呼录音核查告知义务，未明确告知的统一解约退费，结果向社会通报' },
        { tier: 'good', mods: {}, text: '要求运营商开通无责取消通道，争议个案逐件回访' },
        { tier: 'pass', mods: {}, text: '按工单逐件转办运营商自行答复，催一句办结率' },
        { tier: 'poor', mods: {}, text: '合同白纸黑字写着，回复用户走司法途径' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
