const ST = require('./_loadbrowser.js')().ST;
const ids = process.argv.slice(2);
ids.forEach(id => {
  const t = ST.content.templates.filter(x => x.id === id)[0];
  if (!t) { console.log('MISS', id); return; }
  console.log('--- ' + t.id + ' [' + (t.roles || Object.keys(t.variants || {})).join('') + '] p' + t.phase + ' S' + t.size + ' ' + t.source + '/' + t.scope + ' ' + t.line);
  console.log('T: ' + t.title);
  console.log('B: ' + t.body);
  (t.opts || []).forEach(o => console.log('  [' + o.tier + '] ' + o.text));
});
