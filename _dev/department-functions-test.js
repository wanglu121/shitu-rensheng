'use strict';
const assert = require('node:assert/strict');
const ST = require('./_loadall')(), C = ST.content;
const { inst:I, gen:G } = ST.svc;
const seats = [...require('./_scenario-seats')(ST).values()];
const byId = new Map(C.templates.map(t => [t.id,t]));
const additions = C.templates.filter(t => t.factFill?.functionKey);
const allBands = ['town','county','city','province','central'];
const baseFacts = { evidence:'originalMissing',scope:'sharedPrerequisite',resource:'reviewLate',method:'originals' };
const decisions = ['accomplish','improper','procedural','tradeoff'];
const copy = input => JSON.parse(JSON.stringify(input));
let existing = 0, exercised = 0;
assert.deepEqual(new Set(Object.values(C.departmentFunctions).map(r=>r.line)),new Set(Object.keys(C.sectorScenarios)));
assert.equal(byId.size,C.templates.length,'模板ID不冲突');
/* 原目录基数不含两类后加模板：factFill 职能缺口题、projState 项目分支事件
 * （第五步第二层，按条线克隆注册，规模随条线数走）。
 * 2026-12-12 题材扩容：39 线 × 9 新族 × 6 状态 = 2106 张 F4 追加，基数 1909 → 4015。
 * 2026-12-15 C 工程：10 张部门间接口衍生件（drv3.*）追加，基数 4015 → 4025。
 * 2026-12-15 任务B：16 张四类型项目卡 + 8 条联动链（lk.spc 与 lk.insp 族）追加，基数 4025 → 4057。 */
const branchCount = C.templates.filter(t => t.projState).length;
assert.equal(C.templates.length-additions.length-branchCount,4057,'原目录完整保留');
for (const [key,r] of Object.entries(C.departmentFunctions)) {
  const id = r.line+'.FN.'+r.key, t = byId.get(id);
  if (r.existing) {
    existing++;
    assert.ok(!t,key+' 已有题材不重复扩充');
    for (const ref of r.existing) {
      const prior = byId.get(ref);
      assert.ok(prior && !prior.factFill?.functionKey && [prior.ownerLine,prior.line].includes(r.line),
        key+' 必须引用活跃的同职能归口：'+ref);
    }
    continue;
  }
  /* 第五轴 defect 只在多句题材上生效；单句题材 select 会丢弃该键，
   * 期望条件按题材能力构造（2026-12-11）。 */
  const multi = C.scenarioFill.multiDefect(r.scene);
  const facts = multi ? Object.assign({},baseFacts,{defect:'v0'}) : baseFacts;
  assert.equal(t.factFill.functionKey,key);
  assert.equal(t.ownerLine,r.line);
  assert.deepEqual(t.bandGate,r.bands);
  for (const band of allBands) {
    const own = seats.filter(s=>I.lineOf(s)===r.line && I.bandOf(s)===band);
    const eligible = own.filter(s=>I.authorized(s,t,'daily'));
    assert.equal(eligible.length > 0,r.bands.includes(band),key+'/'+band+' 与真实岗位授权一致');
    if (!eligible.length) continue;
    const s = copy(eligible.find(s=>I.roleOf(s)==='D') || eligible[0]);
    const uid = 'department-function-check', item = {uid,tplId:id,caseFacts:facts};
    s.pool = [];
    s.monthEvents = { y:s.date.y,m:s.date.m,officeVersion:4,items:[item],done:[] };
    const ev = G.byUid(s,uid);
    /* 事实句变体里的 {place} 槽位在 build 时渲染成玩家辖区地名，
     * 断言按占位符切分后逐段匹配（2026-12-11）。
     * 2026-12-14 片段级改写：缺陷句/依据句可取 LLM 登记变体，断言放行
     * 「原句或其变体任一命中」——变体由生成期校验锁定事实不变，
     * 这里守住「正文呈现该题材的实质矛盾与证据」的口径。
     * 2026-12-15 A工程波2：缺陷句可整体取层级切面卡点句
     * （bandLayer.bodyFrag / famBodyFrag，多缺陷题材按第五轴取位）。 */
    const blBody=ST.content.bandLayer,meta0=t.factFill||{};
    const bfRaw=blBody&&((blBody.bodyFrag&&blBody.bodyFrag[id+'|'+band])||
      (blBody.famBodyFrag&&blBody.famBodyFrag[(meta0.functionKey?'fn|'+meta0.functionKey:meta0.line+'|'+meta0.index)+'|'+band]));
    const bandDefect=bfRaw?(Array.isArray(bfRaw)?bfRaw[(facts.defect?C.scenarioFill.axes.defect.indexOf(facts.defect):0)%bfRaw.length]:bfRaw):null;
    const wordingOf = sent => [sent].concat((C.corpus.llmFrags && C.corpus.llmFrags.defect[sent]) || [])
      .concat(bandDefect ? [bandDefect] : [])
      .map(w => String(w).split('{place}'));
    const defectHit = wordingOf(r.scene.defect)
      .some(parts => parts.every(p => ev.body.includes(p)));
    const evidWording = [r.scene.evidence].concat((C.corpus.llmFrags && C.corpus.llmFrags.evidence[r.scene.evidence]) || []);
    assert.ok(ev && defectHit && evidWording.some(w => ev.body.includes(w)),key+' 呈现实质矛盾和证据');
    /* 领导端·交办选项由 leader.js 按岗位追加（玩家是领导就有），不属于模板
     * 自身选项集——这里只断言模板四档的决定键。 */
    assert.deepEqual(ev.opts.filter(o=>o.act!=='delegate').map(o=>o.decide).sort(),decisions);
    assert.deepEqual(ev.values.caseFacts,facts,'条件使用当月已保留版本');
    const complete = ev.opts.find(o=>o.decide==='accomplish');
    /* A工程层级切面：选项文案按模板×档位取 bandLayer，职能自身动作的
     * 语义由生成期闸门锁定；断言校验选项文案确实来自层级切面，
     * 缺失回落「保留 remedy 原句」口径。
     * B工程实据轴（2026-12-15）：optsEv0 按 evidence 改写首选项，
     * 对表按当前实情取 optsEv0，缺失回落波1句。 */
    const bl=ST.content.bandLayer,meta=t.factFill||{};
    const blOpts=bl&&bl.opts&&(bl.opts[id+'|'+band]||
      (bl.famOpts&&bl.famOpts[(meta.functionKey?'fn|'+meta.functionKey:meta.line+'|'+meta.index)+'|'+band]));
    const ev0=blOpts&&bl.optsEv0&&bl.optsEv0[id+'|'+band+'|'+facts.evidence];
    /* optsEv0 文案带 {place} 槽位，build 渲染成辖区地名——对表按占位符切分。 */
    const ev0Parts=ev0?String(ev0).split('{place}'):null;
    if(blOpts)assert.ok(ev0Parts
      ?ev0Parts.every(p=>complete.text.includes(p))
      :complete.text===blOpts[0],key+' 完整办理取层级切面文案');
    else assert.ok(complete.text.includes(r.scene.remedy),'完整办理选择保留职能自己的动作');
    const phased = ev.opts.find(o=>o.decide==='tradeoff');
    /* A工程层级切面：折中选项文案按模板×档位取 bandLayer（语义规则由
     * 生成期闸门锁定），缺失回落原句口径。 */
    const per=bl&&bl.opts&&(bl.opts[id+'|'+band]||
      (bl.famOpts&&bl.famOpts[(meta.functionKey?'fn|'+meta.functionKey:meta.line+'|'+meta.index)+'|'+band]));
    if(per)assert.equal(phased.text,per[1],key+' 折中选项取层级切面文案');
    else assert.match(phased.text,/前提没弄清，先不分开做/,'共用前置缺失不靠切分绕过');
    assert.ok(!ev.opts.some(o=>o.startProject),'内容补缺不越权启动项目');
    const rec = G.resolve(s,uid,ev.opts.indexOf(complete));
    assert.equal(rec?.factResult?.status,'pending',key+' 证据不足时原事项继续待核');
    assert.match(rec.outcome,/事情还没全部解决/);
    const next = s.followQueue[0] || s.followBacklog[0];
    assert.ok(next?.root.scene.body && evidWording.some(w => next.root.scene.body.includes(w)),key+' 接续保留部门证据');
    assert.equal(next.root.tplId,id);
    assert.deepEqual(next.root.values.caseFacts,facts);
    exercised++;
  }
}
assert.equal(existing+additions.length,Object.keys(C.departmentFunctions).length,'缺口和新增模板一一对应');
const FSR = new Set(['securities','bank','insurance','market-access','risk-disposal']);
const finance = additions.filter(t=>t.line==='fsr');
assert.deepEqual(new Set(finance.map(t=>t.factFill.functionKey.split('.')[1])),FSR);
assert.ok(finance.every(t=>t.bandGate.join() === 'central' && !t.portfolio),'专业金融监管仅向中央本部门开放');
console.log(`PASS: 39 条线，${existing} 项沿用，${additions.length} 张补缺；${exercised} 个真实部门层级实例化、办理和接续`);
