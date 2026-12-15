/* 玩家视角断言探针：全量目录 × 岗位档位，正文不得有未填占位符/undefined，
 * 框句人名必须落到具体姓名。用法：node _dev/_style_playerview.cjs */
'use strict';
const LOADED = require('./_loadbrowser.js')();
const ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.gen) { console.error('加载失败：', LOADED.bad); process.exit(2); }
const I = ST.svc.inst;
const TPL = ST.content.templates;
console.log('templates:', TPL.length);

/* 收集全部座位（复用 eventsupplytest 的开局方式） */
const E = ST.rt.engine;
const seats = [];
for (let sd = 1; sd <= 6; sd++) {
  const s = E.newRun(sd * 7919 + 13);
  /* 推进几个月，让岗位/档位多样化 */
  for (let m = 0; m < 3; m++) { try { E.month(s); } catch (e) { break; } }
  seats.push(s);
}
console.log('seats:', seats.length);

let built = 0, bad = [], noPerson = 0, personOk = 0;
const PH = /\{[a-zA-Z_][a-zA-Z0-9_]*\}/;
for (const s of seats) {
  for (const t of TPL) {
    let inst;
    try { inst = I.build(t, s, 'x' + (built % 97)); } catch (e) {
      bad.push(t.id + ' build: ' + e.message); continue;
    }
    built++;
    const txt = inst.title + '|' + inst.body + '|' + inst.opts.map(o => o.text).join('|');
    if (/undefined/.test(txt)) bad.push(t.id + ' undefined in text');
    if (PH.test(inst.body) || PH.test(inst.title)) bad.push(t.id + ' 未填占位符: ' + (inst.body.match(PH) || [])[0]);
    inst.opts.forEach(o => { if (PH.test(o.text)) bad.push(t.id + ' 选项未填: ' + o.text.slice(0, 30)); });
    if (/\{person\}/.test(inst.body)) noPerson++;
    else if (inst.body.indexOf('把一份文送到你案头') >= 0 || inst.body.indexOf('送来') >= 0) personOk++;
  }
}
console.log(JSON.stringify({ built, noPerson, personOk, badCount: bad.length }, null, 1));
if (bad.length) { console.log(bad.slice(0, 20).join('\n')); process.exit(2); }
console.log('玩家视角断言全部通过');
