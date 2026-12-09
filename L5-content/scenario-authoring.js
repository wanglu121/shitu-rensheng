/* 明确写出的层级事实、来件渠道与相邻层级办理对象。 */
(function (ST) {
  'use strict';
  var C = ST.content;
  var labels = ['材料里的缺口要核实','已具备条件的部分如何先办','反馈的问题仍未解决',
    '协作口径尚未对齐','专项复核需要如实回复','销号条件还没有证据'];
  var source = ['own','own','people','cross','bureau','key'];
  function counterpart(line, band, internal) {
    if (internal) return '本机关有关承办环节';
    if (line === 'gov') return {town:'镇内有关办、中心和县级主责部门',county:'本级主管部门',
      city:'本级主管部门及相关县级政府',province:'相关市级政府及本级主管部门',
      central:'相关省级政府及中央有关部门'}[band];
    var judicial = ['court','proc','superv','org','prop','polaff','united','cyber','office','party-lead'].indexOf(line) >= 0;
    return {town:'本镇承办机构与县级主管单位',county:'本机关承办单位与同级协作机关',
      city:'相关县级' + (judicial ? '同系统机关' : '主管单位') + '与本级承办环节',
      province:'相关市级' + (judicial ? '同系统机关' : '主管单位') + '与本级承办环节',
      central:'相关省级' + (judicial ? '同系统机关' : '主管单位') + '与本级承办环节'}[band];
  }
  function boundary(line, band, internal) {
    if (internal) return '本题是本机关内部履责；仅核实本机关资料、组织与保障事项，业务决定仍由相应有权机关办理。';
    var route = {town:'事项超出本镇职责时，向县级主管机关报送；本镇不能向市、省或中央机关下达指令。',
      county:'跨机关事项商请同级主责机关；涉及乡镇的落实按县级职责和分工衔接。',
      city:'涉及下级落实的意见对接县级政府或县级同系统主管机关，不直接跳过县级向村、镇发命令。',
      province:'涉及地方落实的意见对接市级政府或市级同系统主管机关，再由其衔接所属县级单位。',
      central:'涉及地方落实的意见对接省级政府或省级同系统主管机关，再逐级衔接；本题不向某县、镇直接下达办理命令。'}[band];
    if (['court','proc','superv','polaff'].indexOf(line) >= 0)
      route += '涉及具体案件，依管辖和法定程序办理；监督协调不能预定个案实体结论。';
    return route;
  }
  C.sceneBoundary = boundary;
  C.writeSectorScene = function (line, band, profile, kind, internal) {
    var topic = band === 'town' && profile.townTopic || profile.topics[band === 'central' ? 2 : band === 'province' ? 1 : 0];
    var party = counterpart(line, band, internal);
    var evidence = profile.evidence, defect = profile.defect, remedy = profile.remedy, part = profile.partial;
    var intro = [
      '本机关正在核验' + topic + '。' + party + '提供的两版资料互相不能印证：' + defect + '。结论本周需要提交，但原始证据仍可调阅。',
      topic + '到了安排下一期工作的节点。' + party + '报告：' + defect + '。本期可投入的核验时间只够覆盖部分工作，扩大范围需要追加时间和复核资源。',
      (band === 'central' || band === 'province'
        ? '公开征求意见和多地服务反馈集中反映，' + topic + '的落实结果与报送结论有差异。'
        : '服务对象就' + topic + '要求得到实际答复，提供了与原回复不同的记录。') +
        party + '的回复未解释这项缺陷：' + defect + '。需要核清共性问题与依法应由具体承办机关处理的事项。',
      '本机关与协作机关核对' + topic + '时，一方依据原始记录，另一方只认可汇总结果。' +
        '争点是：' + defect + '。两方各有书面意见，继续使用不同口径会影响下一次衔接。',
      '本级专项部署要求复核' + topic + '，提交事实、依据和未完成项。' + party +
        '沿用了上次结论，但新资料显示：' + defect + '。报送期限不变，不能把待核内容写成已确认。',
      topic + '被列入重点督办。' + party + '提交了销号申请，抽查却发现：' + defect +
        '。有人建议先销号再补证；原始资料仍在，销号条件和后续责任需要写清。'
    ][kind];
    var full = [
      '对照' + evidence + '逐项核实差异，' + remedy,
      '核清' + evidence + '和完整办理所需条件，' + remedy + '，明确资源与复核排期',
      '核对反馈与' + evidence + '，' + remedy + '，请实际承办方回报处理结果并复访',
      '商请协作机关共同对照' + evidence + '，' + remedy + '，书面记录共同口径和仍有分歧的部分',
      '依据' + evidence + '形成如实复核件，' + remedy + '，分列已核事实、待核事项和完成期限',
      '以' + evidence + '复验销号条件，' + remedy + '，未达到条件的继续保留在办'
    ][kind];
    var staged = part + '；未覆盖或仍有争议的部分单列期限和复核条件，接受完整结果较晚形成';
    var procedure = '保留' + evidence + '与不同意见，列出尚未核清的事实和权限问题；按本机关程序提交复核，未确认部分继续标记待核';
    var wrong = [
      '删去与汇总结论冲突的原始记录，把尚未核实的内容全部写成符合条件',
      '把本期未覆盖的工作也计为完成，隐去资源与复核缺口',
      '将自动回复和登记记录写成实际解决，停止接收未解决问题的反馈',
      '只选有利的一方意见，修改原始对照表以制造各方已经一致的结果',
      '沿用旧结论并删除新发现的差异，向复核环节报称全部已经核清',
      '未复验便签销号，将补证日期倒填成销号前已经完成'
    ][kind];
    return { title:topic + '：' + labels[kind], body:intro + '\n核验材料包括' + evidence + '。\n' +
      boundary(line,band,internal), actions:[full,staged,procedure,wrong],
      band:band, sceneScale:internal ? 'unit' : band === 'central' ? 'national' :
        band === 'province' ? 'regional' : 'local',
      targetBands:internal ? [band] : [{town:'county',county:'town',city:'county',province:'city',central:'province'}[band]],
      source:source[kind] };
  };
})(typeof window !== 'undefined' ? window.ST : global.ST);
