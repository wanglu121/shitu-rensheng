/* bureau 来源标签复核（用户 2026-11-10）：挖掘「无上级语境」的误标候选 */
const ST = require('./_loadbrowser.js')().ST;
const tpls = ST.content.templates.filter(t => t.source === 'bureau');
/* 上级语境词：出现任一则 bureau 标签有依据 */
const UP = /省厅|省局|市局|省里|市里|上级|部委|国家|厅里|局里|交办|报送|上报|迎检|督导|督查|督察|部署|函告|发函|来函|复函|通报|专项|统一组织|检查组|验收|考核|抽查|部署会|调度|指令|批示|督办|通知|要求|贯彻|落实上级|层层|对口|垂直|进驻|互查|测评|复核|备案|申报|申请|审批|核定|许可|年检|年审|校验|登记|评估|评审|复审|核查|巡察|巡视|中央|上面|换届|组织上|批复|预警函|新规定/;
const cand = tpls.filter(t => !UP.test(String(t.title) + String(t.body)));
console.log('bureau 总数', tpls.length, '，无上级语境候选', cand.length);
cand.forEach(t => console.log(t.id, '|', String(t.title).slice(0, 44)));
