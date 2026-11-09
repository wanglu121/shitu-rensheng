/* own 来源反向复核：own 里含强上级语境的漏网候选 */
const ST = require('./_loadbrowser.js')().ST;
const UP = /省厅|省局|市局|省里|市里|上级|部委|交办|报送|上报|迎检|督导|督查|巡察|巡视|进驻|检查组|统一组织|考核结果|验收结论/;
const cand = ST.content.templates.filter(t => t.source === 'own' && UP.test(String(t.title) + String(t.body)));
console.log('own 反向候选', cand.length);
cand.forEach(t => console.log(t.id, '|', String(t.title).slice(0, 44)));
