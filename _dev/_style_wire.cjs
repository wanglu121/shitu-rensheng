/* 一次性接线产物生成：corpus-style.js 增补 titleTable / unitSet / styleRender。
 * 依据旧包（.tmp/mig/old-*.js，即 git HEAD 版收割包）归约：
 *   - titleTable：档位场景标题改写（pack.title|band → scene.title，仅记录有差异的）；
 *   - unitSet：sceneScale=unit 的包集合（288 张，其余按档位取邻档指向）；
 *   - styleRender：文种渲染器（框句 + 骨架组合 + 篇幅裁剪 + 场景重建）。
 * 用法：node _dev/_style_wire.cjs */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OLD = path.join(ROOT, '.tmp', 'mig');

/* ---- 读取现有查表 ---- */
global.ST = { content: {} };
eval(fs.readFileSync(path.join(ROOT, 'L5-content', 'corpus-style.js'), 'utf8'));
const tables = ST.content.styleTables;

/* ---- 归约旧包：titleTable / unitSet ---- */
const titleTable = {};
const unitSet = {};
let titleCollisions = 0;
for (const f of fs.readdirSync(OLD).filter(f => /^old-.*\.js$/.test(f))) {
  global.ST = { content: {} };
  eval(fs.readFileSync(path.join(OLD, f), 'utf8'));
  const h = ST.content.harvest;
  for (const k of Object.keys(h)) {
    if (!Array.isArray(h[k])) continue;
    for (const p of h[k]) {
      if (!p.bandScenes) continue;
      const scales = Object.keys(p.bandScenes).map(b => p.bandScenes[b].sceneScale);
      if (scales.length && scales.every(s => s === 'unit')) unitSet[p.id] = 1;
      for (const b of Object.keys(p.bandScenes)) {
        const st = p.bandScenes[b].title;
        if (st == null || st === p.title) continue;
        const key = p.title + '|' + b;
        if (titleTable[key] != null && titleTable[key] !== st) titleCollisions++;
        titleTable[key] = st;
      }
    }
  }
}
tables.titleTable = titleTable;
tables.unitSet = unitSet;
console.log('titleTable:', Object.keys(titleTable).length, 'collisions:', titleCollisions,
  'unitSet:', Object.keys(unitSet).length);

/* ---- 文种渲染器源码（写入产物文件） ---- */
const RENDER_SRC = [
  '/* ---- 文种渲染器（2026-12-12 呈现机制接线）----',
  ' * 包只存骨架（facts），正文在此按文种组合：框句（含 {person} 槽，运行时取人名）',
  ' * + 卡点 issue + 来历 origin + 分量 stake。篇幅红线：≤150 字、≤5 句；',
  ' * 超长先丢 origin、再丢 stake、仍超截 issue 前两句。收尾问句不进正文。',
  ' * 档位场景按 rawTable（规则包整段）/ firstTable（首句档位版）重建，',
  ' * 查表不命中不建场景（回退单正文，与旧包无 bandScenes 的行为一致）。',
  ' * 场景结构字段（band/sceneScale/targetBands）按旧包口径还原：unit 包整组自指，',
  ' * 其余按档位取邻档指向——authoredScenarios 视角闸依赖这三个字段，不得省略。 */',
  'ST.styleRender = (function () {',
  '  var T = ST.content.styleTables;',
  '  var FRAMES = {',
  '    doc:     [\'{person}把一份文送到你案头。\', \'{person}送来一件待办公文。\'],',
  '    meeting: [\'{person}把一个议题排上了会。\', \'{person}送来一份上会材料。\'],',
  '    field:   [\'{person}从现场赶回来报告。\', \'{person}报来一线核查情况。\'],',
  '    letter:  [\'{person}转来一封群众来信。\', \'{person}送来一件信访件。\'],',
  '    report:  [\'{person}把报表送到你手上。\', \'{person}报来一期数据。\'],',
  '    duty:    [\'{person}在值班时接了报。\', \'{person}报来值班情况。\'],',
  '    talk:    [\'{person}约你当面谈一次。\', \'{person}当面反映情况。\'],',
  '    notice:  [\'{person}送来一份督办单。\', \'{person}转来一件催办事项。\'],',
  '    ticket:  [\'{person}把一件工单转到你这里。\', \'{person}送来一件诉求工单。\'],',
  '    brief:   [\'{person}报来一份项目简报。\', \'{person}送来项目进展专报。\'],',
  '    source:  [\'{person}移交来一件后续事项。\', \'{person}把这件关联事项转到你手上。\']',
  '  };',
  '  var BOILER = \'本机关收到这一独立业务事项。\';',
  '  var MAXLEN = 150, MAXSENT = 5;',
  '',
  '  function hashId(id) {',
  '    var h = 0;',
  '    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;',
  '    return h;',
  '  }',
  '  function frameOf(pack) {',
  '    var arr = FRAMES[pack.genre] || FRAMES.doc;',
  '    return arr[hashId(pack.id) % arr.length];',
  '  }',
  '  /* 切句：保留原标点；换行视作断句边界（换行符原样保留在句内） */',
  '  function toSentences(s) {',
  '    var out = [], cur = \'\';',
  '    String(s || \'\').split(\'\').forEach(function (ch) {',
  '      cur += ch;',
  '      if (ch === \'。\' || ch === \'！\' || ch === \'？\') { if (cur.trim()) out.push(cur); cur = \'\'; }',
  '      else if (ch === \'\\n\') { if (cur.trim()) out.push(cur); cur = \'\'; }',
  '    });',
  '    if (cur.trim()) out.push(cur);',
  '    return out;',
  '  }',
  '  /* 收尾问句不进正文（设计稿审定：做题感来源） */',
  '  function stripTailQuestions(sents) {',
  '    var out = sents.slice();',
  '    while (out.length && /[？?]\\s*$/.test(out[out.length - 1])) out.pop();',
  '    return out;',
  '  }',
  '  function issueSents(pack) {',
  '    var sents = toSentences((pack.facts && pack.facts.issue) || \'\');',
  '    sents = stripTailQuestions(sents);',
  '    /* 规则包的通用开场句是旧生成器套话，框句已承担引入职能，不重复进正文 */',
  '    if (sents.length && sents[0].replace(/\\n/g, \'\') === BOILER) sents = sents.slice(1);',
  '    return sents;',
  '  }',
  '  function firstSentKey(pack) {',
  '    var s = issueSents(pack);',
  '    return s.length ? s[0].replace(/[。！？]\\s*$/, \'\').replace(/\\n/g, \'\') : \'\';',
  '  }',
  '  /* 渲染前字数估算：{person} 按实际人名约 2 字计 */',
  '  function estLen(s) { return String(s || \'\').replace(/\\{person\\}/g, \'某人\').length; }',
  '  function sentCount(s) { return toSentences(s).length; }',
  '  /* 组合并执行篇幅裁剪：丢 origin → 丢 stake → issue 截前两句 → 截前一句；',
  '   * 兜底只整句丢弃，不在句中硬切（避免截断槽位占位符）。 */',
  '  function assemble(frame, issueText, origin, stake) {',
  '    var issue = issueText, useOrigin = origin || \'\', useStake = stake || \'\';',
  '    function over() {',
  '      var body = frame + issue + useOrigin + useStake;',
  '      return estLen(body) > MAXLEN || sentCount(body) > MAXSENT;',
  '    }',
  '    if (over()) useOrigin = \'\';',
  '    if (over()) useStake = \'\';',
  '    if (over()) issue = toSentences(issue).slice(0, 2).join(\'\');',
  '    if (over()) issue = toSentences(issue).slice(0, 1).join(\'\');',
  '    if (over()) {',
  '      var ss = toSentences(issue);',
  '      while (ss.length > 1 && over()) { ss.pop(); issue = ss.join(\'\'); }',
  '    }',
  '    return frame + issue + useOrigin + useStake;',
  '  }',
  '  /* 顶层正文：框句 + 卡点 + 来历 + 分量 */',
  '  function body(pack) {',
  '    var sents = issueSents(pack);',
  '    if (!sents.length) return frameOf(pack) + ((pack.facts && pack.facts.origin) || \'\') + ((pack.facts && pack.facts.stake) || \'\');',
  '    return assemble(frameOf(pack), sents.join(\'\'), pack.facts.origin, pack.facts.stake);',
  '  }',
  '  /* 档位场景正文：规则包整段沿用旧文（去套话开场、加框句），',
  '   * 其余按同组合但首句换档位版；查表不命中返回 null（不建场景）。 */',
  '  function sceneBody(pack, band) {',
  '    var raw = T.rawTable[pack.id + \'|\' + band];',
  '    if (raw != null) {',
  '      var txt = String(raw);',
  '      if (txt.indexOf(BOILER) === 0) txt = txt.slice(BOILER.length);',
  '      return assemble(frameOf(pack), txt, \'\', \'\');',
  '    }',
  '    var first = T.firstTable[firstSentKey(pack) + \'|\' + band];',
  '    if (first == null) return null;',
  '    var sents = issueSents(pack);',
  '    if (!sents.length) return null;',
  '    return assemble(frameOf(pack), first + \'。\' + sents.slice(1).join(\'\'), pack.facts.origin, pack.facts.stake);',
  '  }',
  '  /* 场景结构字段：unit 尺度包整组 unit/自指；其余按档位取邻档指向 */',
  '  var SCALE = { town: \'local\', county: \'local\', city: \'local\', province: \'regional\', central: \'national\' };',
  '  var ADJ = { town: \'county\', county: \'town\', city: \'county\', province: \'city\', central: \'province\' };',
  '  function bandScenes(pack) {',
  '    if (!pack.bandGate || !pack.bandGate.length) return null;',
  '    var out = null;',
  '    for (var i = 0; i < pack.bandGate.length; i++) {',
  '      var band = pack.bandGate[i];',
  '      var sb = sceneBody(pack, band);',
  '      if (sb == null) continue;',
  '      out = out || {};',
  '      var unit = !!(T.unitSet && T.unitSet[pack.id]);',
  '      out[band] = {',
  '        band: band,',
  '        sceneScale: unit ? \'unit\' : SCALE[band],',
  '        targetBands: [unit ? band : ADJ[band]],',
  '        title: T.titleTable[pack.title + \'|\' + band] || pack.title,',
  '        body: sb,',
  '        actions: (pack.opts || []).map(function (o) { return o.text; })',
  '      };',
  '    }',
  '    return out;',
  '  }',
  '  return { body: body, bandScenes: bandScenes, sceneBody: sceneBody, frameOf: frameOf };',
  '})();',
  ''
].join('\n');

/* ---- 回写 corpus-style.js ---- */
const HEAD = [
  '/* ==========================================================================',
  ' * L5-content/corpus-style.js —— 文种渲染查表与渲染器（2026-12-12 呈现机制迁移产物）',
  ' * 由 _dev/_style_migrate.cjs（骨架化）与 _dev/_style_wire.cjs（接线）从收割包生成。',
  ' * firstTable：档位首句改写（键=原案首句|档位）；rawTable：规则包整段档位文本；',
  ' * titleTable：档位场景标题改写；unitSet：sceneScale=unit 的包集合。',
  ' * styleRender：骨架 → 正文/档位场景的文种渲染器（篇幅红线在此执行）。',
  ' * 红线：本文件不出现运行时禁词表中的任何词。',
  ' * ========================================================================== */',
  '(function (ST) {',
  '  \'use strict\';',
  '  ST.content.styleTables = '
].join('\n');

const FOOT = [
  ';',
  RENDER_SRC,
  '})(typeof window !== \'undefined\'',
  '  ? (window.ST = window.ST || {})',
  '  : (global.ST = global.ST));',
  ''
].join('\n');

const out = HEAD + JSON.stringify(tables, null, 1) + '\n' + FOOT;
fs.writeFileSync(path.join(ROOT, 'L5-content', 'corpus-style.js'), out);
console.log('written corpus-style.js:', out.length, 'chars');
