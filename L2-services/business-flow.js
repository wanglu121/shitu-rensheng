/* 接续仍占原 follow 名额。只保存案例键、节点、真实决定及余项；
 * 内容由目录重建，已办卡仍沿用当月快照。 */
(function (ST) {
  'use strict';
  var G = ST.svc.gen, I = ST.svc.inst;
  G.queueBusinessFollow = function (s,it,ins,opt,rec,tpl) {
    var fw = it.fw, prior = fw && fw.businessFlow;
    var key = prior && prior.key || tpl.caseKey;
    if (!key) return false;
    var spec = ST.content.businessCases[key];
    if (!spec) return true; // 已退役案例不能误接到旧通用两环。
    s.businessFlows = s.businessFlows || [];
    var flow = prior && s.businessFlows.filter(function (f) {return f.id===prior.episode;})[0];
    if (!flow) {
      flow = {id:it.uid,key:key,step:0,state:'new',attempt:0,residual:[],history:[],
        ownerScope:ST.svc.project.scopeOf(s.post),ownerPlace:ST.svc.project.placeOf(s.post)};
      s.businessFlows.push(flow);
    }
    var step = prior ? prior.step : 0;
    flow.history.push({uid:it.uid,step:step,y:s.date.y,m:s.date.m,decide:rec.decide,
      text:rec.text,state:prior && prior.state || 'new'});
    rec.businessFlow=flow.id;
    if (flow.ownerScope !== ST.svc.project.scopeOf(s.post)) {
      flow.handedOver=true;flow.personalExplained=rec.decide!=='improper';
      rec.flowOutcome='本人经办记录已提交，原业务和余项由接手机关继续办理';
      return true;
    }
    if (I.roleOf(s)==='C' && ins.scope!=='internal' && rec.decide!=='improper') {
      flow.state='authority';flow.awaitingAuthority=true;
      flow.authorityStep=step;
      flow.authorityParent={uid:it.uid,tplId:it.tplId,title:ins.title,choice:{
        text:rec.text,decide:rec.decide,tier:rec.tier},values:ins.values||{}};
      flow.root=fw && fw.root || flow.authorityParent;
      rec.flowOutcome='本节点拟办已报审，等待主管核定及实际落实，未推进业务阶段';
      return true;
    }
    if (rec.decide==='improper') {
      flow.state='repair';flow.personal=true;flow.attempt++;
    } else if (rec.decide==='procedural') {
      flow.state='pending';flow.attempt++;
    } else {
      if (rec.decide==='tradeoff') {
        if (flow.residual.indexOf(step)<0) flow.residual.push(step);
        flow.state='partial';
      } else {
        // 完整选项明示补齐前节点余项；不能在程序和取舍选项中清除。
        flow.residual=[];flow.state='verified';
      }
      if (step===spec.stages.length-1 && !flow.residual.length) flow.closed=true;
      else if (step<spec.stages.length-1) step++;
      else flow.attempt++;
    }
    flow.step=step;
    rec.flowOutcome=flow.closed?'业务链已完成实质复核，原决定与各节点记录保留':
      flow.state==='pending'?'本节点仍待核定，按原程序接续':
      flow.state==='repair'?'前次不当办理需纠正，原件与责任记录保留':
      flow.state==='partial'?'本期范围已办理，余项随业务链接续':'本节点已推进，下一节点按期核验';
    if (flow.closed) return true;
    var parent={uid:it.uid,tplId:it.tplId,title:ins.title,choice:{
      text:rec.text,decide:rec.decide,tier:rec.tier},values:ins.values||{}};
    var root=fw && fw.root || parent;
    G.enqueueBusiness(s,flow,parent,root);
    rec.followRoot=root.uid;rec.followRoute='business:'+key+':'+step+':'+flow.state;
    return true;
  };
  G.enqueueBusiness=function(s,flow,parent,root) {
    var key=flow.key, step=flow.step, spec=ST.content.businessCases[key], now=ST.svc.pool.monthIndex(s);
    var next={businessFlow:{key:key,episode:flow.id,step:step,state:flow.state,attempt:flow.attempt},
      ring:flow.history.length,root:root,parent:parent,origin:root.title,originUid:root.uid,
      originTplId:root.tplId,subject:spec.names[I.bandOf(s)==='central'?2:I.bandOf(s)==='province'?1:0],
      ownerLine:spec.line,ownerScope:flow.ownerScope,ownerPlace:flow.ownerPlace,
      personal:!!flow.personal,values:{},queuedAt:now,dueAt:now+(flow.state==='verified'?2:1)};
    s.followQueue=s.followQueue||[];s.followBacklog=s.followBacklog||[];
    (s.followQueue.length<G.FOLLOW_QUEUE_MAX?s.followQueue:s.followBacklog).push(next);
  };
  G.businessAuthority=function(s,c) {
    var flow=(s.businessFlows||[]).filter(function(f){return f.id===c.businessEpisode;})[0];
    if (!flow || !flow.awaitingAuthority || flow.authorityParent.uid!==c.uid) return;
    flow.awaitingAuthority=false;
    flow.history.push({uid:c.id,step:flow.authorityStep,y:s.date.y,m:s.date.m,authority:c.status,
      text:c.history.length?c.history[c.history.length-1].text:'主管审核记录'});
    if (c.status==='handedOver') {flow.handedOver=true;return;}
    var last=ST.content.businessCases[flow.key].stages.length-1;
    if (c.status==='fulfilled') {
      if (c.factor<1 || c.decide==='tradeoff') {
        flow.state='partial';
        if (flow.residual.indexOf(flow.authorityStep)<0) flow.residual.push(flow.authorityStep);
      } else {flow.state='verified';flow.residual=[];}
      if (flow.authorityStep===last && !flow.residual.length) {flow.closed=true;return;}
      flow.step=Math.min(last,flow.authorityStep+1);
    } else {flow.state='pending';flow.step=flow.authorityStep;flow.attempt++;}
    G.enqueueBusiness(s,flow,flow.authorityParent,flow.root);
  };
  G.businessFollowTemplate = function (tpl,fw,s) {
    var b=fw.businessFlow, spec=ST.content.businessCases[b.key];
    var scene=spec && ST.content.businessScene(b.key,I.bandOf(s),b.step,b.state);
    if (!scene) return tpl;
    var role=I.roleOf(s), internal=/^duty-/.test(spec.line);
    var copy=Object.assign({},I.effectiveTpl(tpl,s),scene,{
      variants:null,roles:[role],line:'follow',ownerLine:spec.line,ownerScope:'case',
      responsibility:{line:spec.line},bandGate:[I.bandOf(s)],phase:role==='C'?4:5,
      affair:role==='C'?'executive':'supervisory',size:role==='C'?0.5:role==='D'?1:1.5,
      scope:internal?'internal':'external',achievement:internal?'office':'business',slots:{},source:scene.source,
      caseKey:b.key,coreKey:'case.'+b.key+'.'+b.step,authoredScenarios:true});
    copy.body+='\n前次实际选择：'+(fw.parent && fw.parent.choice && fw.parent.choice.text || '见原记录');
    var prefix=b.state==='repair'?'先保全原件、依法纠正前次删改与实际影响，再':
      b.state==='partial'?'先逐项核实并补齐前节点余项，再':'';
    var labels={C:'核实后拟成办理意见并报主管审定：',D:'审核承办意见及授权边界：',
      E:'协调承办环节的证据和资源：',M:'按本机关职责安排办理：',P:'按议事程序研究本机关安排：'};
    copy.opts=scene.actions.map(function(text,n) {
      return {tier:['great','good','pass','poor'][n],decide:['accomplish','tradeoff','procedural','improper'][n],
        text:n===3?text:(labels[role]||'核实本职责内办理：')+(n===0?prefix:'')+text,
        advance:false,mods:n===3?{overreach:1,noBenefit:true}:{}};
    });
    if (fw.personal && fw.ownerScope!==ST.svc.project.scopeOf(s.post)) {
      copy.ownerScope='personal';
      copy.achievement='office';
      copy.body+='\n你已调离原机关，本轮仅提交本人知情记录，业务由原单位继续依法办理。';
      ['提交完整原件和本人经办记录，配合有权机关核查，原业务交接手单位',
        '先提交可核的本人经办事实，待核部分说明来源和补证期限，业务交接手单位',
        '保留原件提交本人责任说明，等有权机关核定，不代替原单位决定业务',
        '删去本人参与记录，把责任推给接手人员'].forEach(function(text,n){copy.opts[n].text=text;});
    }
    return ST.svc.office?ST.svc.office.consequence(s,copy,copy.ownerScope==='personal',spec.line):copy;
  };
})(typeof window !== 'undefined' ? window.ST : global.ST);
