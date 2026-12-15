/* 一次性清洗：剥离已生成数据中的选项序号前缀，重建台账；带内重复的模板删除待重生成 */
const fs = require('fs');
const PROGRESS = '/root/workspace/dd1524b6-6a4f-415f-a275-b58561fdfd28/repo/_dev/_band_opts_progress.json';
const p = JSON.parse(fs.readFileSync(PROGRESS, 'utf8'));
const strip = s => s.replace(/^[0-3](?:\s+|[、.．:：]\s*)/, '');
let fixed = 0, dropped = 0;
const dead = new Set();
function cleanStore(store, keyOf) {
  Object.keys(store).forEach(k => {
    const per = store[k];
    let changed = false;
    Object.keys(per).forEach(b => {
      const arr = per[b].map(strip);
      if (arr.join('\u0000') !== per[b].join('\u0000')) { per[b] = arr; changed = true; }
      if (new Set(arr).size !== 4) { dead.add(keyOf(k)); }
    });
    if (changed) fixed++;
  });
}
cleanStore(p.opts, k => k);
cleanStore(p.famOpts, k => 'FAM:' + k.split('|')[0]);
dead.forEach(id => {
  if (id.startsWith('FAM:')) { delete p.famOpts[id.slice(4) + '|ALL']; delete p.famDone[id.slice(4)]; }
  else { delete p.opts[id]; delete p.done[id]; }
  dropped++;
});
p.useCount = {};  /* 触发回填重建 */
fs.writeFileSync(PROGRESS, JSON.stringify(p));
console.log('清洗句所在模板组 ' + fixed + '，删除待重生成 ' + dropped + '（' + Array.from(dead).slice(0, 10).join(',') + '）');
