/* ============================================================================
 * L5-content/lines/natres-more4.js —— 自然资源线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'natres'。
 * 基准（用户 2026-11-11）：各线 ≥30；来源 own:bureau:cross:people=4:1:1:2。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：一张图纸定了几十个亿的去向，一页地籍档案定了几代人的界。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：测绘资质信用台账）--- */
    {
      id: 'natres.C1.e', affair: 'supervisory', line: 'natres', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '测绘资质单位信用台账，三家的成果合格率明显偏低',
      body: '年度信用台账核到{dept}辖区，三家测绘机构的成果一次性合格率不足七成，其余单位都在九成以上。台账{days}内归口上报，经办问：照实标注，还是先问一问情况？',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '照实标注并附抽查记录，建议列入下年度重点监管名单，成果复核比例提高一档' },
        { tier: 'good', mods: {}, text: '照实标注，先约谈三家负责人了解原因再定监管措施' },
        { tier: 'pass', mods: {}, text: '台账照报，合格率波动属正常范围，备注说明' },
        { tier: 'poor', mods: {}, text: '都是老关系单位，把数字抹平了报上去' }
      ]
    },

    /* --- C4 审批执行（own：闲置土地认定）--- */
    {
      id: 'natres.C4.e', affair: 'clerical', line: 'natres', phase: 4, roles: ['C'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '一宗地满一年未动工，闲置认定材料压着不报',
      body: '{place}一宗商住用地成交满一年未动工，按规程应启动闲置调查。企业递了情况说明：规划条件调整、市政配套没到位，算「政府原因」。调查报告写不写「疑似闲置」，出让人和企业都在等这句话。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场勘查固定证据，政府原因与企业原因分段认定，各写各的，认定结论与处置建议一并上报' },
        { tier: 'good', mods: {}, text: '先函询规划与市政部门核实企业所述，再出调查报告' },
        { tier: 'pass', mods: {}, text: '按企业说明认定政府原因，程序走完就行' },
        { tier: 'poor', mods: {}, text: '报告压一压不报，等企业把方案调顺了自然就动工了' }
      ]
    },

    /* --- C5 要素与资金配置（own：出让金欠缴台账）--- */
    {
      id: 'natres.C5.e', affair: 'supervisory', line: 'natres', phase: 5, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '土地出让金催缴台账，{amount}的欠款拖了{days}',
      body: '欠缴台账显示{dept}辖区{amount}的出让金逾期{days}，企业电话答应「月底一定」已经答应了三轮。按合同要收滞纳金并解除合同，可那宗地上的项目已经在售。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '发出书面催缴通知并明确滞纳金起算日，逾期未缴依法启动解除程序，函告住建暂停网签' },
        { tier: 'good', mods: {}, text: '约谈企业法人，签还款承诺书并约定分期首笔到账时限' },
        { tier: 'pass', mods: {}, text: '台账照记，电话继续催，滞纳金先不计' },
        { tier: 'poor', mods: {}, text: '项目在售牵扯购房者，这笔先挂账，等交了房再说' }
      ]
    },

    /* --- C7 归档检查（own：矿产卫片图斑核销）--- */
    {
      id: 'natres.C7.e', affair: 'clerical', line: 'natres', phase: 7, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '矿产卫片图斑要核销，三个采区的照片拍得像「证明」',
      body: '卫片执法整改核销材料里，{place}三个采区的现场照片角度雷同、看不出治理痕迹，与整改台账「已完成生态修复」的表述对不上。核销意见要你签。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场复查逐点拍照定位，未修复的退回重报并在核销台账注明，不替基层圆账' },
        { tier: 'good', mods: {}, text: '抽一个采区现场核实，其余要求补影像资料后核销' },
        { tier: 'pass', mods: {}, text: '台账有签字有照片，按程序核销' },
        { tier: 'poor', mods: {}, text: '核销拖着影响考核，照片的事让他们重拍几张补上' }
      ]
    },

    /* --- D1 方案与部署（own：占补平衡指标调剂）--- */
    {
      id: 'natres.D1.b', affair: 'executive', line: 'natres', phase: 1, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '耕地占补平衡指标缺口{amount}亩，调剂方案卡在价格上',
      body: '{dept}当年用地指标缺口{amount}亩，要向外县调剂。对方开价每亩高出市场指导价三成，还说「你们不买别人买」。本级财政只认指导价，项目等地开工。调剂方案要你定口径。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '先内部挖潜：批而未供、闲置处置腾退一批，再按指导价上限商谈，方案里写清缺口保障的时限承诺' },
        { tier: 'good', mods: {}, text: '接受合理溢价分两期支付，与对方签长期调剂协议压价' },
        { tier: 'pass', mods: {}, text: '按指导价发函商谈，谈不拢就往上报，等上级协调' },
        { tier: 'poor', mods: {}, text: '先承诺指标把项目落了地，补充耕地的质量验收慢慢再补' }
      ]
    },

    /* --- D2 方案与部署（own：控规调整论证）--- */
    {
      id: 'natres.D2.a', affair: 'executive', line: 'natres', phase: 2, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '开发商申请调高容积率，论证报告的依据「很新」',
      body: '{place}一宗居住用地申请容积率从 2.0 调到 2.8，论证报告引用的是去年某智库的「片区承载力研究」，没走公开程序。调整能多出{amount}货值，公示期内周边业主已经开始打听。论证材料要你把关。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '退回重做：论证须由有资质单位按规程编制并公示依据，组织部门联审与专家评审，调整方案重新公示' },
        { tier: 'good', mods: {}, text: '要求补充交通、配套承载力专题论证，先听规划委员会意见再定' },
        { tier: 'pass', mods: {}, text: '材料形式合规就往上报，专家意见写进附件' },
        { tier: 'poor', mods: {}, text: '企业应承配建幼儿园和道路，论证的事睁只眼闭只眼' }
      ]
    },

    /* --- P6 处置问责（own：违法用地问责名单）--- */
    {
      id: 'natres.P6.a', affair: 'supervisory', line: 'natres', phase: 6, roles: ['P'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '违法占用耕地要问责，名单里有人是「为了招商引资」',
      body: '年度卫片执法发现{place}违法占用耕地{amount}亩，按规程要移送问责。名单里有两个乡镇负责人，辩称占地是「招商项目落地太急，是替全县办事」。纪检监察那边要你先出责任认定意见。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '按事实认定：擅自占用就是违法，「招商急」写在背景里不写进免责，责任按决策与执行分层，意见如实移送' },
        { tier: 'good', mods: {}, text: '主责认定到决策人，执行层的从轻建议一并写入，供纪检监察参考' },
        { tier: 'pass', mods: {}, text: '只认定到乡镇集体，不点到个人，让纪委监委自己定' },
        { tier: 'poor', mods: {}, text: '招商引资是全县大局，意见里写「事出有因」，把名单压下来' }
      ]
    },

    /* --- D5 处置（people：继承登记公证前置）--- */
    {
      id: 'natres.D5.a', affair: 'service', line: 'natres', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '继承房产过户，窗口要求先做公证、律所说不必',
      body: '{person}办父亲遗留房产的过户，窗口说法定继承要提交继承权公证书，公证费几千块还要排一个月；他找了律师，律师说按新规法定继承可不强制公证。他把两边的说法各打印一份拍在窗口上，后面排队的跟着看。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '当场核对新规程口径，可不经公证的直接受理并公示流程，同步组织窗口人员学习堵住口径不一' },
        { tier: 'good', mods: {}, text: '个案先按新规收件容缺办理，书面答复当事人口径依据' },
        { tier: 'pass', mods: {}, text: '维持窗口现有口径，建议他还是去公证，稳妥' },
        { tier: 'poor', mods: {}, text: '让律师直接跟不动产登记中心理论去，规矩是窗口定的' }
      ]
    },

    /* --- D6 处置问责（people：宅基地界址纠纷）--- */
    {
      id: 'natres.D6.a', affair: 'service', line: 'natres', phase: 6, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'people', urgency: 1, priority: 0, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '两家为一堵墙的界址吵了三年，老地籍图对不上现状',
      body: '{place}两家相邻宅基地，{person}翻建时按老地基多占了半米，邻居拿一九八二年的手绘地籍图说事，那图与二〇一〇年的确权图对不上。两家从吵架升级到堵门，村里调解三轮都没用，点名要「上面来人量一量」。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '带测绘队实地按确权图放样，组织两家现场指界签字，结果书面告知并给出救济途径，不和稀泥' },
        { tier: 'good', mods: {}, text: '先按确权图出初步意见，协调司法所参与调解一次定分止争' },
        { tier: 'pass', mods: {}, text: '书面答复以确权登记为准，让两家走司法程序' },
        { tier: 'poor', mods: {}, text: '各打五十大板，让{person}把多占的拆一半，墙角留一半' }
      ]
    },

    /* --- M3 跨部门协调（people：历史遗留无证房办证）--- */
    {
      id: 'natres.M3.b', affair: 'service', line: 'natres', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '小区住了十五年办不下证，历史遗留问题清单送到你手上',
      body: '{place}一个小区六百户住了十五年没有不动产权证，孩子落户、入学、转卖全卡住。成因是开发企业欠缴规费加手续缺项，按「证缴分离」政策可以先行办证、欠费另追——但住建、税务要各自认账，会议纪要等了你表态。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '拍板「证缴分离」：购房人无过错的先行办证，企业欠费依法追缴不设期限宽免，三家按纪要分工签认' },
        { tier: 'good', mods: {}, text: '先办无过错购房人的证，追缴方案限期让两家确认' },
        { tier: 'pass', mods: {}, text: '把清单报上级化解专班，按专班意见再办' },
        { tier: 'poor', mods: {}, text: '企业欠费没结清就不能办证，六百户再等等' }
      ]
    },

    /* --- P3 审议部署（people：征地补偿安置方案）--- */
    {
      id: 'natres.P3.a', affair: 'deliberative', line: 'natres', phase: 3, roles: ['P'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '征地补偿安置方案上会，村民代表对社保安置条款有意见',
      body: '{place}连片征地{amount}亩的补偿安置方案要过会，货币补偿按最新区片价没争议，但社保安置名额按「承包面积」分，失地多的户反而名额少——村民代表提前递了联名意见，要求按「人头」核定。国土所和人社各执一词。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '会议定「承包面积保土地款、失地人口保社保名额」双轨核算，方案修改后重新听证公示，代表意见书面答复' },
        { tier: 'good', mods: {}, text: '社保名额向失地大户倾斜，设过渡性调整系数，先试行再完善' },
        { tier: 'pass', mods: {}, text: '按现行政策执行，答复村民「政策就是这样定的」' },
        { tier: 'poor', mods: {}, text: '名额的事让村里自己分，方案先过会推进度' }
      ]
    },

    /* --- M5 要素与资金配置（cross：出让保证金对接）--- */
    {
      id: 'natres.M5.a', affair: 'executive', line: 'natres', phase: 5, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '两宗地同日开拍，保证金与财政「收支两条线」对不上账',
      body: '{dept}两宗地同日出让，竞买保证金{amount}。财政要求保证金入专户、成交后转出让价款；税务说契税环节要前置核验竞得人缴款凭证。开拍前三天，三家的系统口径还没对齐，企业问「钱到底打给谁」。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '开拍前出联合告知书：保证金专户、凭证流转、契税核验流程一张纸说清，三家盖章对企公布' },
        { tier: 'good', mods: {}, text: '个案协调：本次保证金流程特事特办，同步推动三家口径制度化' },
        { tier: 'pass', mods: {}, text: '让企业先按出让公告打款，系统对不上的事后人工核销' },
        { tier: 'poor', mods: {}, text: '反正最后钱都到国库，谁收都一样，开完拍再说' }
      ]
    },

    /* --- E2 方案与部署（cross：地类认定打架）--- */
    {
      id: 'natres.E2.a', affair: 'executive', line: 'natres', phase: 2, roles: ['E'], size: 1.0, cluster: 'agri_water',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '同一块地，卫片说是林地、国土库说是耕地',
      body: '卫片执法下发{place}图斑，林业按林地定性要林业执法，农业按耕地「非粮化」要农业介入，地籍库里又是未利用地。三家的系统口径各不一样，乡镇拿着三张「整改通知」不知道听谁的，{days}内要报处置结果。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '以最新年度国土变更调查为统一底版，三部门现场联合定性，结论四方签字，一套处置意见对外' },
        { tier: 'good', mods: {}, text: '先行内部会商统一地类口径，再出联合处置单给乡镇' },
        { tier: 'pass', mods: {}, text: '按国土库口径出我方的处置意见，别的部门让他们自己去协调' },
        { tier: 'poor', mods: {}, text: '谁的意见先到就按谁的处理，责任反正三家一起担' }
      ]
    },

    /* --- E5 要素与资金配置（bureau：督察进驻）--- */
    {
      id: 'natres.E5.a', affair: 'executive', line: 'natres', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '国家自然资源督察进驻，第一批调卷清单里有两个项目',
      body: '督察组进驻{place}，首批调阅近三年{amount}宗土地出让卷宗，其中两宗的底价确定过程被单独标出。迎检专班连夜核卷：一宗的集体决策记录只有会议纪要摘要页，另一宗的评估报告出让人与评估机构有业务往来。{days}内要提交说明。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实提交：缺页说明原因并补完整纪要，利益往来如实申报并提出回避与后评估建议，不临时补材料' },
        { tier: 'good', mods: {}, text: '两宗分别出专项说明，缺项限期补齐，主动约见督察组沟通' },
        { tier: 'pass', mods: {}, text: '按现有卷宗提交，督察组问什么答什么' },
        { tier: 'poor', mods: {}, text: '连夜把纪要和评估报告「补齐」了再交，卷面好看要紧' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
