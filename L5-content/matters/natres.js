/* ============================================================================
 * L5-content / matters / natres.js —— M4 B 条线族第三批：「国土/自然资源」（natres）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行，不改 L0–L4 内核；
 *   B 存量语料 ref 复用、旧模板与旧链保留；A① 文本记忆由 M.memoryLine 自动接入。
 *
 * 与既有主题分界：land-cycle 复用 xsys 讲「一宗地的出让」通用交易面；本主题
 *   100% 复用 natres 条线具名模板，走耕地占补/图斑 → 选址调规 → 征地补偿 →
 *   供地出让 → 出让金与闲置履约 → 卫片执法 → 不动产登记与督察的自然资源全链。
 *
 * 条线硬闸（与 housing.js 同构的纯声明方案）：
 *   ① 切面键只写 `阶段|角色@gov` 不写裸角色键 → disc/party/legal/npc 池口取片 null；
 *   ② 起项规则借 threshold 通道调用 when（mechanism 分支不读 when），纯读判定
 *      sysClsOf(s)==='gov' && lineOf(s)==='natres' 且既有信号 examine>=4 或
 *      project>=3；不清零信号、不改权重/rng/卡数。
 *   跨部门调动（2027-01-02 用户授权 L2 落地 line 守卫）：调离本条线或非 gov 池口
 *      → M.onTransfer 置 background=true 退居背景（tick 仍按月推进、事实不改写），
 *      M.nextFor 另有 lineKeep 纯读双保险；调回本条线自动恢复出片。
 *
 * 七阶段：图斑摸底 → 选址调规 → 占补征拆 → 供地出让 → 履约催缴 → 卫片执法 → 登记问效
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('natres-cycle', {
    title: '一宗地（含耕地与矿产）的占补、供应、执法与确权',
    domain: ['natres', 'land_use', 'gov'],
    line: 'natres', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: '耕地保护与土地供应监管责任',

    watchers: [
      { type: 'upper', strength: 0.45 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.3 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ['图斑摸底', '选址调规', '占补征拆', '供地出让', '履约催缴', '卫片执法', '登记问效'],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@gov'],

    slices: {
      '图斑摸底|C@gov': { ref: 'natres.C1.c', flesh: { phase: '图斑摸底·非农化图斑压老宅基地', watcher: 'upper' } },
      '图斑摸底|D@gov': { ref: 'natres.D1.a', flesh: { phase: '图斑摸底·小矿整合主体之争', watcher: 'upper' } },
      '图斑摸底|E@gov': { ref: 'natres.E2.a', flesh: { phase: '图斑摸底·卫片林地与库内耕地打架', watcher: 'peer' } },

      '选址调规|M@gov': { ref: 'natres.M3.a', flesh: { phase: '选址调规·招商选址压耕地绿线', watcher: 'upper' } },
      '选址调规|P@gov': { ref: 'natres.P2.a', flesh: { phase: '选址调规·公共服务地改经营性', watcher: 'mass' } },
      '选址调规|D@gov': { ref: 'natres.D2.a', flesh: { phase: '选址调规·调高容积率论证', watcher: 'disc' } },

      '占补征拆|D@gov': { ref: 'natres.D1.b', flesh: { phase: '占补征拆·占补指标调剂卡价格', watcher: 'peer' } },
      '占补征拆|P@gov': { ref: 'natres.P3.a', flesh: { phase: '占补征拆·征地社保安置争议', watcher: 'mass' } },

      '供地出让|C@gov': { ref: 'natres.C1.d', flesh: { phase: '供地出让·地块征拆未完进供地计划', watcher: 'upper' } },
      '供地出让|D@gov': { ref: 'natres.D4.a', flesh: { phase: '供地出让·起拍价门槛说情', watcher: 'disc' } },
      '供地出让|M@gov': { ref: 'natres.M5.a', flesh: { phase: '供地出让·保证金收支两条线对不上', watcher: 'upper' } },

      '履约催缴|C@gov': { ref: 'natres.C5.e', flesh: { phase: '履约催缴·出让金欠款三轮拖', watcher: 'self' } },
      '履约催缴|M@gov': { ref: 'natres.C4.e', flesh: { phase: '履约催缴·满一年未动工闲置认定压件', watcher: 'upper' } },

      '卫片执法|C@gov': { ref: 'natres.C4.b', flesh: { phase: '卫片执法·耕地打地基称村里同意', watcher: 'self' } },
      '卫片执法|M@gov': { ref: 'natres.M6.a', flesh: { phase: '卫片执法·无证厂房要拆要追责', watcher: 'disc' } },
      '卫片执法|P@gov': { ref: 'natres.P6.a', flesh: { phase: '卫片执法·招商占耕问责名单', watcher: 'upper' } },

      '登记问效|M@gov': { ref: 'natres.M3.b', flesh: { phase: '登记问效·十五年无证小区清单', watcher: 'mass' } },
      '登记问效|D@gov': { ref: 'natres.D5.a', flesh: { phase: '登记问效·继承过户公证之争', watcher: 'mass' } },
      '登记问效|C@gov': { ref: 'natres.C7.d', flesh: { phase: '登记问效·批而未供处置率末位', watcher: 'upper' } },
      '登记问效|E@gov': { ref: 'natres.E5.a', flesh: { phase: '登记问效·自然资源督察进驻调卷', watcher: 'upper' } }
    },

    transitions: {
      '图斑摸底': { any: '选址调规', poor: { stage: '选址调规', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '选址调规' },
      '选址调规': { any: '占补征拆', poor: { stage: '占补征拆', watchers: [{ type: 'mass', strength: 0.6 }] }, idle: '占补征拆' },
      '占补征拆': { any: '供地出让', poor: { stage: '供地出让', watchers: [{ type: 'peer', strength: 0.6 }] }, idle: '供地出让' },
      '供地出让': { any: '履约催缴', poor: { stage: '履约催缴', watchers: [{ type: 'disc', strength: 0.6 }] }, idle: '履约催缴' },
      '履约催缴': { any: '卫片执法', poor: { stage: '卫片执法', watchers: [{ type: 'upper', strength: 0.65 }] }, idle: '卫片执法' },
      '卫片执法': { any: '登记问效', poor: { stage: '登记问效', watchers: [{ type: 'disc', strength: 0.7 }] }, idle: '登记问效' },
      '登记问效': { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'natres-by-line', matterId: 'natres-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'natres') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
