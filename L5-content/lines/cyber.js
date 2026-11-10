/* ==========================================================================
 * L5-content/lines/cyber.js
 * 说明：本文件头在「批量补槽位」脚本里被覆盖，此处补回 IIFE 与 addTemplates 外壳；
 *       模板正文只多了一处办理时限 {days}（用户 m18422「不应该一模一样」）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'cyber',
    name: '网信',
    tier: '重要',
    depts: ['网络安全和信息化委员会办公室', '网信办', '网信'],
    clusters: ['tech', 'office_affairs', 'statistics'],
    note: '网上的一条视频就能惊动一层楼：舆情巡查、转办闭环、网络安全协调，快与准之间没有缓冲'
  });
  ST.content.addTemplates([
{
      id: 'cyber.C1.a', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一条自来水有异物的视频在群里转',
      body: '一条说自来水有异物的视频在小区群里转，配着一段浑浊的水。供水公司说是管道维修，群里没人信，已经有人在张罗买桶装水。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '先向供水公司和主管部门核实情况，同步起一份简短说明交新闻发布口，报分管' },
        { tier: 'good', mods: {}, text: '把视频和转发情况记录在案，转主管部门核实，回复口径等核实后再定' },
        { tier: 'pass', mods: {}, text: '先报上去，等上级说怎么办' },
        { tier: 'poor', mods: {}, text: '让群主把视频删了，说别传谣' }
      ]
    },

    /* --- C4 审批执行（科员：举报的造谣号）--- */
    {
      id: 'cyber.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '有人举报一个本地号天天发企业负面',
      body: '有网民举报一个本地号连着发几家企业的负面，配图都是从别处搬的。号主说是转载，删了就行。举报人非要一个处理结果。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按举报流程登记，把搬图证据固定下来，转平台依规处置，结果书面回复举报人' },
        { tier: 'good', mods: {}, text: '核实内容是否失实，属实的转平台，回复举报人说已转办' },
        { tier: 'pass', mods: {}, text: '登记一下，等平台自己处置' },
        { tier: 'poor', mods: {}, text: '跟号主打个招呼让他删了，举报那边就说处理过了' }
      ]
    },

    /* --- C7 结果回写（科员：闭环率上不去）--- */
    {
      id: 'cyber.C7.a', affair: 'service', phase: 7, roles: ['C'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '舆情转办闭环率，我们排在后面',
      body: '上级通报舆情转办闭环率，我们排在后面。翻台账才发现，有几条转给部门的，回来只有一句「已处理」，没有时限也没有结果。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把未闭环的逐条清出来追结果，同时把「反馈要件」写进转办单，下月起按要件统计' },
        { tier: 'good', mods: {}, text: '先补追几条关键的，再向部门重申反馈要求' },
        { tier: 'pass', mods: {}, text: '把台账里写着已处理的都标成闭环，先把率提上去' },
        { tier: 'poor', mods: {}, text: '跟上级解释我们人手少，请他们别按这个排名' }
      ]
    },

    /* --- D2 前置把关（分管副职：关键信息基础设施检查进不去）--- */
    {
      id: 'cyber.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '关键信息基础设施检查，单位不配合',
      body: '关键信息基础设施检查，一家单位说系统是上级建的、数据不能给，门都进不去。上级要{days}内出结论，这家单位态度还很硬。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '先书面向其上级主管单位说明检查依据和范围，明确只查配置不取业务数据，同步报上级' },
        { tier: 'good', mods: {}, text: '把检查范围缩到不涉数据的部分，先查能查的，卡住的写成情况说明报上去' },
        { tier: 'pass', mods: {}, text: '让他们自己填个自查表交上来' },
        { tier: 'poor', mods: { overreach: true }, text: '直接让运营商把这家单位的对外线路掐了，逼他们开门' }
      ]
    },

    /* --- D5 要素与资金配置（分管副职：整治投入谁先动）--- */
    {
      id: 'cyber.D5.a', affair: 'clerical', phase: 5, roles: ['D'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '个人信息保护整治，企业都在看别人',
      body: '个人信息保护整治，几家平台都说在改，一问具体改了什么就含糊。企业之间互相看着，谁先真改谁先加成本。上级要{days}内报进展。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '先定一张整改清单和最低要求，抽两家现场看，按清单统一口径报进展' },
        { tier: 'good', mods: {}, text: '让几家报整改台账，逐项对一遍，明显的先点出来' },
        { tier: 'pass', mods: {}, text: '按企业自己报的写成进展报上去' },
        { tier: 'poor', mods: {}, text: '先报一句「正在推进」，具体等上级再来催' }
      ]
    },

    /* --- M3 决策拍板（正职：被攻击之后的责任）--- */
    {
      id: 'cyber.M3.a', affair: 'supervisory', phase: 3, roles: ['M'], size: 2.0, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '系统被攻击，几家单位责任争不清',
      body: '一个系统被攻击，一部分数据被拿走。运维说边界在运营商，运营商说单位自己没打补丁，单位说预算没批。会上三方互相看着。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '先定处置和上报，责任按合同和等保要求逐条对，涉及追责的按程序另起，不在会上定' },
        { tier: 'good', mods: {}, text: '先把漏洞堵上、影响评估出来，责任划分让第三方出个技术意见' },
        { tier: 'pass', mods: {}, text: '会上各打五十大板，写进纪要，别再争' },
        { tier: 'poor', mods: {}, text: '先把责任按到运营商头上，单位那边好交代' }
      ]
    },

    /* --- M6 监督问责（正职：抢购消息要不要封号）--- */
    {
      id: 'cyber.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: true, corrupt: false, frontline: true },
      title: '不实信息引发抢购，账号要不要封',
      body: '一条不实信息说物资要断供，几家超市被抢空，转发还在涨。发的是个本地生活号，运营人说不小心转的，求别封号。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '先让主管部门发供应情况的权威信息压住，账号按平台规则转办处置，处置依据留档' },
        { tier: 'good', mods: {}, text: '要求平台先限流并加注提示，同时约谈运营人，处置结果按规则走' },
        { tier: 'pass', mods: {}, text: '让运营人自己删帖道歉，写个保证书' },
        { tier: 'poor', mods: { overreach: true }, text: '直接下文让平台永久封号，消息压下去再说' }
      ]
    },

    /* --- E2 前置把关（常务副职：公安来调数据）--- */
    {
      id: 'cyber.E2.a', affair: 'executive', phase: 2, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '公安商请调取数据，手续缺一环',
      body: '公安商请调取一批账号数据，材料里缺审批手续。办案的说情况急，先给数据后补手续；网信这边给不给，都在等一句话。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按调取数据的要件逐项对，缺的书面要求补齐，紧急情况走应急通道并同步备案' },
        { tier: 'good', mods: {}, text: '先把能给的要素范围明确，缺手续的部分等补齐，同步报分管' },
        { tier: 'pass', mods: {}, text: '让他们先补手续，补完再说' },
        { tier: 'poor', mods: { overreach: true }, text: '让平台先把数据导出来给了，手续让他们自己后补' }
      ]
    }

  ], 'cyber');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
