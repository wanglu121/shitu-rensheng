/* ============================================================================
 * L5-content / canon.js —— 设定档（存档内实体登记）
 * ----------------------------------------------------------------------------
 * 第三步重构（docs/event-system-refactor.md）：同一局里，项目名、下属单位、
 * 企业、各条线的人名不再是每次现编，而是落进存档的实体登记，跨月引用同一实体
 * ——第三个月见过的「城投公司」，第九个月还是那一家；教育线反复出现的
 * 背景干部，也是同一批人。
 *
 * 结构（s.canon，缺省合法——旧档没有此字段时按需生成，行为回落现编逻辑）：
 *   s.canon = {
 *     v: 1,
 *     lines: {
 *       <lineKey>: { projects: [...], people: [...] },
 *       ...
 *     },
 *     subunits: [...],       // 本县下属企事业单位（全局一份）
 *     corps: [...]           // 本县企业名（全局一份）
 *   }
 *
 * 生成口径：
 *   · 池子用独立派生流（'canon|…'）一次性生成后落存档，不推进任何 fill 流，
 *     也不影响指纹与抽事件（调度系统不受设定档影响）。
 *   · 语料渲染时用当次 fill 流从池中取名——同一 uid 重建仍逐字稳定。
 *   · 条线组织：项目名/人名按条线分池；单位名按存档（一县一套）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var C = ST.content = ST.content || {};

  /* 各条线的项目名词表（自 corpus.fillSlot 的 project 槽迁入）。
   * 未铺词表的条线不设项目池，渲染侧回落原逻辑（项目链名 / 产业+项目）。 */
  var LINE_PROJECTS = {
    edu: ['新建学校', '学校改扩建', '义务教育薄弱环节改造', '学前教育扩容',
          '智慧校园', '校园安全提升', '产教融合实训基地'],
    fin: ['财政专项资金', '预算绩效评价', '政府投资项目'],
    dev: ['重点建设', '基础设施补短板', '产业园区配套'],
    pub: ['平安建设', '智慧警务', '基层派出所建设', '道路交通安全']
  };
  var POOL = {
    projects: 4,    /* 每条线登记 4 个项目名 */
    people: 8,      /* 每条线登记 8 个背景人名 */
    subunits: 6,    /* 每局登记 6 家下属企事业单位 */
    corps: 6        /* 每局登记 6 家企业 */
  };

  function ensure(s) {
    if (!s.canon || typeof s.canon !== 'object') s.canon = { v: 1, lines: {} };
    if (!s.canon.lines || typeof s.canon.lines !== 'object') s.canon.lines = {};
    return s.canon;
  }

  /* 独立派生流：只由 (seed, key) 决定，与 fill/调度流互不干扰 */
  function stream(s, key) {
    return ST.svc.rng.at(s.seed, 'canon|' + key);
  }

  function pickN(rng, src, n) {
    var pool = (src || []).slice();
    var out = [];
    while (out.length < n && pool.length) {
      out.push(pool.splice(rng.int(pool.length), 1)[0]);
    }
    return out;
  }

  /* —— 项目名池（按条线）。未铺词表的条线返回 null，渲染侧回落原逻辑 —— */
  C.canonProjects = function (s, line) {
    var words = LINE_PROJECTS[line];
    if (!words) return null;
    var cn = ensure(s);
    var ln = cn.lines[line] = cn.lines[line] || {};
    if (!ln.projects || !ln.projects.length) {
      ln.projects = pickN(stream(s, line + '|projects'), words, POOL.projects);
    }
    return ln.projects;
  };

  /* —— 背景人名池（按条线）—— */
  C.canonPeople = function (s, line) {
    var cn = ensure(s);
    var ln = cn.lines[line] = cn.lines[line] || {};
    if (!ln.people || !ln.people.length) {
      ln.people = [];
      for (var i = 0; i < POOL.people; i++)
        ln.people.push(ST.svc.entity
          ? ST.svc.entity.claimPerson(s, 'canon|' + line + '|' + i)
          : C.personName(stream(s, line + '|people')));
    }
    return ln.people;
  };

  /* —— 下属企事业单位（每局一份）—— */
  C.canonSubunits = function (s) {
    var cn = ensure(s);
    if (!cn.subunits || !cn.subunits.length) {
      cn.subunits = [];
      for (var i = 0; i < POOL.subunits; i++)
        cn.subunits.push(ST.svc.entity
          ? ST.svc.entity.claimCorp(s, 'canon|subunit|' + i)
          : pickN(stream(s, 'subunits'), C.names.subunit, 1)[0]);
    }
    return cn.subunits;
  };

  /* —— 企业名（每局一份）—— */
  C.canonCorps = function (s) {
    var cn = ensure(s);
    if (!cn.corps || !cn.corps.length) {
      cn.corps = [];
      for (var i = 0; i < POOL.corps; i++)
        cn.corps.push(ST.svc.entity
          ? ST.svc.entity.claimCorp(s, 'canon|corp|' + i)
          : pickN(stream(s, 'corps'), C.names.corp, 1)[0]);
    }
    return cn.corps;
  };
})(typeof window !== 'undefined' ? window.ST : global.ST);
