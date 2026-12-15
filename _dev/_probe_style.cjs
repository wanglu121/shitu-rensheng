/* 打样探针：同一事件骨架（dev.C5.a）按三种风格渲染。
 * 目标形态：事件包只存事实与槽位，风格渲染归语料层。
 * 本探针不入库；风格经确认后再动语料层与池子。 */
'use strict';
global.ST = { content: {} };
require(require('path').join(__dirname, '..', 'L5-content', 'harvest', 'approval.js'));
const pkg = ST.content.harvest.approval.find((x) => x.id === 'dev.C5.a');

/* —— 骨架：从包里退出来的事实与槽位（打样阶段手工抽取）—— */
const facts = {
  project: '青云路道路工程',
  amount: '380万元',
  extra: '新增雨水支管工程',
  issue: '新增部分未办理设计变更及现场签证，工程量无法核定',
  basis: '材料涨价有采购合同及发票对应，依据基本齐全',
  rule: '原批复概算仍在有效期内，概算调整须报原审批机关审定',
  acts: pkg.opts.map((o) => o.act),
};

/* —— 三种风格渲染器（打样）—— */
const styles = {
  doc(f) {
    return [
      '〔2026〕城投字 47号　签报',
      '关于' + f.project + '概算调整的请示',
      '',
      '局领导：',
      '　　' + f.project + '施工单位以主要材料价格上涨为由，申请调增投资' + f.amount + '，申请范围包含' + f.extra + '。经初步审核：',
      '　　一、' + f.basis + '；',
      '　　二、' + f.issue + '。',
      '　　' + f.rule + '，我局不宜自行批复。',
      '　　妥否，请批示。',
      '　　　　　　　　　　　　　　　　　　工程科　拟稿',
    ].join('\n');
  },
  call(f) {
    return [
      '「张局，占用您两分钟。' + f.project + '调增概算的申请，贵局应该已经收到了。」',
      '「材料这一块，钢材、水泥都比中标时涨了两成多，我们垫付已经到了极限。' + f.extra.replace('新增', '新增的') + '，变更签证手续我们正在补办。能不能先让施工继续，手续随后补齐？」',
      '',
      '对方把「先干后补」说得很轻巧。',
      '（' + f.issue + '；此时表态同意，即属越权拍板。）',
    ].join('\n');
  },
  meeting(f) {
    return [
      '周例会。工程科长汇报：',
      '「' + f.project + '概算调整，我汇报一下。' + f.basis + '，这部分没有问题。问题在' + f.extra + '——设计变更和现场签证都未办理，工程量无法核定。」',
      '他停了停：「我的意见是拆开申报。材料涨价部分先行上报，新增工程待签证补齐后再报。」',
      '分管副局长放下茶杯：「程序上没有问题？」',
      '',
      '（拆开申报须报原审批机关，周期较长；若有人主张「特事特办」当场拍板，即属越权。）',
    ].join('\n');
  },
};

for (const [name, render] of Object.entries(styles)) {
  console.log('═══════════ ' + name + ' ═══════════');
  console.log(render(facts));
  console.log();
}
console.log('选项（三种风格共用同一组）：');
pkg.opts.forEach((o) => console.log('  [' + o.act + '] ' + o.text));
