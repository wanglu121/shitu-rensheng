/* ============================================================================
 * L5-content / matters / edu.js —— M4 B 条线族第九批：「教育」（edu）
 * ----------------------------------------------------------------------------
 * 口径：C 新增一个主题 ≤1 文件（本文件）+ index.html 登记一行；L2 line 守卫通用就位。
 * 主线：摸底规划 → 经费保障 → 建设师资 → 招生规范 → 教学均衡 → 安全处置 → 督导问效。
 *   「财」具体化由 D5.a 公用经费缺口、E5.a 专项经费超报、M5.a 教育大盘子紧平衡承载；
 *   五角色 C/D/E/M/P 全具名覆盖。避开无顶层 title 的母模板（C4.a/C5.a/C5.c 等）。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var M = ST.matter;
  if (!M) return;

  M.define('edu-cycle', {
    title: '一域学位保障、经费师资与办学监管的推进全链',
    domain: ['edu', 'schooling', 'gov'],
    line: 'edu', sysCls: 'gov',
    source: 'mechanism',
    initiator: 'upper',
    liability: '学位保障与义务教育经费监管责任',

    watchers: [
      { type: 'upper', strength: 0.4 },
      { type: 'mass', strength: 0.35 },
      { type: 'peer', strength: 0.25 },
      { type: 'self', strength: 0.3 },
      { type: 'disc', strength: 0.2 }
    ],

    stages: ['摸底规划', '经费保障', '建设师资', '招生规范', '教学均衡', '安全处置', '督导问效'],

    cast: ['C@gov', 'D@gov', 'E@gov', 'M@gov', 'P@gov'],

    slices: {
      '摸底规划|C@gov': { ref: 'edu.C1.a', flesh: { phase: '摸底规划·适龄儿童超学位缺口', watcher: 'mass' } },
      '摸底规划|P@gov': { ref: 'edu.P2.a', flesh: { phase: '摸底规划·学位供给三年计划', watcher: 'upper' } },
      '摸底规划|E@gov': { ref: 'edu.E3.a', flesh: { phase: '摸底规划·新建小学选址缩地', watcher: 'peer' } },

      '经费保障|D@gov': { ref: 'edu.D5.a', flesh: { phase: '经费保障·公用经费缺口分摊', watcher: 'peer' } },
      '经费保障|E@gov': { ref: 'edu.E5.a', flesh: { phase: '经费保障·专项经费项目超一倍', watcher: 'self' } },
      '经费保障|M@gov': { ref: 'edu.M5.a', flesh: { phase: '经费保障·教育大盘子紧平衡', watcher: 'upper' } },

      '建设师资|D@gov': { ref: 'edu.D4.a', flesh: { phase: '建设师资·食堂改扩建少一间', watcher: 'self' } },
      '建设师资|E@gov': { ref: 'edu.E2.a', flesh: { phase: '建设师资·教师招聘编制报编办', watcher: 'upper' } },

      '招生规范|C@gov': { ref: 'edu.C4.c', flesh: { phase: '招生规范·转学材料齐仍无学位', watcher: 'mass' } },
      '招生规范|D@gov': { ref: 'edu.D2.a', flesh: { phase: '招生规范·择校费家长群发酵', watcher: 'disc' } },
      '招生规范|M@gov': { ref: 'edu.M3.a', flesh: { phase: '招生规范·民办审批缺消防意见', watcher: 'upper' } },

      '教学均衡|C@gov': { ref: 'edu.C7.a', flesh: { phase: '教学均衡·监测报表数一模一样', watcher: 'self' } },
      '教学均衡|M@gov': { ref: 'edu.M5.b', flesh: { phase: '教学均衡·城乡差距配置机制', watcher: 'upper' } },
      '教学均衡|E@gov': { ref: 'edu.E2.b', flesh: { phase: '教学均衡·优质均衡督导指标缺口', watcher: 'upper' } },

      '安全处置|D@gov': { ref: 'edu.D6.b', flesh: { phase: '安全处置·校园掌掴视频流出', watcher: 'mass' } },
      '安全处置|M@gov': { ref: 'edu.M6.a', flesh: { phase: '安全处置·安全事件校长问责', watcher: 'upper' } },
      '安全处置|P@gov': { ref: 'edu.P6.a', flesh: { phase: '安全处置·中考考点状况追问', watcher: 'mass' } },

      '督导问效|E@gov': { ref: 'edu.E7.a', flesh: { phase: '督导问效·评估反馈整改报告', watcher: 'upper' } },
      '督导问效|D@gov': { ref: 'edu.D2.b', flesh: { phase: '督导问效·民办年检生源大户不合格', watcher: 'disc' } },
      '督导问效|P@gov': { ref: 'edu.P3.a', flesh: { phase: '督导问效·校长调整递话电话', watcher: 'disc' } }
    },

    transitions: {
      '摸底规划': { any: '经费保障', poor: { stage: '经费保障', watchers: [{ type: 'upper', strength: 0.6 }] }, idle: '经费保障' },
      '经费保障': { any: '建设师资', poor: { stage: '建设师资', watchers: [{ type: 'peer', strength: 0.6 }] }, idle: '建设师资' },
      '建设师资': { any: '招生规范', poor: { stage: '招生规范', watchers: [{ type: 'self', strength: 0.6 }] }, idle: '招生规范' },
      '招生规范': { any: '教学均衡', poor: { stage: '教学均衡', watchers: [{ type: 'mass', strength: 0.65 }] }, idle: '教学均衡' },
      '教学均衡': { any: '安全处置', poor: { stage: '安全处置', watchers: [{ type: 'upper', strength: 0.65 }] }, idle: '安全处置' },
      '安全处置': { any: '督导问效', poor: { stage: '督导问效', watchers: [{ type: 'disc', strength: 0.7 }] }, idle: '督导问效' },
      '督导问效': { any: null }
    }
  });

  var GEN = (ST.svc && ST.svc.matter && ST.svc.matter.generation) || null;
  if (GEN && GEN.rules) {
    GEN.rules.push({
      source: 'threshold', id: 'edu-by-line', matterId: 'edu-cycle',
      cooldown: 36,
      when: function (s) {
        var I = ST.svc && ST.svc.inst;
        if (!I || !s || typeof I.lineOf !== 'function') return false;
        if (I.sysClsOf(s) !== 'gov' || I.lineOf(s) !== 'edu') return false;
        var sig = s.matterSignals || {};
        return (sig.examine || 0) >= 4 || (sig.project || 0) >= 3;
      }
    });
  }
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
