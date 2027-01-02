/* ============================================================================
 * L5-content / matters / housing.js —— M4 B 条线族第二批：「住建」（housing）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行，不改 L0–L4 内核；
 *   B 存量语料 ref 复用、旧模板与旧链保留；A① 文本记忆由 M.memoryLine 自动接入。
 *
 * 与既有主题分界：land-cycle 走 xsys 讲「一宗地的出让」交易面，fin-cycle 讲财政
 *   资金线；本主题走 housing 条线讲「住房与城建项目」从摸底、定盘、开工、监管
 *   资金拨付到交付维保与追责的全周期。
 *
 * 条线硬闸（12 锚点第 1 条在 Matter 通道的纯声明落地）：
 *   ① 切面键只写 `阶段|角色@gov`、不写裸 `阶段|角色` 兜底键 → 纪委(disc)/党委(party)/
 *      法检(legal)/人大(npc) 岗位 M.sliceFor 返回 null，M.nextFor 跳过，零出片。
 *   ② 起项规则借 threshold 通道（GEN.generate 的 mechanism 分支不读 r.when，
 *      threshold 分支才调用 r.when），在 when 内纯读判定：
 *      sysClsOf(s)==='gov' && lineOf(s)==='housing' 且既有机制信号
 *      examine>=4 或 project>=3。非本条线政府部门岗位不起项；不清零信号、
 *      不新增信号、不改抽卡权重/rng/卡数。
 *   跨部门调动（2027-01-02 用户授权 L2 落地 line 守卫）：调离本条线或非 gov 池口
 *      → M.onTransfer 置 background=true 退居背景（tick 仍按月推进、事实不改写），
 *      M.nextFor 另有 lineKeep 纯读双保险；调回本条线自动恢复出片。
 *
 * 七阶段：摸底申报 → 方案定盘 → 开工监管 → 资金拨付 → 验收交付 → 物业维保 → 整改问责
 * 切面：18 个全部 ref housing 条线具名模板（零 {subject} 泛化模板、零跨线模板；
 *   剔除量级失真的 housing.E5.a「{amount}的深基坑」实测渲染 6 万元）。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('housing-cycle', {
    title: '一宗住房与城建项目的推进、资金监管与交付',
    domain: ['housing', 'urban', 'gov'],
    line: 'housing', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: '城建工程质量与资金监管责任',

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.4 },
      { type: 'peer', strength: 0.3 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.2 }
    ],

    stages: ['摸底申报', '方案定盘', '开工监管', '资金拨付', '验收交付', '物业维保', '整改问责'],

    /* 只声明 gov 格位：切面键与之精确对应，非政府序列岗位无兜底可退 */
    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@gov'],

    slices: {
      '摸底申报|C@gov': { ref: 'housing.C1.c', flesh: { phase: '摸底申报·六个小区只报三个', watcher: 'self' } },
      '摸底申报|D@gov': { ref: 'housing.D1.b', flesh: { phase: '摸底申报·改造计划抢着要没人理', watcher: 'upper' } },
      '摸底申报|M@gov': { ref: 'housing.M3.d', flesh: { phase: '摸底申报·保障房缺口与需求口径', watcher: 'mass' } },

      '方案定盘|P@gov': { ref: 'housing.P2.a', flesh: { phase: '方案定盘·城建盘子多项目争钱', watcher: 'upper' } },
      '方案定盘|D@gov': { ref: 'housing.D2.a', flesh: { phase: '方案定盘·房企资质核查过会', watcher: 'peer' } },
      '方案定盘|E@gov': { ref: 'housing.E2.a', flesh: { phase: '方案定盘·装修材料抽检口径之争', watcher: 'peer' } },

      '开工监管|M@gov': { ref: 'housing.M3.a', flesh: { phase: '开工监管·坠落事故全城停不停', watcher: 'upper' } },
      '开工监管|C@gov': { ref: 'housing.C4.c', flesh: { phase: '开工监管·围挡倒塌挨着小区口', watcher: 'mass' } },

      '资金拨付|C@gov': { ref: 'housing.C5.a', flesh: { phase: '资金拨付·监管资金与进度对不上', watcher: 'disc' } },
      '资金拨付|D@gov': { ref: 'housing.D4.a', flesh: { phase: '资金拨付·复工先要启动资金', watcher: 'upper' } },

      '验收交付|C@gov': { ref: 'housing.C5.b', flesh: { phase: '验收交付·竣工备案卡在消防意见', watcher: 'self' } },
      '验收交付|D@gov': { ref: 'housing.C4.d', flesh: { phase: '验收交付·精装变简装业主拉横幅', watcher: 'mass' } },
      '验收交付|P@gov': { ref: 'housing.P6.a', flesh: { phase: '验收交付·墙体开裂终身追责', watcher: 'disc' } },

      '物业维保|C@gov': { ref: 'housing.C5.d', flesh: { phase: '物业维保·维修资金修电梯批不下', watcher: 'mass' } },
      '物业维保|D@gov': { ref: 'housing.D5.a', flesh: { phase: '物业维保·物业费涨四成公示争议', watcher: 'mass' } },
      '物业维保|M@gov': { ref: 'housing.M5.b', flesh: { phase: '物业维保·竣工后管网路灯无人接', watcher: 'peer' } },

      '整改问责|M@gov': { ref: 'housing.M6.a', flesh: { phase: '整改问责·监管账户的钱不见了', watcher: 'disc' } },
      '整改问责|P@gov': { ref: 'housing.P3.a', flesh: { phase: '整改问责·保障房公示举报复核', watcher: 'mass' } }
    },

    transitions: {
      '摸底申报': { any: '方案定盘', poor: { stage: '方案定盘', watchers: [{ type: 'mass', strength: 0.6 }] }, idle: '方案定盘' },
      '方案定盘': { any: '开工监管', poor: { stage: '开工监管', watchers: [{ type: 'peer', strength: 0.6 }] }, idle: '开工监管' },
      '开工监管': { any: '资金拨付', poor: { stage: '资金拨付', watchers: [{ type: 'disc', strength: 0.6 }] }, idle: '资金拨付' },
      '资金拨付': { any: '验收交付', poor: { stage: '验收交付', watchers: [{ type: 'upper', strength: 0.65 }] }, idle: '验收交付' },
      '验收交付': { any: '物业维保', poor: { stage: '物业维保', watchers: [{ type: 'mass', strength: 0.65 }] }, idle: '物业维保' },
      '物业维保': { any: '整改问责', poor: { stage: '整改问责', watchers: [{ type: 'disc', strength: 0.6 }] }, idle: '整改问责' },
      '整改问责': { any: null }
    }
  });

  /* 起项规则：借 threshold 通道启用 when（mechanism 分支不读 when），
   * when 内判定本条线政府岗位 + 既有机制信号阈值；cooldown 与活跃不重起由
   * 内核 canStart 统一执行。追加在规则末尾，不改既有任何规则。 */
  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'housing-by-line', matterId: 'housing-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'housing') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
