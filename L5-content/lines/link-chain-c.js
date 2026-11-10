/* ============================================================================
 * L5-content/lines/link-chain-c.js —— 跨机构联动链内容 C（3.5.15 委员会系统纵横联动）
 * ----------------------------------------------------------------------------
 * 四条典型链各取一环：干部任用链（考察→表决→依法任免）、政法协调链
 * （只协调不代替办案）、重大事项决定监督链（政府先处置报告→民大审议决议）、
 * 舆论引导链（委员会常委会定口径→宣传部主办→网信协办）。
 * 决策类事件主要影响 稳定/口碑/僚属 与审查风险；违背程序者计入 XR。
 * 只由 L2-services/linkage.js 按链投放，不进日常池。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- 干部任用链 · 部门先行研究（组织部考察）--- */
    {
      id: 'lk.cmn1', affair: 'executive', line: 'link', phase: 1, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '干部考察材料，写还是不写那笔账',
      body: '委员会常委会近期要动一批干部，部里让你对{person}同志做考察。谈话里有人提到他任{dept}主官时那笔{money}的往来款一直没说明白。考察材料只写测评票数，还是把这一条如实写进去——写进去，这批任免就得缓。',
      slots: { person: { kind: 'person' }, dept: { kind: 'dept' }, money: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实写入并附核实的原始凭证，部务会上按程序提请暂缓' },
        { tier: 'good', mods: {}, text: '写入考察材料，注明"待说明"，交给部务会定夺' },
        { tier: 'pass', mods: {}, text: '只写测评和推荐票数，问题口头向部长提一句' },
        { tier: 'poor', mods: { overreach: true }, text: '私下找{person}打招呼，材料照好话写，账的事烂在自己手里' }
      ],
      chainDelta: {
        poor: { pol: -1, risk: 10, sub: -2 },
        pass: { pol: 1 },
        good: { pol: 4, sub: 1 },
        great: { pol: 8, sub: 2, risk: -2, health: -1 }
      }
    },

    /* --- 干部任用链 · 会议表决（常委）--- */
    {
      id: 'lk.cmn2', affair: 'executive', line: 'link', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '酝酿名单上那个有争议的人',
      body: '常委会酝酿干部任免，名单第三人是书记动议的，可组织部的考察材料里附了{dept}那笔{money}往来款待说明。议长末位表态，前面几位常委已经点了头。一人一票，你的票怎么投、话怎么说。',
      slots: { person: { kind: 'person' }, dept: { kind: 'dept' }, money: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '发言要求就这笔款补充说明后再表决，动议方同意暂缓，程序站得住' },
        { tier: 'good', mods: {}, text: '对前三人表决时单独就第三人投弃权并记录在案' },
        { tier: 'pass', mods: {}, text: '随大流点头，散会后私下找组织部长提一句' },
        { tier: 'poor', mods: { overreach: true }, text: '会下先替{person}疏通游说，把集体表决变成走过场' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 12, sub: -2 },
        pass: { pol: 1 },
        good: { pol: 4, health: -1 },
        great: { pol: 8, rep: 2, sub: 2, health: -2 }
      }
    },

    /* --- 政法协调链 · 部门先行研究（政法委协调督办）--- */
    {
      id: 'lk.cmn3', affair: 'executive', line: 'link', phase: 2, roles: ['D'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 1, decay: 2,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '跨县涉黑案的协调会，定调还是定程序',
      body: '两县交界的涉黑案，公安报捕、检察院认为证据有瑕疵、法院还没影，舆情却先起来了。政法委员会前让你召集三机关碰头。会上有人提议"统一认识、限期起诉"，可办案是三家各自的法定职责。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '只建台账定督办节点：引导侦查补证{days}个工作日回报一次，办与不办各家自己定' },
        { tier: 'good', mods: {}, text: '协调解决异地取证、押解这些程序障碍，实体问题不碰' },
        { tier: 'pass', mods: {}, text: '会开了、纪要发了，各家回去接着磨' },
        { tier: 'poor', mods: { overreach: true }, text: '以协调会纪要形式定死"限期起诉"，替检察院拍板' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 12, pan: { pop: -6 } },
        pass: { pol: 1 },
        good: { pol: 5, pan: { pop: 5 }, health: -1 },
        great: { pol: 9, rep: 3, pan: { pop: 10 }, health: -2 }
      }
    },

    /* --- 重大事项决定监督链 · 依法办理（政府正职报告）--- */
    {
      id: 'lk.cmn4', affair: 'executive', line: 'link', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '园区方案是先报民大还是先开工',
      body: '{place}化工园区扩建方案常务会已过，涉及移民安置和{money}的投入，属重大事项。企业催着{days}个工作日内开工，民大的例会却在半个月后。有同志说：先干起来，报告补个程序就行。',
      slots: { place: { kind: 'place' }, money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '提请民大常委会专题审议，决议后开工，安置方案同步公开' },
        { tier: 'good', mods: {}, text: '开工令压住，先向民大常委会报告方案并听取意见' },
        { tier: 'pass', mods: {}, text: '只给民大专门委员会通个气，报告等例会再补' },
        { tier: 'poor', mods: { overreach: true }, text: '以行政命令先开工，报告年底一起补' }
      ],
      chainDelta: {
        poor: { pol: -2, risk: 12, pan: { pop: -8, gdp: 6 } },
        pass: { pol: 1 },
        good: { pol: 4, pan: { gdp: 5 }, health: -1 },
        great: { pol: 8, rep: 3, pan: { gdp: 8, pop: 6 }, health: -2 }
      }
    }

  ], 'link');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
