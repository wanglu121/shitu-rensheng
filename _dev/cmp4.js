/* 对比 -more4 批次手写标签与启发式结果 */
const ST = require('./_loadbrowser.js')().ST;
const fs = require('fs');
const path = require('path');
const tpls = ST.content.templates;

/* 复刻 tagattrs 的规则（保持同步） */
const U2 = new RegExp(['超期','已超','标红','红了','当天','当日','立即','马上','连夜','汛期','汛情','台风','暴雨','塌方','起火','火灾','爆炸','中毒','疫情','群体性','聚集','堵在','堵到','围在','围了','闹到','闹上','讨说法','舆情','发酵','热搜','记者','曝光','采访函','网上传','传开','炸了','停电','断水','断供','失联','事故'].join('|'));
const U1 = new RegExp(['期限','截止','催','限期','月底','月内','周内','天内','日内','时限','倒排','通报','整改','转办单','交办单','督办单','工期','进度','排期','超','快到','逼近','节点'].join('|'));
const P2 = new RegExp(['重点','重大','核心','战略','规划','督察','督查','巡视','巡察','督办','批示','一把手','主要领导','常委','深改','考核','考评','问责','一票否决','政治任务','领导小组','挂牌','红头'].join('|'));
const P1 = new RegExp(['万元','亿元','万块','百万','预算','经费','资金','项目','工程','招商','会签','协调','试点','改革','创建','验收','评审','方案','意见','联席','牵头','签约','开工','指标','专项'].join('|'));
const D2 = new RegExp(['隐患','事故','安全','塌','火','毒','汛','险情','危房','危化','泄漏','渗漏','霉','腐','变质','信访','上访','越级','群体','聚集','维权','舆情','发酵','扩散','传染','疫情','饮用水','断供','拖欠','维权'].join('|'));
const D1 = new RegExp(['整改','超期','逾期','期限','积压','矛盾','缺口','欠','审批','时限','排队','拥堵','烂尾','停工'].join('|'));
const lvl = (r2, r1, txt) => r2.test(txt) ? 2 : (r1.test(txt) ? 1 : 0);

const diff = [];
for (const f of (process.argv[2] ? process.argv[2].split(',') : ['natres-more4', 'housing-more4', 'mee-more4', 'power-more4'])) {
  const txt = fs.readFileSync(path.join('L5-content/lines', f + '.js'), 'utf8');
  for (const m of txt.matchAll(/id:\s*'([^']+)'/g)) {
    const t = tpls.filter(x => x.id === m[1])[0];
    if (!t) continue;
    const s = String(t.title) + ' ' + String(t.body);
    let u = lvl(U2, U1, s), p = lvl(P2, P1, s), d = lvl(D2, D1, s);
    if (t.source === 'incident' && t.line !== 'trap') u = 2;
    if (t.source === 'key') p = 2;
    if (t.line === 'trap') u = 0;
    if (p > 1 && t.source !== 'key' && (t.roles || []).indexOf('C') >= 0) p = 1;
    if (u !== t.urgency || p !== t.priority || d !== t.decay) {
      diff.push({ id: t.id, hand: [t.urgency, t.priority, t.decay].join('/'), auto: [u, p, d].join('/') });
    }
  }
}
console.log('差异条数:', diff.length);
diff.forEach(x => console.log(x.id.padEnd(14), '手写 ' + x.hand + '  启发式 ' + x.auto));
