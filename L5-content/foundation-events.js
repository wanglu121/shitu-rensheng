/* F5/F6 的事件主责与投放口。名单外的事件不得注册到活跃目录。 */
(function (ST) {
  'use strict';
  var C = ST.content, G = ST.svc.gen, I = ST.cfg.institutions, D = ST.cfg.decisionPlay;
  var R = ['great', 'good', 'pass', 'poor'];
  var K = ['accomplish', 'tradeoff', 'procedural', 'improper'];
  var raw = Object.create(null);
  C.templates.forEach(function (t) { raw[t.id] = t; });
  var active = Object.create(null);
  var merged = { commerce:'dev', samr:'dev', medins:'health', miit:'tech', disc:'superv' };

  function sources(t, source) {
    if (!source) return t.source;
    return { o:'own', p:'people', b:'bureau', x:'cross', k:'key' }[source];
  }
  function cleanOption(text) {
    return String(text).replace(/^(?:完整办理|实质办理|分步办理|分期办理|程序性办理|程序合规|违规强推|违规取利|不当操作)[：:]\s*/,
      '').replace(/^(?:利益输送|违纪行为|处分风险)[：:]\s*/, '');
  }
  function actionText(o) {
    // 角色版本保留该题实质动作，剥离旧稿的拟办/档位标签和重复的报审尾句。
    var text = cleanOption(o.text).replace(/；(?:将拟办意见报主管负责人审定|报主管审定)$/, '');
    var first = text.indexOf('：');
    if (!o.advance && first > 0 && first < 25 && text.length - first > 12) text = text.slice(first + 1);
    return text.replace(/^拟(?:建议|组织|提出|安排|核查)?/,'').replace(/科员自行/g,'未经授权')
      .replace(/[。；]+$/, '');
  }
  function define(t, route, owner, scope) {
    if (active[t.id]) throw new Error('重复的事件目录条目：' + t.id);
    t.line = route;
    t.ownerLine = owner;
    t.version = 4;
    if (scope) t.ownerScope = scope;
    if (t.responsibility && t.responsibility.line && route === owner) {
      t.responsibility = Object.assign({}, t.responsibility, { line:owner });
    }
    if (t.bandGate) t.bandGate = t.bandGate.map(function (b) { return b === 'national' ? 'central' : b; });
    active[t.id] = t;
    return t;
  }
  function measures(opts, id) {
    if (!opts || opts.length !== 4 || new Set(opts.map(function (o) { return o.decide || K[R.indexOf(o.tier)]; })).size !== 4) {
      throw new Error(id + '：事件必须各有一个完整办理、取舍、程序和不当决定');
    }
    return opts.map(function (o) {
      return Object.assign({}, o, { decide:o.decide || K[R.indexOf(o.tier)], text:cleanOption(o.text) });
    });
  }
  function declareSlots(t) {
    var kinds={subject:'word',dept:'dept',project:'project',place:'place',amount:'money',
      money:'money',org:'org',person:'person',cadre:'cadre',cnt:'count',days:'days',soon:'soon'};
    t.slots=Object.assign({},t.slots);
    var text=t.title+'\n'+t.body+'\n'+t.opts.map(function(o){return o.text;}).join('\n');
    ST.svc.template.placeholders(text).forEach(function(key) {
      if(t.slots[key])return;
      if(!kinds[key])throw new Error(t.id+'：缺少明确的槽位类型 '+key);
      t.slots[key]={kind:kinds[key]};
    });
  }
  var system = { org:'party', prop:'party', polaff:'party', united:'party', cyber:'party', office:'party',
    policy:'party', 'party-lead':'party', court:'legal', proc:'legal', superv:'disc', npc:'npc' };
  var starts = {
    own:'这是本机关在办事项。', people:'当事人要求就这个问题得到实际答复。',
    bureau:'主管机关要求报送事实、依据和处理结果。', cross:'协作单位正在等本机关的书面意见。',
    key:'主管机关把进度和实际结果都列入本次督办。'
  };
  var job = {
    'C.staff':['你负责逐项核实和拟办，涉及改变权利、资金或范围的决定须交有权负责人。','拟办','，将意见和依据一并报审','，把本期可办范围和余项期限一并报审','，将待核事实和权限问题列入报审件'],
    'C.inner':['你负责科室的办理质量和复核，科室不能代替机关作最终决定。','复核','；由科室汇总依据报分管审定','；把剩余事项列入科室复核清单并报分管','；保留原件，按职责移送或提交分管'],
    D:['你审核分管范围内的承办意见，改变方案、资金或权利的事项须按相应权限决定。','审核','；由主办科室按审定结果推进','；限期检查余项，超出分工的提交机关审定','；保持原办理边界，等有权负责人核定'],
    E:['你需要解决内部衔接与多个承办环节的冲突，重大事项须履行集体程序。','协调','；核清各方的承办责任和结果检查节点','；锁定本期工作，余项随责任清单排期','；汇集不同意见和证据，提交有权机关'],
    M:['你审定本机关承担的工作；独立审查、其他机关权力及集体决定均按各自程序办理。','审定','；命主办环节对完成结果负责','；把未完成部分、责任和恢复条件写入决定','；保留异议与证据，交相应的有权环节'],
    P:['你组织会议研究本机关职责内的事项，业务结论仍按法定或集体程序作出。','议事','；由相应的责任方反馈执行结果','；确定本期范围，把其他部分写入下一次审查议程','；记录权限和证据缺口，安排复核议程'],
    'D.head':['你只协调分工范围内的责任单位，专业审批、执法和个案决定由主责机关办理。','分管协调','；明确主责、协办和回报时限，业务决定由主责机关作出','；协调有限资源并登记未覆盖部分，业务手续仍由主责机关办理','；提交政府协调的争点，专业结论由主管机关另行作出'],
    'E.head':['你负责核对分管部门间的资金、工期及职责接口，超出分工的提交政府集体研究。','常务协调','；请主责机关核验落实条件，再安排相关部门衔接','；排定跨部门先后次序，听取主责机关对遗漏任务的说明','；提交集体会商的争点，报送不能代替主管机关决定']
  };
  function choice(name, actions) {
    var j = job[name], wrap = {
      '拟办':['把以下处理意见及支持材料拟成送审件：','拟报本期先行方案：','拟列一份待办、待审清单：'],
      '复核':['拿下列步骤逐个复核科室办理意见：','复核本期可落地的部分：','固定分歧并补报审查节点：'],
      '审核':['审核承办方案和适用条件：','核准承办方案的分步安排：','将不能在分工内决定的事项按程序报送：'],
      '协调':['组织各承办环节一起核对这套安排：','约定本期先办范围：','将资源与职权缺口按原始记录送审：'],
      '审定':['安排主办部门落实这套方案：','审定本期可承受的方案：','作出留待复核的程序安排：'],
      '议事':['列入议程逐项研究：','在议程中先研究本期具备条件的部分：','记录分歧，安排延期审查：'],
      '分管协调':['召集相关部门核对以下办理安排：','请主责机关先落实时间敏感的部分：','把需要本级政府协调的事项单列：'],
      '常务协调':['召集主责和配合机关，把责任、资源和时序对齐：','在现有资源内排出分步协调方案：','将各机关争点和缺口提交政府会商：']
    }[j[1]];
    return actions.map(function (o) {
      var k = K.indexOf(o.decide), text = actionText(o);
      var out = Object.assign({}, o, { text:k === 3 ? text : wrap[k] + text + j[k+2] });
      // 本部门办理与跨机关协调的权限不同，协调者不发放本部门的款项、不启动项目。
      if (name === 'D.head' || name === 'E.head') {
        delete out.startProject;
        delete out.policy;
        out.advance = false;
      }
      if (name !== 'M') delete out.startProject;
      return out;
    });
  }
  function variant(t, key, name, actions, body) {
    var r = key.charAt(0), s = t.source;
    var flags = Object.assign({}, t.flags);
    var result = { title:t.title, body:body + '\n' + job[name][0], source:s, slots:t.slots || {},
      phase:r === 'C' ? 4 : 5, affair:r === 'C' ? 'executive' : 'supervisory',
      size:r === 'C' ? 0.5 : r === 'D' ? 1 : 1.5, flags:flags, opts:choice(name, actions) };
    if (t.bandScenes) {
      result.bandViews = {};
      Object.keys(t.bandScenes).forEach(function (band) {
        var scene = t.bandScenes[band], opts = scene.actions.map(function (text,n) {
          return Object.assign({}, actions[n], { text:text });
        });
        if (name === 'D.head' || name === 'E.head') opts = opts.map(function (o,n) {
          if (n === 3) return Object.assign({}, o, { text:'为赶协调进度，向职责外单位直接下达业务结论，并删除主责机关的不同意见' });
          return Object.assign({}, o, { text:n === 0 ? '商请主责机关核对' + scene.evidence +
            '并处理已发现的业务缺陷；协调配合单位的资源、时序和反馈节点' :
            n === 1 ? '协调主责机关先完成已核实且资源允许的部分，剩余事项另列复核与支持期限' :
            '保留主责和协作机关的原始意见，将分工或资源争点提交本级政府研究，专业结论仍由主责机关作出' });
        });
        result.bandViews[band] = Object.assign({}, result, scene, { body:scene.body + '\n' + job[name][0],
          opts:choice(name,opts), slots:t.slots || {} });
        delete result.bandViews[band].actions;
        delete result.bandViews[band].bandViews;
      });
    }
    return result;
  }
  function daily(t, owner, meta) {
    meta = meta || {};
    var sys = meta.system || system[owner] || 'gov';
    var opts = measures(t.opts, t.id);
    declareSlots(t);
    var body = starts[t.source] + '\n' + t.body;
    var v = {};
    if (!t.title || !t.body) throw new Error('缺少事件事实：' + t.id);
    if (t.bandGate == null && meta.bandGate) t.bandGate = meta.bandGate;
    var keep = !meta.rewrite && (meta.native || !!(D.options[t.id] || G.FOLLOW_PROFILES[t.id] || opts.some(function (o) { return o.startProject; })));
    t.opts = opts;
    if (!keep) {
      (meta.functionOnly ? ['gov','party','legal','disc','npc'] : [sys]).forEach(function (systemKey) {
        ['C.staff','C.inner','D','E','M','P'].forEach(function (name) {
          var p = name.split('.'), key = p[0] + '@' + systemKey + (p[1] ? '.' + p[1] : '');
          v[key] = variant(t, key, name, opts, body);
        });
      });
      if (owner === 'gov' || meta.coordinate) {
        ['D','E'].forEach(function (r) {
          var key = r + '@gov.head';
          v[key] = variant(t, key, r + '.head', opts, body);
        });
      }
      t.variants = v;
    } else {
      // 原节点的选项索引还关联预算、项目或后续；改写不得挪动索引。
      t.body = body;
      if (t.variants) Object.keys(t.variants).forEach(function (key) {
        var row = t.variants[key];
        row.opts = measures(row.opts, t.id + '/' + key);
        row.body = (starts[row.source || t.source] || '') + '\n' + row.body;
      });
    }
    t.portfolio = !!meta.coordinate;
    t.foundationDaily = true;
    // 类别由题材注册信息声明，结算层不通过标题或选项文案猜测政绩。
    t.achievement = meta.achievement || (t.scope === 'internal' ? 'office' : 'business');
    if (meta.functionOnly) t.functionOnly = true;
    if (meta.assists) t.assistLines = meta.assists;
    return define(t, owner, meta.deptOwner || owner, meta.functionOnly ? 'unit' : null);
  }
  // 上轮只用岗位前缀扩大投放的旧日常题全部退出。保留的资源/项目入口逐题重写事实，
  // 其余由下面的分层业务题替换；不是把基层个案冒充成中央材料审查。
  var roots = {
    'dev.C5.a':'工程概算变更的证据和权限|{project}申请调增{amount}。申请包含材料涨价与新增工程，新增部分没有完整变更签证。原审批范围仍有效，本机关须核清差额和依据，调整决定报原有权审批机关。',
    'dev.D2.d':'未批变更不能倒填进原概算|{project}已发生{amount}的超概算支出，部分对应未经批准的变更。项目单位请求把既成支出直接转成合法概算；需区分真实工程量、程序缺口和应依法处理的责任。',
    'dev.E2.b':'专家评审意见仍有前置条件|{project}的技术评审意见要求补充资料，用地和环评的必要手续尚未完成。申报窗口还有{days}，本机关只能核实条件、协调合法补报，不将技术意见当成正式许可。',
    'dev.M3.a':'产业合作方案包含政府回购条款|{org}拟在{place}实施{project}，要求政府承诺配套与固定收益回购。财政、自然资源和司法意见尚有分歧。本机关须形成投资与风险意见，政府承诺及专业许可各按相应程序决定。',
    'dev.M3.b':'招商配套不能超出政策与预算|{org}提出土地、电价与宿舍三项条件，合计影响{amount}的建设和运营投入。本机关需核实投资条件及政策边界；价格、用地和预算决定分别由有权机关依法办理。',
    'dev.M3.c':'片区开发方案的回购风险|{place}片区开发缺少已落实资本金，拟以投资人带资建设和政府分期回购补足{amount}。方案尚未形成合法财政安排，本机关需要核实投资路径并说明债务与许可风险。',
    'dev.P2.b':'投资方案的风险意见必须完整|{project}的部门研究材料包含按固定收益回购股权的条款，财政意见未签、合法性意见提出异议。本机关议事只能研究本部门投资意见，不能代替政府和审批机关批准承诺。',
    'fin.C4.a':'合同与工程量不一致的支付申请|{project}申请付款，送审清单与合同计量范围不一致。监理签字不能证明所有款项均满足支付条件；本机关须分开已核实、争议和未取得合法预算依据的部分。',
    'fin.C4.c':'收款账户变更缺少有效证明|{dept}提交{amount}的支付申请，合同与申请账户名称不同。收款方称账户已变更，尚未提交可核证明。本机关需要核实真实债权人与合法付款条件，不能凭口头说明改账户。',
    'fin.C5.a':'工资与民生支付存在真实库款缺口|本期已获批工资与必要民生支出同时到期，可用库款不足。{dept}还申请安排{subject}经费。需据实提出优先保障、可调支出与合法支持安排，不将预测收入记为可用现金。',
    'fin.D2.c':'超预算支出尚未取得调整依据|{dept}申请支付{amount}，超出有效预算指标；预算调整仍未依法完成。供应商催付不改变预算权限。本机关须核实实际合同义务、合法指标和暂不可支付的部分。',
    'fin.E3.a':'建设资金路径需要合法依据|{project}缺少已落实资金，部门提出压减可调支出、申请合规债券或由平台垫资三条路径。压减涉及现有任务，债券受额度与用途约束，平台垫资不能规避债务程序。',
    'fin.E3.c':'救灾支出与后续应急储备如何兼顾|属地报送{place}灾损与抢修需求{amount}，已有预备费也要保障后续风险。本机关须核清用途、支出责任和合法补助渠道，再按财政程序形成方案。',
    'fin.M3.b':'已建工程后续资金未落实|{project}主体已完成，后续{amount}尚无合法来源。项目单位要求企业垫资。财政需核实有效义务、维护与缓建成本，依法提出资金或分期安排，不承诺违规兜底。',
    'gov.E2.a':'刚性保障与项目排期发生冲突|本级政府研究必要民生、公共改造和到期债务三项安排，可用财力不足以同期满足。财政已列明合法可调范围；需研究先后次序与支持路径，专业审批仍由主责部门办理。',
    'gov.E5.a':'民生保障与续建投入如何衔接|已开工的{subject}需要后续{amount}，但工资和必要民生支出也有缺口。财政已提示真实债务压力。政府须在合法预算与支持渠道内研究，不以企业垫资掩盖无资金的承诺。',
    'gov.E5.b':'用地、能耗与资金条件需要逐项衔接|{subject}拟进入实施，三项必要条件尚有缺口：合法用地、能耗安排及{amount}配套资金。主责机关各有书面意见，政府协调责任与时序，不替代专业许可。',
    'gov.E5.d':'防汛隐患整改需要合法资源安排|县级主责部门报送{place}三处防汛隐患，两处尚未完成前期整改。本级政府需核实风险和可用资金，安排必要保护与合法专项支持，其他任务分期不能擅自挪用专款。',
    'gov.M3.a':'合作协议尚无合法配套条件|{org}拟投资{amount}，要求政府承诺{subject}的道路与用地配套。财政和自然资源部门均表示条件未落实。政府须明确谈判边界及前置手续，不把签约意向当成实施批准。',
    'gov.M5.b':'用地指标不足时如何合法调整时序|{project}已提出用地需求，本县已获分配指标不足。市级主管机关要求据实申报缺口；自然资源部门说明未批准前不得开工。政府研究申请指标或合法备选址，不代签土地许可。',
    'health.M3.a':'新院区选址的需求与持续运行条件|{place}拟建院区，投资{amount}。两处备选址分别有就诊可达性与扩展空间优势，持续运行费用和真实需求尚需核实。卫健形成专业方案，用地、投资与预算分别按有权程序决定。',
    'natres.M3.a':'项目选址与耕地规划边界冲突|{project}拟选址与已批耕地保护及规划边界冲突。项目单位请求直接调整。自然资源机关须核实图件和合法备选址，形成专业意见，不能以部门研究替代政府或上级批准。',
    'natres.P2.a':'公共服务用地的调整依据待核|一处公共服务预留地拟改为经营性用途，申请方仅提交周边签字，未证明公共服务需求已经消失。自然资源机关议事研究专业意见，法定规划调整另行报批。',
    'natres.P3.a':'征地安置条款的资格与分配争议|{place}征地安置方案的货币标准已有依据，社会保障资格和名额口径仍有分歧。自然资源须同人社核清事实、记录当事人意见，方案批准和待遇认定由各有权机关办理。',
    'housing.D4.a':'复工方案的支付与施工条件不一致|代建单位提交复工安排，旧开发商与总包仍有未清债权。监管资金有明确用途与支付节点。住建须依法核实可支付部分并督促履约，不能替开发商举债或代法院解决债权。',
    'mee.P2.a':'园区项目与现有环评条件不一致|拟入园项目的建设范围与有效规划环评不同，防护范围内存在实际居住需求。生态环境机关研究专业意见，环境许可与搬迁等事项分别依法办理，不用会前表态预定批准。',
    'mee.P3.a':'保护区调整需要核实权益与保障|{place}水源保护方案涉及居民和经营者退出，现有材料没有完整说明补偿、安置与持续收入影响。生态环境形成保护专业意见并协同听证，具体安置与支出由有权机关决定。',
    'tax.C1.a':'税源数据的差异需要原始凭证|市级税务机关要求本县核实重点税源。账面和申报数不一致，涉及期间与交易归属尚未查清。本机关在{days}内如实报送已核事实与待核项，不把数据疑点直接当成违法结论。',
    'power.D1.a':'变电站备选址与合法用地冲突|变电站方案与有效规划图件比对发现涉及基本农田，原址尚未具备合法建设条件。电网核实供电需求、提出备选方案；自然资源审批不能由电网协调会议代替。',
    'power.E2.a':'线路安全与林木保护手续如何衔接|{place}供电走廊存在树线距离隐患，部分林木受保护。电网须核实运行风险与合法替代措施，商请自然资源主管机关按权限审查，不直接命令施工砍伐。',
    'agri.C5.a':'农田工程量需要按真实签证核定|高标准农田项目的渠道与土方计量超过合同图纸，监理签字没有完整说明新增范围。农业农村机关须核对实际工程量和批准变更，付款按合法合同及预算程序办理。',
    'agri.C5.c':'农田项目支付条件尚未完整核实|两个标段的{amount}尚未支付，验量与监理记录缺签字。本机关需要核实已完成且满足支付条件的工作，未核部分保留补证期限，不把项目单位垫资当作合法付款依据。',
    'agri.M6.c':'粮款履行与质量争议需要分开|收购企业的粮款尚未足额兑现，粮农同时反映质量等级认定不透明。农业农村负责核实质量及农户权益，粮食市场执法归发改并入的主管职能，债权争议循法定渠道处理。',
    'dev.P6.a':'统计增速差异与干预线索分开核查|{place}的{subject}增速与原始报表和交叉校验资料不一致。数据统计机关先核清统计口径与修订记录，涉嫌干预的线索另按管辖移送，不用责任推断替代数据核验。',
    'united.M3.b':'工程边界与民族习俗意见需要协调|勘界发现施工线涉及仍在使用的传统墓地。{person}代表家庭要求原址保护，项目单位提出调整成本。统战记录并协调当事人意见；迁葬、工程变更与补偿分别由有权机关办理。',
    'audit.C4.c':'已拨补贴仍未形成实际兑付|{money}补贴已拨到{dept}下属单位，审计核实尚未按规定形成实际兑付。名单资格仍有缺口。审计须查明资金去向、责任和整改，不能代付款机关拨款或凭承诺销号。'
  };
  var correctedSteps = {
    'dev.M3.a':[
      '核实资本金与配套条件，商请财政和司法提供书面意见，形成不承诺无依据回购的本部门投资意见',
      '删去无依据回购与兜底条件，只保留政策与预算允许的配套建议，接受投资规模下降',
      '保留投资、财政和合法性异议，提交有权环节研究，未获相应批准不承诺实施',
      '隐去财政与合法性异议，越权承诺政府固定收益回购并要求项目实施'],
    'dev.M3.b':[
      '逐项核实用地、电价和宿舍条件，形成合法招商建议；各项承诺由相应有权环节审定',
      '保留现有政策允许的公共服务，建议宿舍由企业依法自建，接受招商吸引力下降',
      '将三项成本与政策权限缺口送有权环节审核，未具备条件的保留待核',
      '明知超出政策和预算仍以本部门名义承诺全部配套并要求立即实施'],
    'dev.M3.c':[
      '核实资本金、经营收益与回购条款，形成排除违规兜底的投资意见，合法资金路径由财政等有权机关审查',
      '仅建议按真实服务绩效合作，不保证投资收益，接受投资人退出的可能',
      '保存回购与债务风险意见，交有权环节审查，未审定不承诺实施',
      '把政府兜底承诺隐藏到平台协议，越权要求先实施'],
    'fin.C4.a':[
      '对照合同、计量和预算依据核实全量支付条件，将已核与待核结论一并拟报主管',
      '只对可独立计量且具备合法条件的部分拟报支付，争议工程单列复核期限，接受分次回款',
      '保存合同差异和缺失签证，提出补核清单报主管，未满足条件的继续待核',
      '按未经核实的申报量直接签报全部合格支付，隐去合同与计量差异'],
    'gov.M5.b':[
      '通过市级政府与市级自然资源主管机关据实申报指标缺口，依法核实备选地块和资金条件，后移实施排期',
      '研究合法存量地块，由自然资源机关核实规划与供地条件，接受区位变化',
      '提交指标缺口与存量方案，等待有权机关核定，未获合法用地手续不实施',
      '未获用地批准就要求实施，并倒填批准日期'],
    'tax.C1.a':[
      '对照申报、财务和发票原件核实期间差异，拟成如实核验件报主管，再向市级税务机关反馈',
      '分列已核数据与待核差额，先报来源完整的部分，其余明确补证期限',
      '保存原始对照与疑点，请主管核定核验范围和口径后报送',
      '抹平差额并删除原件，向市级税务机关虚报全部一致'],
    'agri.M6.c':[
      '核实粮农质量争议与实际收款，商请粮食市场主管机关依法核查，督促企业如实说明履行与纠正安排',
      '在自愿合法基础上衔接无争议粮款分期履行，价格与质量争议另交有权机关处理',
      '保存粮农证据并按管辖移送市场监管线索，依法说明债权救济和农业质量服务渠道',
      '删去未收款和质量异议记录，把企业申报写成全部履行'],
    'dev.P6.a':[
      '核对原始报表、修订日志与交叉资料，依法形成数据更正意见；涉嫌干预的证据另按管辖移送',
      '先更正凭证完整的数据，待核部分单列来源与期限，责任线索另行移送',
      '保存报送版本和待核差异，按统计核验程序复核，不预定人员责任',
      '改写原始版本，编造口径解释掩盖数据失实']
  };
  Object.keys(raw).forEach(function (id) {
    var t = raw[id];
    if (['follow','derive','trap','crisis','link'].indexOf(t.line) >= 0) return;
    var project = t.opts.some(function (o) { return o.startProject; });
    if (!roots[id] && !project && id !== 'gov.M6.relief_accounts' && id !== 'gov.M6.public_service') {
      throw new Error('退役模板不得进入资源契约：' + id);
    }
    t.bandGate = ['county'];
    delete t.variants;
    if (project) {
      var name = t.opts[0].startProject.name;
      t.title = name + '：完整实施还是依法分期';
      t.body = name + '已取得本期所需的合法投资、用地与专业审查，预算列有{amount}。完整方案可改善全部计划覆盖，首期方案投入较小但部分服务较晚形成。' +
        '本机关在已经获批的范围组织实施，新增范围须重新履行相应程序，不能把本期审定当作无限扩建授权。';
      t.opts[0].text = '按已获批完整方案组织实施' + name + '，核清招标、运行保障和验收责任，承担较高当期投入';
      t.opts[1].text = '按已获批范围先实施首期工程，保留必要保障，其余依法另报，接受完整服务较晚形成';
      t.opts[2].text = '保留有效批准与原件，补核持续运行和过渡安排，尚不启动建设';
      t.opts[3].text = '以已批工程为借口擅自扩大建设范围和支出，倒填新增部分的批准日期';
    } else if (roots[id]) {
      var copy = roots[id].split('|'); t.title = copy[0]; t.body = copy[1];
    } else {
      t.body = id === 'gov.M6.relief_accounts'
        ? '灾后支出核验发现财政台账与实际收款凭证不一致。财政只核实合法支出与真实兑付，救助资格由民政核定，涉嫌违纪线索按管辖移送。'
        : '本级公共服务事项的回访与原办结记录不一致。政府办公厅（室）核实转办、交付与真实答复，专业机关负责实际业务办理，本机关不代替其作业务决定。';
    }
    if (correctedSteps[id]) t.opts=t.opts.map(function(o,n) {
      return Object.assign({},o,{text:correctedSteps[id][n]});
    });
    if (id === 'gov.M6.relief_accounts' || id === 'gov.M6.public_service') {
      var finance=id==='gov.M6.relief_accounts';
      var profile=finance ? {
        topics:['救灾资金兑付核验','省级救灾补助落实复核','中央救灾补助资金绩效复核'],
        defect:'支出台账与实际收款凭证不一致，重复账户与待核批次没有单列',
        evidence:'预算指标、资格机关名册、批次与实际收款凭证',
        remedy:'核实本机关支出和监督职责内的差异，资格由主责机关核定，实际支付按相应权限办理',
        partial:'先核实批次和凭证完整的部分，重复与待核部分保留复验期限'
      } : {
        topics:['公共服务实际答复复核','省域政务服务协同复核','全国政务服务标准执行复核'],
        defect:'转办与自动回复被算成实际解决，超期申请没有得到有效办理',
        evidence:'转办编号、故障日志、正式回复与实际交付记录',
        remedy:'核实共性服务障碍，商请主责机关恢复合法办理与真实答复，专业结论仍由主责机关作出',
        partial:'先衔接职责清楚的服务恢复，其他缺口保留责任和复核期限'
      };
      t.bandGate=['county','city','province','central'];t.bandScenes={};t.authoredScenarios=true;
      t.bandGate.forEach(function(band) {
        t.bandScenes[band]=C.writeSectorScene(t.line,band,profile,5,false);
      });
      t.title=t.bandScenes.county.title;t.body=t.bandScenes.county.body;
    }
    // 新事实不得继续使用旧变体正文；资源契约和选项原索引保持一一对应。
    daily(t,t.line,{rewrite:true});
  });

  // 已逐题写明四个不同的办事方案的补充业务；用同一注册规则生成岗位席。
  Object.keys(C.foundationRows || {}).forEach(function (line) {
    if (!C.lines[line]) C.defineLine({ key:line, name:I.nameOf(line,'central') || line,
      clusters:Array.from(new Set(C.foundationRows[line].map(function (row) { return row[2]; }))) });
    C.foundationRows[line].forEach(function (row) {
      var meta = Object.assign({}, row[9]);
      var opts = R.map(function (tier, n) {
        return { tier:tier, decide:K[n], text:row[n+5], advance:n === 3 && !!meta.improperAdvance,
          mods:n === 3 ? { overreach:1, noBenefit:true } : {} };
      });
      var slots = row[3].indexOf('{place}') >= 0 ? { place:{kind:'place'} } : {};
      var t = { id:row[0], source:sources(null,row[1]), cluster:row[2],
        title:row[3], body:row[4], opts:opts, slots:slots, affair:'executive', scope:'external',
        urgency:1, priority:1, decay:1, flags:{overreach:true} };
      // 这些逐题手写的新业务是县级个案；上层另写专项，不携带其基层场景。
      t.bandGate = ['county'];
      meta.rewrite = true;
      if (/^duty-/.test(line)) {
        meta.functionOnly = true;
        meta.deptOwner = line === 'duty-personnel' ? 'org' : 'office';
        t.scope = 'internal';
      }
      if (meta.follow) G.FOLLOW_PROFILES[t.id] = meta.follow;
      // 回访类业务先生成各席，再由后续记录保留当时的实际决定。
      var profile = G.FOLLOW_PROFILES[t.id];
      delete G.FOLLOW_PROFILES[t.id];
      daily(t,line,meta);
      if (profile) { G.FOLLOW_PROFILES[t.id] = profile; t.crossMonthRoot = true; }
    });
  });

  function registerScenario(line,profile,bandList,n,id,fill,cluster) {
    var internal = /^duty-/.test(line), scenes = {};
    bandList.forEach(function (band) {
      scenes[band] = C.writeSectorScene(line,band,profile,n,internal);
      scenes[band].evidence = profile.evidence;
    });
    var first = scenes[bandList[0]], t = { id:id,
      title:first.title, body:first.body, source:first.source, bandScenes:scenes,
      bandGate:bandList, cluster:cluster || C.lines[line].clusters[0], affair:'executive', scope:internal ? 'internal' : 'external',
      opts:first.actions.map(function (text,k) { return { tier:R[k], decide:K[k], text:text,
        mods:k === 3 ? {overreach:1,noBenefit:true} : {} }; }),
      urgency:n === 4 ? 1 : 0, priority:n === 5 ? 2 : 1, decay:n === 2 ? 1 : 0,
      flags:{overreach:true}, authoredScenarios:true, factFill:fill };
    var meta = {rewrite:true,coordinate:!internal && n === 3 && !!I.fieldOf(line) &&
      !(fill.functionKey && bandList.length === 1 && bandList[0] === 'central')};
    var officeTopics = {office:[0,2,3,4],govOffice:[0,3,4,5],policy:[3,5]};
    var officeFunctions = ['govOffice.documents','govOffice.reception',
      'office.venue-protection','office.legislative-service'];
    meta.achievement = internal || fill.functionKey
      ? (internal || officeFunctions.indexOf(fill.functionKey) >= 0 ? 'office' : 'business')
      : (officeTopics[line] && officeTopics[line].indexOf(fill.index) >= 0 ? 'office' : 'business');
    // F4 旧牌继续保留角色版本；新增中央专业监管卡不进入地方或政府分管池。
    if (!fill.functionKey && !internal && n === 3) meta.coordinate = I.fieldOf(line) != null;
    if (internal) { meta.functionOnly = true; meta.deptOwner = line === 'duty-personnel' ? 'org' : 'office'; }
    daily(t,line,meta);
    if (n === 1 || n === 5) {
      G.FOLLOW_PROFILES[t.id] = n === 1 ? 'acceptance' : 'data';
      t.crossMonthRoot = true;
    }
  }
  Object.keys(C.sectorScenarios).forEach(function (line) {
    var internal = /^duty-/.test(line), books = C.sectorScenarios[line];
    var bandList = ['county','city','province','central'];
    if (['gov','party-lead','superv','pub'].indexOf(line) >= 0 || internal) bandList.unshift('town');
    books.forEach(function (profile,i) {
      if (line === 'superv') profile = Object.assign({},profile, {
        townTopic:['问题线索登记移送','监督材料移交','纪律教育材料复核','整改监督反馈','廉政风险排查','监督资料保管'][i]
      });
      for (var n=0;n<6;n++) registerScenario(line,profile,bandList,n,line + '.F4.' + i + '.' + n,
        {line:line,index:i,kind:n,internal:internal});
    });
  });
  Object.keys(C.departmentFunctions).forEach(function (key) {
    var item = C.departmentFunctions[key];
    if (!item.scene) return; // 已覆盖的职能只登记证据，不造重复模板。
    registerScenario(item.line,item.scene,item.bands,item.kind,item.line + '.FN.' + item.key,
      {line:item.line,functionKey:key,kind:item.kind,internal:/^duty-/.test(item.line)},item.cluster);
  });

  // 各层项目入口：只有 M 版本保留批准字段，C 拟办、D 审核、政府分管协调。
  Object.keys(C.projectCatalog).forEach(function (key) {
    var spec = C.projectCatalog[key];
    ['county','city','province','central'].forEach(function (band) {
      var scene = C.projectScene(key,band,'init'), opts = scene.actions.map(function (text,n) {
        return { tier:R[n], decide:K[n], text:text, mods:n === 3 ? {overreach:1,noBenefit:true} : {},
          startProject:n < 2 ? {approved:true,typeKey:key,name:scene.title.split('：')[0],
            cluster:spec.cluster,size:band === 'county' || band === 'city' ? 1.5 : 2,
            next:n === 1 ? 'staged' : 'verified'} : null };
      });
      var scenes = {}; scenes[band] = scene;
      daily({id:'project.'+key+'.'+band,title:scene.title,body:scene.body,bandScenes:scenes,
        bandGate:[band],opts:opts,slots:{},cluster:spec.cluster,source:'own',scope:'external',
        affair:'supervisory',flags:{overreach:true},authoredScenarios:true,
        projectType:key,coreKey:'project.'+key},spec.line,{rewrite:true,coordinate:true});
    });
  });
  // 老县级入口继续兼容，但新开项目也使用专型节点；老档无类型仍按原族重建。
  var legacyProjects = {'dev.M3.z':'industry','gov.M3.z':'access','edu.M3.z':'school',
    'health.M3.z':'referral','housing.M3.z':'housing-renew','transport.M3.z':'transit',
    'agri.M3.z':'water-network','culture.M3.z':'library'};
  Object.keys(legacyProjects).forEach(function (id) {
    var t = active[id];
    if (!t) return;
    [t].concat(Object.keys(t.variants || {}).map(function (k) {return t.variants[k];})).forEach(function (view) {
      (view.opts || []).forEach(function (o) {
        if (o.startProject) o.startProject = Object.assign({},o.startProject,{typeKey:legacyProjects[id]});
      });
    });
  });
  Object.keys(C.businessCases).forEach(function (key) {
    var spec=C.businessCases[key], internal=/^duty-/.test(spec.line);
    var bands=['county','city','province','central'];
    if (internal || ['gov','party-lead','superv','pub'].indexOf(spec.line)>=0) bands.unshift('town');
    var scenes={};
    bands.forEach(function (band) {scenes[band]=C.businessScene(key,band,0,'new');});
    var first=scenes[bands[0]], meta={rewrite:true};
    if (internal) {meta.functionOnly=true;meta.deptOwner=spec.line==='duty-personnel'?'org':'office';}
    daily({id:'case.'+key,title:first.title,body:first.body,bandScenes:scenes,bandGate:bands,
      opts:first.actions.map(function(text,n) {return {tier:R[n],decide:K[n],text:text,
        mods:n===3?{overreach:1,noBenefit:true}:{} };}),
      slots:{},cluster:C.lines[spec.line].clusters[0],source:'own',affair:'executive',
      scope:internal?'internal':'external',flags:{overreach:true},authoredScenarios:true,
      caseKey:key,coreKey:'case.'+key,crossMonthRoot:true},spec.line,meta);
  });

  function special(route, owner, scope, text) {
    text.trim().split(/\s+/).filter(Boolean).forEach(function (id) {
      var t = raw[id];
      if (!t) throw new Error('目录找不到流程事件：' + id);
      t.opts = measures(t.opts,t.id);
      C.rewriteFlow(t,route,owner,scope);
      declareSlots(t);
      var views = {};
      t.roles.forEach(function (role) {
        var first = t.bandScenes[t.bandGate[0]], v = Object.assign({}, first, {
          phase:role==='C'?4:5, affair:role==='C'?'executive':'supervisory',
          size:role==='C'?0.5:role==='D'?1:Math.max(1.5,t.size), flags:t.flags, slots:t.slots,
          opts:t.opts, bandViews:{}
        });
        delete v.actions;
        t.bandGate.forEach(function (band) {
          var scene=t.bandScenes[band], opts=t.opts.map(function(o,n) {
            return Object.assign({},o,{text:scene.actions[n]});
          });
          var roleName = role === 'C' ? 'C.staff' : role;
          var body = scene.body;
          if (route !== 'trap' && scope !== 'personal') {
            opts = choice(roleName,opts);
            body += '\n' + job[roleName][0];
          }
          v.bandViews[band] = Object.assign({},v,scene,{opts:opts,body:body});
          delete v.bandViews[band].actions;
          delete v.bandViews[band].bandViews;
        });
        views[role]=v;
      });
      t.variants=views;
      define(t,route,owner,scope);
    });
  }
  special('follow','superv','personal','flw.D1.a flw.D2.a flw.D3.a flw.D6.a');
  special('follow','govOffice','case','flw.A1.a flw.A2.a flw.B1.a flw.B2.a flw.B3.a flw.Z1.a flw.K1.a flw.K2.a flw.K3.a flw.I6.a');
  special('follow','govOffice','case','flw.O1.a flw.O1.b flw.O2.a');
  special('follow','mem','case','flw.I1.a flw.I2.a flw.I3.a');
  special('derive','superv','personal','drv.C5.b');
  special('derive','housing',null,'drv2.D5.b');
  special('derive','fin',null,'drv2.E4.a');
  special('derive','hrss',null,'drv2.E6.a');
  special('derive','data',null,'drv2.E7.b');
  special('derive','natres',null,'drv2.C7.a');
  special('derive','govOffice','case','dutyafter.C4.a dutyafter.C4.b dutyafter.C4.c dutyafter.C4.d dutyafter.C4.e dutyafter.C4.f dutyafter.C4.g dutyafter.C4.h');

  special('trap','superv','unit',`trap.C1.a trap.C4.b trap.C5.a trap.D1.a trap.C7.a trap.D6.a
    trap.D5.a trap.D5.b trap.D5.c trap.E5.a trap.M5.a trap.D2.a trap.M3.a trap.P3.a trap.D4.b trap.E3.a trap.M5.b
    trap.C5.b trap.C4.c trap.D6.b trap.M5.c trap.E5.b trap.M6.a trap.P6.a trap.E7.a trap.D5.d
    trap.P2.a trap.M3.b trap.C5.c trap.P1.h trap.P2.h trap.M5.h trap.M3.f`);
  special('trap','govOffice','unit','trap.C4.a');
  special('trap','pub',null,'trap.C1.b trap.D4.a');
  special('trap','pub','case','trap.S3.n');
  special('crisis','mem',null,'crisis.C1.a crisis.C4.b crisis.M3.a crisis.M6.a crisis.C1.b crisis.C7.a crisis.D1.a crisis.D2.a crisis.M5.a crisis.E3.a');
  special('crisis','party-lead',null,'crisis.P3.a');
  special('crisis','housing',null,'crisis.C4.a crisis.E2.a');
  special('crisis','transport',null,'crisis.D4.a crisis.D4.b');
  special('crisis','hrss',null,'crisis.D5.a crisis.D5.b');
  special('crisis','dev',null,'crisis.C5.a');
  special('crisis','water',null,'crisis.D6.a');
  special('crisis','health',null,'crisis.M6.b');
  special('crisis','mee',null,'crisis.P2.a');
  special('crisis','health','personal','crisis.C1.c crisis.D2.b crisis.M3.b');
  Object.keys(ST.svc.linkage.OFFICE_RULES).forEach(function (id) {
    var rule = ST.svc.linkage.OFFICE_RULES[id];
    var owner = rule.owner || rule.government && 'gov' || rule.standing && 'party-lead' || rule.lines[0];
    special('link', owner, rule.scope || null, 'lk.' + id);
  });
  C.templates = [];
  Object.keys(active).forEach(function (id) { C.addTemplates([active[id]],active[id].line); });
  // 合并后的词库只由新机构使用，旧条线键不再注册。
  Object.keys(merged).forEach(function (key) {
    var tab = C.lineWords && C.lineWords[key];
    if (tab) {
      var out = C.lineWords[merged[key]] || (C.lineWords[merged[key]] = {});
      Object.keys(tab).forEach(function (cluster) {
        out[cluster] = Array.from(new Set((out[cluster] || []).concat(tab[cluster])));
      });
      delete C.lineWords[key];
    }
    delete C.lines[key];
    C.lineOrder = C.lineOrder.filter(function (l) { return l !== key; });
  });
  ['dept','xsys'].forEach(function (l) {
    delete C.lines[l];
    C.lineOrder = C.lineOrder.filter(function (k) { return k !== l; });
  });
  Object.keys(G.FOLLOW_PROFILES).forEach(function (id) {
    if (!active[id]) throw new Error('跨月业务不在新目录：' + id);
  });
  var counts = {};
  C.templates.forEach(function (t) { counts[t.ownerLine] = (counts[t.ownerLine] || 0) + 1; });
  C.foundationAudit = { total:C.templates.length, owners:counts };
})(typeof window !== 'undefined' ? window.ST : global.ST);
