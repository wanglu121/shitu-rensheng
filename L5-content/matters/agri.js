/* ============================================================================
 * L5-content / matters / agri.js —— M4 B 条线族第六批：「农业农村」（agri）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行，不改 L0–L4 内核；
 *   B 存量语料 ref 复用、旧模板与旧链保留；A① 文本记忆由 M.memoryLine 自动接入。
 *
 * 主题主线：高标准农田建设与惠农补贴落实全链——摸底申报、任务分解、施工建设、
 *   资金拨付、验收整改、资产管护到补贴问效。「财」具体化集中在资金拨付阶段：
 *   C5.c 农田资金趴账、D5.a 灾后保险理赔定损、M5.a 救灾资金分配（均含 money 槽），
 *   另有 M3.a 户厕验收尾款与 E5.a 机井移交。
 *
 * 格位说明（如实）：agri 条线具名模板集中在 C/D/E/M，P 角色仅有泛化 `{subject}`
 *   模板（agri.P3.a）且无 variants 可换主官视角——不拿科员正文硬塞给 P 主官，
 *   故 cast 只声明 C/D/E/M 四角色 @gov；P 岗位 sliceFor 返回 null 不投片，事项
 *   仍由 M.tick 自主推进（与 Matter 既有「该格位无切面不投片」语义一致）。
 *
 * 条线硬闸（与 housing/natres/transport 同构纯声明）：
 *   ① 切面键只写 `阶段|角色@gov`、零裸角色键 → 非 gov 池口 sliceFor 全 null；
 *   ② 起项规则借 threshold 通道 when：sysClsOf==='gov' && lineOf==='agri'
 *      且既有信号 examine>=4 或 project>=3；不清零信号、不改权重/rng/卡数。
 *   跨部门调动（2027-01-02 用户授权 L2 落地 line 守卫）：调离本条线或非 gov 池口
 *      → M.onTransfer 置 background=true 退居背景（tick 仍按月推进、事实不改写），
 *      M.nextFor 另有 lineKeep 纯读双保险；调回本条线自动恢复出片。
 *
 * 七阶段：摸底申报 → 任务分解 → 施工建设 → 资金拨付 → 验收整改 → 资产管护 → 补贴问效
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('agri-cycle', {
    title: '一项高标准农田建设与惠农补贴的落实全链',
    domain: ['agri', 'rural', 'gov'],
    line: 'agri', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: '农田建设质量与涉农资金发放责任',

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.25 }
    ],

    stages: ['摸底申报', '任务分解', '施工建设', '资金拨付', '验收整改', '资产管护', '补贴问效'],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov'],

    slices: {
      '摸底申报|C@gov': { ref: 'agri.C1.c', flesh: { phase: '摸底申报·农机补贴经销商代办摸底', watcher: 'self' } },
      '摸底申报|D@gov': { ref: 'agri.D1.a', flesh: { phase: '摸底申报·养殖疫情报告处置口径', watcher: 'upper' } },

      '任务分解|E@gov': { ref: 'agri.E2.a', flesh: { phase: '任务分解·撂荒图斑核处销号', watcher: 'upper' } },
      '任务分解|M@gov': { ref: 'agri.M3.e', flesh: { phase: '任务分解·农户需求与落地差距', watcher: 'mass' } },

      '施工建设|C@gov': { ref: 'agri.C5.a', flesh: { phase: '施工建设·农田工程量超图纸虚报', watcher: 'self' } },
      '施工建设|D@gov': { ref: 'agri.D4.a', flesh: { phase: '施工建设·基本农田种果树恢复令', watcher: 'upper' } },

      '资金拨付|C@gov': { ref: 'agri.C5.c', flesh: { phase: '资金拨付·农田资金趴两标段未拨', watcher: 'upper' } },
      '资金拨付|D@gov': { ref: 'agri.D5.a', flesh: { phase: '资金拨付·灾后保险理赔定损争议', watcher: 'mass' } },
      '资金拨付|M@gov': { ref: 'agri.M5.a', flesh: { phase: '资金拨付·救灾资金受灾面积口径不一', watcher: 'upper' } },

      '验收整改|C@gov': { ref: 'agri.C4.b', flesh: { phase: '验收整改·养殖粪水污染饮水整改', watcher: 'mass' } },
      '验收整改|D@gov': { ref: 'agri.D2.a', flesh: { phase: '验收整改·赶雨季抢章验收', watcher: 'self' } },
      '验收整改|M@gov': { ref: 'agri.M3.a', flesh: { phase: '验收整改·户厕不合格尾款拨不拨', watcher: 'disc' } },

      '资产管护|D@gov': { ref: 'agri.D6.a', flesh: { phase: '资产管护·宅基地审批纠纷信访', watcher: 'mass' } },
      '资产管护|E@gov': { ref: 'agri.E5.a', flesh: { phase: '资产管护·机井泵站移交无人接', watcher: 'peer' } },
      '资产管护|M@gov': { ref: 'agri.M5.b', flesh: { phase: '资产管护·田头到餐桌监管断档', watcher: 'mass' } },

      '补贴问效|C@gov': { ref: 'agri.C7.a', flesh: { phase: '补贴问效·三十台同款收割机骗补疑云', watcher: 'disc' } },
      '补贴问效|D@gov': { ref: 'agri.D5.d', flesh: { phase: '补贴问效·补贴错打进已故户', watcher: 'self' } },
      '补贴问效|M@gov': { ref: 'agri.M6.c', flesh: { phase: '补贴问效·粮企压级打白条堵门', watcher: 'mass' } }
    },

    transitions: {
      '摸底申报': { any: '任务分解', poor: { stage: '任务分解', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '任务分解' },
      '任务分解': { any: '施工建设', poor: { stage: '施工建设', watchers: [{ type: 'mass', strength: 0.6 }] }, idle: '施工建设' },
      '施工建设': { any: '资金拨付', poor: { stage: '资金拨付', watchers: [{ type: 'disc', strength: 0.6 }] }, idle: '资金拨付' },
      '资金拨付': { any: '验收整改', poor: { stage: '验收整改', watchers: [{ type: 'upper', strength: 0.65 }] }, idle: '验收整改' },
      '验收整改': { any: '资产管护', poor: { stage: '资产管护', watchers: [{ type: 'disc', strength: 0.65 }] }, idle: '资产管护' },
      '资产管护': { any: '补贴问效', poor: { stage: '补贴问效', watchers: [{ type: 'mass', strength: 0.6 }] }, idle: '补贴问效' },
      '补贴问效': { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'agri-by-line', matterId: 'agri-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'agri') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
