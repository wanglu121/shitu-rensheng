/* ============================================================================
 * L5-content / matters / transport.js —— M4 B 条线族第四批：「交通」（transport）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行，不改 L0–L4 内核；
 *   B 存量语料 ref 复用、旧模板与旧链保留；A① 文本记忆由 M.memoryLine 自动接入。
 *
 * 主题主线：一段农村公路（含桥涵危桥与沿线客运）从摸底申报、筹资施工、执法治超、
 *   养护责任到客运运营与安全问责的全周期；「财」由 D2.a 配套资金、D1.b 危桥资金、
 *   D5.a 运营里程补贴、P3.a 票价听证等多个含 money 槽具名模板自然承载。
 *
 * 条线硬闸（与 housing/natres 同构纯声明）：
 *   ① 切面键只写 `阶段|角色@gov`、零裸角色键 → 非 gov 池口 sliceFor 全 null；
 *   ② 起项规则借 threshold 通道 when：sysClsOf==='gov' && lineOf==='transport'
 *      且既有信号 examine>=4 或 project>=3；不清零信号、不改权重/rng/卡数。
 *   跨部门调动（2027-01-02 用户授权 L2 落地 line 守卫）：调离本条线或非 gov 池口
 *      → M.onTransfer 置 background=true 退居背景（tick 仍按月推进、事实不改写），
 *      M.nextFor 另有 lineKeep 纯读双保险；调回本条线自动恢复出片。
 *
 * 七阶段：摸底申报 → 方案筹资 → 施工推进 → 执法治超 → 验收养护 → 客运运营 → 安全问效
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('transport-cycle', {
    title: '一段农村公路与沿线运输的建设、资金与监管',
    domain: ['transport', 'infra', 'gov'],
    line: 'transport', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: '公路建设资金与运输安全监管责任',

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.3 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ['摸底申报', '方案筹资', '施工推进', '执法治超', '验收养护', '客运运营', '安全问效'],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@gov'],

    slices: {
      '摸底申报|C@gov': { ref: 'transport.C1.d', flesh: { phase: '摸底申报·路长制公示牌空底数不清', watcher: 'self' } },
      '摸底申报|D@gov': { ref: 'transport.D1.a', flesh: { phase: '摸底申报·班车翻沟整改口径', watcher: 'upper' } },

      '方案筹资|D@gov': { ref: 'transport.D2.a', flesh: { phase: '方案筹资·公路提升配套钱没着落', watcher: 'upper' } },
      '方案筹资|E@gov': { ref: 'transport.E2.a', flesh: { phase: '方案筹资·省道改线段三不管协调', watcher: 'peer' } },

      '施工推进|C@gov': { ref: 'transport.C1.b', flesh: { phase: '施工推进·路修一半配套断供', watcher: 'mass' } },
      '施工推进|D@gov': { ref: 'transport.D1.b', flesh: { phase: '施工推进·危桥四类改造申报', watcher: 'upper' } },

      '执法治超|C@gov': { ref: 'transport.C5.a', flesh: { phase: '执法治超·源头磅单对不上', watcher: 'self' } },
      '执法治超|D@gov': { ref: 'transport.D4.a', flesh: { phase: '执法治超·扣车现场围观拍摄', watcher: 'mass' } },
      '执法治超|M@gov': { ref: 'transport.M5.a', flesh: { phase: '执法治超·两队罚款差一倍', watcher: 'upper' } },

      '验收养护|C@gov': { ref: 'transport.C1.c', flesh: { phase: '验收养护·暴雨水毁路段翻倍', watcher: 'mass' } },
      '验收养护|M@gov': { ref: 'transport.M6.a', flesh: { phase: '验收养护·省道断道追责名单', watcher: 'disc' } },
      '验收养护|P@gov': { ref: 'transport.P6.a', flesh: { phase: '验收养护·重载压桥终身责任追问', watcher: 'disc' } },

      '客运运营|C@gov': { ref: 'transport.C4.d', flesh: { phase: '客运运营·班线卫星定位离线超标', watcher: 'self' } },
      '客运运营|D@gov': { ref: 'transport.D5.a', flesh: { phase: '客运运营·里程虚报补贴核查', watcher: 'self' } },
      '客运运营|M@gov': { ref: 'transport.M3.b', flesh: { phase: '客运运营·亏损停运老人就医难', watcher: 'mass' } },
      '客运运营|P@gov': { ref: 'transport.P3.a', flesh: { phase: '客运运营·票价调整听证博弈', watcher: 'mass' } },

      '安全问效|C@gov': { ref: 'transport.C4.b', flesh: { phase: '安全问效·客车翻下路基重伤', watcher: 'disc' } },
      '安全问效|D@gov': { ref: 'transport.D4.b', flesh: { phase: '安全问效·网约车无证平台推责', watcher: 'mass' } },
      '安全问效|E@gov': { ref: 'transport.E5.a', flesh: { phase: '安全问效·安全巡查整改闭环', watcher: 'upper' } }
    },

    transitions: {
      '摸底申报': { any: '方案筹资', poor: { stage: '方案筹资', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '方案筹资' },
      '方案筹资': { any: '施工推进', poor: { stage: '施工推进', watchers: [{ type: 'peer', strength: 0.6 }] }, idle: '施工推进' },
      '施工推进': { any: '执法治超', poor: { stage: '执法治超', watchers: [{ type: 'disc', strength: 0.6 }] }, idle: '执法治超' },
      '执法治超': { any: '验收养护', poor: { stage: '验收养护', watchers: [{ type: 'mass', strength: 0.6 }] }, idle: '验收养护' },
      '验收养护': { any: '客运运营', poor: { stage: '客运运营', watchers: [{ type: 'disc', strength: 0.65 }] }, idle: '客运运营' },
      '客运运营': { any: '安全问效', poor: { stage: '安全问效', watchers: [{ type: 'upper', strength: 0.7 }] }, idle: '安全问效' },
      '安全问效': { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'transport-by-line', matterId: 'transport-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'transport') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
