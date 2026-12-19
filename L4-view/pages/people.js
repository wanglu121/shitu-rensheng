/* ============================================================================
 * L4-view / pages / people.js —— M2 同僚页（新壳第二页）
 * ----------------------------------------------------------------------------
 * 真源：REDESIGN 6.2 同僚页（僚属/人脉/家庭 · 关系网速览 · 态度与记忆）。
 * 2026-12-19 M2-4 落地。
 *
 * 口径守四句准则"游戏连续、不另起炉灶"：
 *   · 展示现有真源数据（PE.describe 关系人 + PE.peers 僚属 + F.summary 家庭）；
 *   · 不虚构态度条（项目口径"不做好感度"）、不虚构记忆条目（该层 M1 未落地）；
 *   · 关系人落马/被牵连状态如实呈现（沿用旧 UI 置灰口径）。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var V = ST.view = ST.view || {};
  V.pages = V.pages || {};

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = String(text);
    return n;
  }
  function card(title) {
    var c = el('section', 'sh-card');
    c.appendChild(el('h3', 'sh-card-h', title));
    return c;
  }
  function row(k, v, cls) {
    var r = el('div', 'sh-row');
    r.appendChild(el('span', 'sh-k', k));
    r.appendChild(el('b', 'sh-v' + (cls ? ' ' + cls : ''), v));
    return r;
  }
  function bar(pct, cls) {
    var b = el('div', 'sh-bar');
    var f = el('i', 'sh-bar-f' + (cls ? ' ' + cls : ''));
    f.style.width = Math.round(Math.max(0, Math.min(1, pct)) * 100) + '%';
    b.appendChild(f);
    return b;
  }

  /* 左栏：僚属/人脉数值 + 家庭 */
  function statsCard(p) {
    var c = card('僚属与人脉');
    c.appendChild(row('僚属', p.sub, 'blue'));
    c.appendChild(bar(p.sub / 100, 'blue'));
    c.appendChild(row('人脉', p.net, 'blue'));
    c.appendChild(bar(p.net / 100, 'blue'));
    return c;
  }
  function familyCard(p) {
    var c = card('家庭');
    c.appendChild(el('div', 'sh-id-title', p.family || '—'));
    return c;
  }

  /* 中栏：关系网列表（按关系类型分组呈现，落马/被牵连置灰） */
  function relationRows(p) {
    var c = card('关系网（' + p.relationCount + ' 人）');
    if (!p.relations.length) {
      c.appendChild(el('div', 'sh-muted', '当前无可显示的关系人'));
      return c;
    }
    var list = el('div', 'sh-ppl-list');
    p.relations.forEach(function (r) {
      var imp = r.relKey === 'subordinate' && p.implicated && p.implicated === r.name;
      var dead = !r.alive || imp;
      var item = el('div', 'sh-ppl' + (dead ? ' dead' : ''));
      var mid = el('div', 'sh-ppl-mid');
      mid.appendChild(el('b', null, r.name));
      mid.appendChild(el('span', null, r.post || '—'));
      item.appendChild(mid);
      item.appendChild(el('span', 'sh-ppl-rel', r.rel));
      item.appendChild(el('span', 'sh-ppl-st',
        !r.alive ? ('落马' + (r.fallen ? '·' + r.fallen : '')) : (imp ? '被带走调查' : '在位')));
      list.appendChild(item);
    });
    c.appendChild(list);
    return c;
  }

  /* 右栏：关系网速览（各类型计数 + 落马数） */
  function glanceCard(p) {
    var c = card('关系网速览');
    var relLabel = { leader: '领导', mentor: '师生', tongmen: '同门', tongxiang: '同乡',
                     friend: '旧友', kin: '亲戚', subordinate: '僚属' };
    var keys = Object.keys(p.byRel).sort(function (a, b) { return p.byRel[b] - p.byRel[a]; });
    if (!keys.length) c.appendChild(el('div', 'sh-muted', '暂无关系人'));
    keys.forEach(function (k) {
      c.appendChild(row(relLabel[k] || k, p.byRel[k] + ' 人'));
    });
    c.appendChild(row('落马/失联', p.fallenCount, p.fallenCount ? 'red' : ''));
    return c;
  }
  function noteCard() {
    var c = card('说明');
    c.appendChild(el('div', 'sh-muted',
      '关系人随晋升/调动自然更替；本作不设好感度数值，关系亲疏体现在事件与文书里。'));
    return c;
  }

  V.pages.people = function (host, S, refresh) {
    var p = V.vm.people(S);
    if (!p) { host.appendChild(el('div', 'sh-err', '同僚页投影失败')); return; }
    var grid = el('div', 'sh-gov-grid');
    var colL = el('div', 'sh-col sh-col-l');
    var colC = el('div', 'sh-col sh-col-c');
    var colR = el('div', 'sh-col sh-col-r');
    colL.appendChild(statsCard(p));
    colL.appendChild(familyCard(p));
    colC.appendChild(relationRows(p));
    colR.appendChild(glanceCard(p));
    colR.appendChild(noteCard());
    grid.appendChild(colL); grid.appendChild(colC); grid.appendChild(colR);
    host.appendChild(grid);
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
