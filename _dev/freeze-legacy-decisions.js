'use strict';
/* Build the save-only classification table from the last shipped catalog.
 * Usage: node _dev/freeze-legacy-decisions.js /path/to/old/checkout */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const from = path.resolve(process.argv[2]);
const old = require(path.join(from, '_dev/_loadbrowser'))({ skipBoot: true });
assert.deepEqual(old.bad, []);
const groups = { duty: [], style: [], integrity: [] };
for (const t of old.ST.content.templates) {
  const opt = (t.opts || []).find(o => o.decide === 'improper'), mods = opt && opt.mods || {};
  if (opt && !mods.noViolation) groups[mods.corrupt ? 'integrity' : mods.overreach ? 'style' : 'duty'].push(t.id);
}
const rows = [];
for (const [nature, ids] of Object.entries(groups)) {
  ids.sort();
  for (let n = 0; n < ids.length; n += 10) rows.push(`    ['${nature}','${ids.slice(n, n + 10).join(' ')}']`);
}
fs.writeFileSync(path.join(__dirname, '../L5-content/legacy-decisions.js'),
  "/* 仅供旧档明确记载的不当决定恢复；不注册或投放旧事件。 */\n" +
  "(function (C) {\n  'use strict';\n  var byId = C.legacyDecisionNature = Object.create(null);\n  [\n" +
  rows.join(',\n') +
  "\n  ].forEach(function (row) {\n    row[1].split(' ').forEach(function (id) { byId[id] = row[0]; });\n" +
  "  });\n})(typeof window !== 'undefined' ? window.ST.content : global.ST.content);\n");
