/* 历史存档文本转为游戏称谓；字段键、英文系统标识、职级、数值与随机流不变。
 * 旧称谓仅用于兼容读取，使用 Unicode 字符串保存，不进入新内容或界面。 */
(function (ST) {
  'use strict';
  var T = ST.svc.terms = {};
  T.pairs = [
    ["\u4e2d\u56fd\u5171\u4ea7\u515a\u7eaa\u5f8b\u68c0\u67e5\u59d4\u5458\u4f1a\u5de5\u4f5c\u6761\u4f8b", "纪律委员会工作规则"],
    ["\u4e2d\u56fd\u5171\u4ea7\u515a\u5730\u65b9\u7ec4\u7ec7\u9009\u4e3e\u5de5\u4f5c\u6761\u4f8b", "委员会地方组织议事规则"],
    ["\u4e2d\u56fd\u5171\u4ea7\u515a\u5de5\u4f5c\u673a\u5173\u6761\u4f8b", "委员会工作机构规则"],
    ["\u4e2d\u56fd\u5171\u4ea7\u515a\u7ae0\u7a0b", "委员会组织章程"],
    ["\u4e2d\u56fd\u5171\u4ea7\u515a", "中央委员会"],
    ["\u4e2d\u5171\u4e2d\u592e", "中央委员会"],
    ["\u4e2d\u5171", "委员会"],
    ["\u5171\u4ea7\u515a", "委员会"],
    ["\u515a\u59d4\u59d4\u5458\u4f1a", "委员会"],
    ["\u515a\u59d4", "委员会"],
    ["\u515a\u7ec4", "组委会"],
    ["\u515a\u7ae0", "委员会组织章程"],
    ["\u515a\u653f\u529e\u516c\u5ba4", "综合办公室"],
    ["\u515a\u653f\u529e", "综合办"],
    ["\u515a\u653f\u519b\u6c11\u5b66", "治理和公共事务"],
    ["\u515a\u653f", "委员会与政府"],
    ["\u515a\u7fa4\u5de5\u4f5c", "组织与群团工作"],
    ["\u515a\u7fa4", "组织群团"],
    ["\u515a\u5efa", "组织建设"],
    ["\u515a\u52a1", "委员会事务"],
    ["\u515a\u5185", "委员会内部"],
    ["\u515a\u5916\u4e13\u4e1a\u4eba\u58eb", "社会专业人士"],
    ["\u515a\u5916\u4ee3\u8868\u4eba\u58eb", "社会代表人士"],
    ["\u515a\u5916\u4eba\u58eb", "社会人士"],
    ["\u515a\u5916\u5e72\u90e8", "社会人才"],
    ["\u515a\u5916", "社会"],
    ["\u975e\u515a\u6d3e\u4ee3\u8868\u4eba\u58eb", "各界代表人士"],
    ["\u975e\u515a\u6d3e\u4eba\u58eb", "各界人士"],
    ["\u975e\u515a\u6d3e\u5e72\u90e8", "各界人才"],
    ["\u975e\u515a\u6d3e", "各界"],
    ["\u6c11\u4e3b\u515a\u6d3e", "协商团体"],
    ["\u65e0\u515a\u6d3e\u4eba\u58eb", "独立人士"],
    ["\u65e0\u515a\u6d3e", "独立"],
    ["\u515a\u6d3e", "团体"],
    ["\u515a\u7ec4\u7ec7", "基层组织"],
    ["\u515a\u652f\u90e8", "基层支部"],
    ["\u515a\u603b\u652f", "基层总支"],
    ["\u515a\u5458", "组织成员"],
    ["\u515a\u6027", "组织素养"],
    ["\u515a\u8d39", "会费"],
    ["\u515a\u6821", "干部学院"],
    ["\u515a\u8bfe", "组织教育课"],
    ["\u515a\u53f2", "组织沿革"],
    ["\u515a\u7684", "委员会的"],
    ["\u515a\u804c", "委员会职务"],
    ["\u653f\u515a", "社会团体"],
    ["\u5165\u515a", "加入组织"],
    ["\u515a", "委员会"]
  ];
  var replacements = Object.create(null);
  T.pairs.forEach(function (p) { replacements[p[0]] = p[1]; });
  var words = Object.keys(replacements).sort(function (a,b) { return b.length-a.length; });
  var pattern = new RegExp(words.map(function (word) {
    return word === '\u5165\u515a' ? word + '(?![\u59d4\u7ec4\u6d3e])' : word;
  }).join('|'), 'g');
  T.text = function (text) {
    return typeof text === 'string' ? text.replace(pattern,function (word) { return replacements[word]; }) : text;
  };
  T.migrate = function (s) {
    var seen = new WeakSet(), changes = 0;
    function visit(value) {
      if (!value || typeof value !== 'object' || seen.has(value)) return;
      seen.add(value);
      Object.keys(value).forEach(function (key) {
        var old = value[key];
        if (typeof old === 'string') {
          var current = T.text(old);
          if (current !== old) { value[key] = current; changes++; }
        } else visit(old);
      });
    }
    visit(s);
    return changes;
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
