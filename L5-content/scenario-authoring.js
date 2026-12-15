/* 明确写出的层级事实、来件渠道与相邻层级办理对象。 */
(function (ST) {
  'use strict';
  var C = ST.content;
  var labels = ['说法对不上','先做哪一部分','事情还没解决','双方谈不拢','又查出了问题','现在能算办完吗'];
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
      party + '送来的两份资料对不上：' + defect + '。这周就要答复，你准备怎么办？',
      '新一轮工作要开始了，却发现：' + defect + '。人手只够做一部分，你打算怎么安排？',
      (band === 'central' || band === 'province'
        ? '好几个地方都反映，事情没有报告里说的那么顺利。'
        : '对方又来反映，事情并没有像上次回复说的那样解决。') +
        '这次发现：' + defect + '。你准备怎么向对方说明情况？',
      '合作双方各信一套资料，谁也说服不了谁：' + defect + '。工作卡在这里，等你拿主意。',
      '本来准备沿用上次的结果，新资料却显示：' + defect + '。这周还得说明情况，你准备怎么办？',
      party + '说事情已经办完，你却发现：' + defect +
        '。有人建议先算完成、以后再补，你会怎么选？'
    ][kind];
    var full = [
      remedy,
      remedy + '，再安排剩下的工作',
      remedy + '，回头问问是否真的解决',
      remedy + '，把双方分歧说清楚',
      remedy + '，如实说明还没弄清的地方',
      remedy + '，没做完就继续处理'
    ][kind];
    /* 分步尾巴扩池（2026-12-15）：原硬编码句每卡一字不差，按题材档案哈希取变体。 */
    var tailPool = [
      '余下部分定好承办人和完成时限',
      '没办完的列张清单，写明谁接手、何时交',
      '剩余事项排好先后，责任落到具体的人',
      '剩下的分期推进，每期定死时限',
      '未完成部分约好交接时间和经办人',
      '余项立台账，逐项写明责任人和节点'
    ];
    var th = 0, tailKey = String(remedy) + '|' + String(topic);
    for (var ti = 0; ti < tailKey.length; ti++) th = (th * 31 + tailKey.charCodeAt(ti)) >>> 0;
    var staged = part + '；' + tailPool[th % tailPool.length];
    var procedure = '把原件和不同意见交给能作决定的人，先等回复';
    var wrong = [
      '删掉对不上的记录，按汇总表答复已经没有问题',
      '把没做的也算完成，不说明人手和时间缺口',
      '有回复就算解决，不再理会对方的追问',
      '采用一方说法，删去另一方意见，记录为双方同意',
      '照搬上次结果，不写新发现的问题',
      '先算办完，再把补材料的日期写到前面'
    ][kind];
    return { title:topic + '：' + labels[kind], body:intro + '\n依据：' + evidence + '。\n边界：' +
      boundary(line,band,internal), actions:[full,staged,procedure,wrong], evidence:evidence,
      band:band, sceneScale:internal ? 'unit' : band === 'central' ? 'national' :
        band === 'province' ? 'regional' : 'local',
      targetBands:internal ? [band] : [{town:'county',county:'town',city:'county',province:'city',central:'province'}[band]],
      source:source[kind] };
  };
})(typeof window !== 'undefined' ? window.ST : global.ST);
