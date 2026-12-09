/* F6 functional routing for the legacy event corpus. IDs remain findable for old saves. */
(function (ST) {
  'use strict';
  var C = ST.content, G = ST.svc.gen;
  var merged = { commerce:'dev', samr:'dev', medins:'health', miit:'tech', disc:'superv' };
  var shared = /^(derive|follow|trap|crisis|link|xsys|party-lead|duty-personnel|duty-office)$/;
  var count = function (rows) {
    var result = {};
    rows.forEach(function (t) { result[t.line] = (result[t.line] || 0) + 1; });
    return result;
  };
  var originals = count(C.templates);
  var moved = {}, archive = Object.create(null), seen = Object.create(null);
  var noisy = Object.create(null), trimmed = 0, condensed = 0, duplicates = 0;
  function touch(t) { t.version = Math.max(t.version || 1, 2); }
  function parts(t) {
    return [t].concat(t.variants ? Object.keys(t.variants).map(function (k) { return t.variants[k]; }) : []);
  }
  function text(t) {
    var v = t.variants && (t.variants['C@gov.staff'] || t.variants[Object.keys(t.variants)[0]]);
    return (t.title || v && v.title || '') + '\n' + (t.body || v && v.body || '');
  }
  function route(t) {
    var old = t.line, line = merged[old] || old, words = text(t);
    if (shared.test(old)) return old;
    // Determine the responsible authority from the problem, not from collaborating agencies.
    if (/^(gov|dept|agri|natres|mem)$/.test(old) && /取水许可|灌区|水库调度|河道采砂|山洪预警|水利工程|河湖岸线|水土保持|水量分配/.test(words)) line = 'water';
    if (/^(gov|dev|dept|commerce|miit)$/.test(old) && /经济普查|统计调查|入库企业|企业入库|社零指标|数据共享|政务数据平台|统计口径|地区生产总值核算/.test(words)) line = 'data';
    if (/^(gov|dept|office)$/.test(old) && /信访|接访|重复诉求|公车|公务用车|办公用房|机关后勤|政务公开/.test(words)) line = 'govOffice';
    if (/^(gov|dept)$/.test(old) && /密件|保密检查|归档移交|机关组织建设|档案进馆/.test(words)) line = 'office';
    if (/^(gov|dept|mca)$/.test(old) && /退役军人|军休|优抚|残疾人福利/.test(words)) line = 'mca';
    if (/^(gov|dept|edu)$/.test(old) && /全民健身|学校体育|体教融合|体育场馆/.test(words)) line = 'edu';
    if (/^(gov|dept|miit|dev)$/.test(old) && /专利|知识产权|科研诚信|技术转移|科技项目/.test(words)) line = 'tech';
    if (/^(gov|dept|fin|dev)$/.test(old) && /国企负责人|国企重组|国有股权|国资监管|国有产权交易/.test(words)) line = 'fsr';
    if (/^(gov|dept|cyber)$/.test(old) && /应急广播|出版许可|广播电视|作品著作权/.test(words)) line = 'prop';
    if (/^(gov|dept)$/.test(old) && /民生诉求|窗口办事|热线工单|政务服务/.test(words)) line = 'govOffice';
    return line;
  }
  function refine(t) {
    parts(t).forEach(function (v) {
      (v.opts || []).forEach(function (o) {
        var before = o.text || '', s = before;
        // Existing option mechanics and authority verbs remain in place; remove repeated
        // preambles where the following phrase already states the action or the legal step.
        s = s.replace(/；将拟办意见报主管负责人审定$/, function (tail) {
          return /征求.*意见|报上去|报分管|提请|报审|审定|转报|报主管|报有权机关/.test(s.slice(s.indexOf('：') + 1, -tail.length)) ? '' : '，报主管审定';
        });
        if (o.decide === 'improper') s = s.replace(/^(?:利益输送|违规取利|受贿|围猎|权钱交易|处分风险|违纪|不当操作)[：:]\s*/, '');
        if (s !== before) { o.text = s; touch(t); condensed++; }
      });
    });
  }
  function key(t) {
    var a = parts(t).map(function (v) {
      return [v.title, v.body, v.phase, v.affair, v.size, v.roles,
        (v.opts || []).map(function (o) {
          return [o.tier, o.decide, o.advance, o.text, o.mods];
        })];
    });
    return JSON.stringify([t.line, t.source, t.bandGate, t.sysGate, t.seatGate, t.cluster,
      Object.keys(t.variants || {}), a]).replace(/\s+/g, '');
  }
  C.templates = C.templates.filter(function (t) {
    var old = t.line, line = route(t);
    if (line !== old) {
      moved[old + ' → ' + line] = (moved[old + ' → ' + line] || 0) + 1;
      t.line = line; touch(t);
      if (t.responsibility && t.responsibility.line === old) t.responsibility.line = line;
      if (t.cluster === 'commerce_soe' && line === 'data') t.cluster = 'statistics';
    }
    if (old === 'fsr' && !t.bandGate) {
      // Legacy fsr was a financial regulator; only explicit state-owned asset work is local.
      if (!/国有资产|国资|国有企业|国企|出资人|企业国有产权/.test(text(t)) ||
          /证券|保险|期货|银行业|金融监管|投资理财|非法集资|小贷|征信|兑付/.test(text(t))) {
        t.bandGate = ['central']; touch(t);
      }
    }
    if (t.bandGate && t.bandGate.indexOf('national') >= 0)
      t.bandGate = t.bandGate.map(function (b) { return b === 'national' ? 'central' : b; });
    if (t.variants && line === 'superv') Object.keys(t.variants).forEach(function (k) {
      if (k.indexOf('@party') >= 0) t.variants[k.replace('@party','@disc')] = t.variants[k];
    });
    if (t.variants && /^duty-/.test(line)) Object.keys(t.variants).forEach(function (k) {
      if (k.indexOf('@party') >= 0) t.variants[k.replace('@party','@disc')] = t.variants[k];
    });
    var spare = !shared.test(old) && !t.crossMonthRoot && !t.link && !t.chain && !t.project &&
      !t.required && !t.achievement && !(G && G.FOLLOW_PROFILES[t.id]) &&
      ['incident','key','trap','link'].indexOf(t.source) < 0;
    var retired = null;
    if (spare && old === 'united' && /港澳台|海外侨|侨资|侨务|归侨/.test(text(t))) retired = '退役职能';
    refine(t);
    if (spare && !retired) {
      var exact = key(t);
      if (seen[exact]) { retired = seen[exact]; duplicates++; }
      else seen[exact] = t.id;
      // The overfilled combined lines inherited numerous copies of the same
      // meeting/intake frame. Keep each role/source/phase and each distinct title.
      if (['dev','gov','fin','pub','dept','health'].indexOf(line) >= 0 && t.title && !t.variants &&
          /要上会|两个方案|材料[还没]*不齐|领导关注|催得急|要报一份/.test(t.title)) {
        var fingerprint = [line,t.roles,t.phase,t.source,t.title.replace(/\{[^}]+\}/g,'事项')].join('|');
        if (noisy[fingerprint] && !retired) { retired = noisy[fingerprint]; trimmed++; }
        else noisy[fingerprint] = t.id;
      }
    }
    if (!retired) return true;
    archive[t.id] = t;
    return false;
  });
  Object.keys(merged).forEach(function (k) {
    var from = C.lines[k], to = C.lines[merged[k]];
    if (from && to) {
      to.depts = Array.from(new Set(to.depts.concat(from.depts)));
      to.clusters = Array.from(new Set(to.clusters.concat(from.clusters)));
    }
    if (C.lineWords && C.lineWords[k]) {
      var tab = C.lineWords[merged[k]] || (C.lineWords[merged[k]] = {});
      Object.keys(C.lineWords[k]).forEach(function (cluster) {
        tab[cluster] = Array.from(new Set((tab[cluster] || []).concat(C.lineWords[k][cluster])));
      });
      delete C.lineWords[k];
    }
    delete C.lines[k];
    var at = C.lineOrder.indexOf(k);
    if (at >= 0) C.lineOrder.splice(at, 1);
  });
  C.retiredTemplates = archive;
  C.foundationAudit = { before:originals, after:count(C.templates), moved:moved, refinedOptions:condensed,
    duplicates:duplicates, trimmed:trimmed, archived:Object.keys(archive).length };
})(typeof window !== 'undefined' ? window.ST : global.ST);
