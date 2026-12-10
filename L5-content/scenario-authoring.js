/* 明确写出的层级事实、来件渠道与相邻层级办理对象。 */
(function (ST) {
  'use strict';
  var C = ST.content;
  var labels = ['材料待核','本期安排','反馈未解决','协作分歧','专项复核','销号待验'];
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
    if (internal) return '仅办本机关资料、组织与保障；业务决定交有权机关。';
    var route = {town:'超出本镇职责，报县级主管机关。',
      county:'跨机关事项商请同级主责机关，乡镇落实按县级分工衔接。',
      city:'下级落实对接县级政府或同系统主管机关，不越级指挥村镇。',
      province:'地方落实对接市级政府或同系统主管机关，再衔接县级。',
      central:'地方落实对接省级政府或同系统主管机关，逐级衔接，不向某县、镇直接下达命令。'}[band];
    if (['court','proc','superv','polaff'].indexOf(line) >= 0)
      route += '案件按管辖与法定程序办理，不能预定个案实体结论。';
    return route;
  }
  C.sceneBoundary = boundary;
  C.writeSectorScene = function (line, band, profile, kind, internal) {
    var topic = band === 'town' && profile.townTopic || profile.topics[band === 'central' ? 2 : band === 'province' ? 1 : 0];
    var party = counterpart(line, band, internal);
    var evidence = profile.evidence, defect = profile.defect, remedy = profile.remedy, part = profile.partial;
    var intro = [
      party + '的两版资料不一致：' + defect + '。本周报结论，原件可调阅。',
      party + '报告：' + defect + '。本期只能核验部分工作，扩大范围需追加资源。',
      (band === 'central' || band === 'province'
        ? '多地服务反馈与报送结论不符。'
        : '服务对象提供了与原回复不同的记录。') +
        party + '未解释：' + defect + '。需核清实际处理结果。',
      '协作双方分别采信原件和汇总件，书面意见不一致：' + defect + '。分歧影响下一次交接。',
      '专项复核仍沿用旧结论，新资料却显示：' + defect + '。期限不变，待核内容须如实报送。',
      party + '申请销号，抽查发现：' + defect +
        '。有人提议先销号再补证，原件仍可查。'
    ][kind];
    var full = [
      remedy,
      remedy + '，排定完整复核',
      remedy + '，复访实际结果',
      remedy + '，记录双方分歧',
      remedy + '，如实报已核与待核项',
      remedy + '，未达销号条件的留办'
    ][kind];
    var staged = part + '；余项列明责任、期限，暂不作整体结论';
    var procedure = '保留原件与异议，列明事实和权限缺口报审，未确认部分待核';
    var wrong = [
      '删去与汇总结论冲突的原始记录，把尚未核实的内容全部写成符合条件',
      '把本期未覆盖的工作也计为完成，隐去资源与复核缺口',
      '将自动回复和登记记录写成实际解决，停止接收未解决问题的反馈',
      '只选有利的一方意见，修改原始对照表以制造各方已经一致的结果',
      '沿用旧结论并删除新发现的差异，向复核环节报称全部已经核清',
      '未复验便签销号，将补证日期倒填成销号前已经完成'
    ][kind];
    return { title:topic + '：' + labels[kind], body:intro + '\n依据：' + evidence + '。\n边界：' +
      boundary(line,band,internal), actions:[full,staged,procedure,wrong], evidence:evidence,
      band:band, sceneScale:internal ? 'unit' : band === 'central' ? 'national' :
        band === 'province' ? 'regional' : 'local',
      targetBands:internal ? [band] : [{town:'county',county:'town',city:'county',province:'city',central:'province'}[band]],
      source:source[kind] };
  };
})(typeof window !== 'undefined' ? window.ST : global.ST);
