/* ============================================================================
 * L2-services / entitygen.js —— 统一实体生成器（人名/地名/机构/项目名）
 * ----------------------------------------------------------------------------
 * wang 2026-12-19：一局 33–53 年，固定几个名称必然重复。本模块替代固定池：
 *   · 人名 = 姓氏池（≥80 常用姓）× 单字/双字名组合，组合空间数百万；
 *   · 地名 = 前缀字 × 后缀字组合生成省/市/县/乡镇/街道/村/社区，
 *     临江是经济大省高配专属省，永不进普通生成池；
 *   · 机构/项目名 = 属地/领域名词 + 变体词组合；
 *   · 生涯已用账落在 core.entityUsed（随存档持久化，读档不重抽）：
 *     同生涯人名不重复、属地名不重复；claim 按业务键幂等——同一座位/
 *     同一属地重建时拿回同一个名字，换属地/换班子拿新名字且不撞旧账；
 *   · 种子确定性：同种子同业务键可复现，不同种子不同。
 * 接口兼容：personName(rng)/femaleName(rng)/childName(rng) 与旧 names.js
 * 同签名；names.js 的固定池改为本生成器供给的大池（兼容 rng.pick 调用）。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var E = ST.svc.entity = {};

  /* ---- 词池 ---- */
  function chars(s) { return s.split(''); }
  function uniq(arr) {
    var seen = {}, out = [];
    arr.forEach(function (x) { if (!seen[x]) { seen[x] = 1; out.push(x); } });
    return out;
  }

  /* 常用姓（单姓为主 + 常见复姓），≥80 */
  var SURNAMES = uniq(chars(
    '王李张刘陈杨黄赵周吴徐孙胡朱高林何郭马罗梁宋郑谢韩唐冯于董萧程曹袁邓许傅沈曾彭吕苏卢蒋蔡贾丁魏薛叶阎余潘杜戴夏钟汪田任姜范方石姚谭廖邹熊金陆郝孔白崔康毛邱秦江史顾侯邵孟龙万段雷钱汤尹黎易常武莫贺赖龚文庞樊兰殷施陶洪翟安颜倪严牛温芦季俞章鲁葛伍申尤毕聂丛焦向柳邢路岳齐梅庄辛管祝左涂谷祁时舒耿牟卜詹关苗凌费纪靳盛童欧甄项曲成游阳裴席卫查屈鲍霍翁隋甘景薄单包司柏宁柯阮桂闵' +
    '').concat(['欧阳', '司马', '夏侯', '诸葛', '东方', '上官', '皇甫', '令狐', '慕容', '司徒', '司空', '长孙', '宇文', '尉迟', '公孙', '南宫']));

  /* 单字名用字（中性偏正面，干部年代感） */
  var GIVEN1 = uniq(chars(
    '伟刚勇毅俊峰强军平保东文辉力明永健世广志义兴良海山仁波宁贵福生龙元全国胜学祥才发武新利清飞彬富顺信子杰涛昌成康星光天达安岩中茂进林有坚和彪博诚先敬震振壮会思群豪心邦承乐绍功松善厚庆磊民友裕河哲江超浩亮政谦亨奇固之轮翰朗伯宏言若鸣朋斌梁栋维启克伦翔旭鹏泽晨辰士以建家致树炎德行时泰盛雄琛钧冠策腾楠榕风航弘' +
    '凯旋望舒怀瑾修远清晏景行思齐慎独笃行藏锋韬潜'));
  /* 双字名第二字 */
  var GIVEN2 = uniq(chars(
    '华建文军明志强伟峰涛辉刚勇毅俊宁康乐安和平清云海山川江河春夏秋冬梅兰竹菊花红霞凤荣富贵福禄寿喜' +
    '国栋梁柱石玉金银铜铁天宇洪荒日月辰宿'));
  var FGIVEN1 = uniq(chars(
    '婷娟丽静燕芳娜敏霞雪梅琳莉萍玲倩妍婧媛薇洁慧颖珊妮佳怡欣悦菲蕾璐璇丹芸琪婉嫣翠绮春兰凤红月英菊婵莎蔓菱' +
    '清婉柔嘉淑惠贤良恭俭温润如玉蕙质兰心秀外慧中冰清玉洁亭亭玉立'));
  var FGIVEN2 = uniq(chars(
    '婷娟丽静芳娜霞雪梅琳莉萍玲倩妍媛薇洁慧颖珊妮佳怡欣悦菲蕾璐璇芸琪婉嫣翠绮兰凤红月华英菊然晴朗玥晗汐彤' +
    '瑶琼璇玑璎珞琥珀珊瑚玛瑙翡翠珍珠宝石'));

  /* 地名语素：首字（方位/山水/物产）× 次字（地貌/水文） */
  var PLACE_FIRST = uniq(chars(
    '临望云青白石安东南西北中上新老长高平原山水江河湖海港湾岛桥岳岭峰岗丘坡坪坝滩洲' +
    '随潮柳桃杏梨枣柿栗银杏梧桐松柏杨槐榆桐樟桂梅兰竹菊荷莲菱蒲芦茅茶桑麻棉金银铜铁煤盐'));
  var PLACE_SECOND = uniq(chars(
    '江河湖海溪泉潭池塘堰坝堤岸滩洲岛港湾口门关岭峰山岗丘坪原野田园林桥渡津城郭坊巷街道路'));
  /* 村名语素（乡土：方位/常见姓/地貌 × 家庄屯堡寨与地貌） */
  var VILLAGE_FIRST = uniq(chars(
    '东西南北中上下前后新老大小长高远近' +
    '王李张刘陈杨黄赵周吴徐孙胡朱高林何郭马罗梁宋郑谢韩唐冯董萧程曹袁邓许傅沈曾彭吕苏卢蒋蔡贾丁魏薛叶阎余潘杜戴夏钟汪田任姜范方石姚谭廖邹熊金陆郝孔白崔康毛邱秦江史顾侯邵孟龙万段雷钱汤尹黎易常武莫贺赖龚文庞樊兰殷施陶洪翟安颜倪严牛温芦季俞章鲁葛伍申尤毕聂丛焦向柳邢路岳齐梅庄辛管祝左涂谷祁时舒耿牟卜詹关苗凌费纪靳盛童欧甄项曲成游阳裴席卫查屈鲍霍翁隋甘景薄单包司柏宁柯阮桂闵' +
    '山水河湖溪泉桥渡口湾洲滩坝塘池岗丘坡沟梁洼甸园田林竹松柏杨柳槐榆桐樟桂梅兰菊荷莲菱蒲芦茅茶桑麻棉枣柿栗桃杏梨'));
  var VILLAGE_SECOND = uniq(chars(
    '家庄屯堡寨营店集市镇城郭坊巷街道路桥渡口津关岭峰山岗丘坪原野田园林河湖溪泉潭池塘堰坝堤岸滩洲岛港湾'));
  /* 社区名语素（吉祥词组合） */
  var COMMUNITY_WORDS = uniq([
    '东风', '红旗', '幸福', '锦绣', '梧桐', '河滨', '新城', '老城', '站前', '厂矿', '商圈', '阳光', '春风', '秋实', '安居', '乐业',
    '和谐', '文明', '平安', '健康', '绿色', '花园', '湖畔', '江畔', '山水', '云天', '星光', '月亮', '朝阳', '夕阳', '晨光', '晚霞',
    '丰收', '富裕', '小康', '振兴', '腾飞', '崛起', '昌盛', '繁荣', '兴旺', '发达', '进步', '发展', '建设', '改革', '开放', '创新',
    '团结', '友爱', '互助', '奉献', '志愿', '服务', '便民', '惠民', '利民', '为民', '亲民', '爱民', '富民', '安民', '乐民', '康民'
  ]);

  /* 临江专属 + 真实大城市名干不进普通池（虚构口径，3.5.2） */
  var BLOCKED_STEMS = {};
  ['临江', '北京', '上海', '天津', '重庆', '广州', '深圳', '南京', '武汉', '西安', '成都',
   '杭州', '苏州', '长沙', '郑州', '青岛', '大连', '沈阳', '哈尔滨', '长春', '石家庄', '太原',
   '合肥', '福州', '济南', '昆明', '贵阳', '南宁', '兰州', '银川', '西宁', '海口', '台北',
   '香港', '澳门', '拉萨', '呼和浩特', '乌鲁木齐'].forEach(function (s) { BLOCKED_STEMS[s] = 1; });

  var LEVEL_SUFFIX = { prov: '省', city: '市', county: '县', town: '镇',
    street: '街道', village: '村', community: '社区' };

  /* 允许名干枚举（剔除禁用干），供 chainPlace 单射映射 */
  function stemList(first, second) {
    var out = [];
    first.forEach(function (a) {
      second.forEach(function (b) {
        var stem = a + b;
        if (!BLOCKED_STEMS[stem] && a !== b) out.push(stem);
      });
    });
    return out;
  }
  var PLACE_STEMS = stemList(PLACE_FIRST, PLACE_SECOND);
  var VILLAGE_STEMS = stemList(VILLAGE_FIRST, VILLAGE_SECOND);

  /* ---- 哈希与随机 ---- */
  function hash32(str) {
    var h = 2166136261 >>> 0;
    str = String(str);
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    /* 雪崩终混：FNV 低位随尾缀变化弱，取模会卡死 attempt 重试 */
    h ^= h >>> 16; h = Math.imul(h, 2246822519) >>> 0;
    h ^= h >>> 13; h = Math.imul(h, 3266489917) >>> 0;
    h ^= h >>> 16;
    return h >>> 0;
  }
  E.hash = hash32;
  function rngAt(seed, stream) {
    if (ST.svc.rng && ST.svc.rng.at) return ST.svc.rng.at(seed >>> 0, stream);
    var s = hash32(seed + '|' + stream);
    return { next: function () {
        s = (s + 0x6D2B79F5) >>> 0;
        var t = s;
        t = Math.imul(t ^ (t >>> 15), 1 | t) >>> 0;
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) >>> 0;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      },
      int: function (n) { return Math.floor(this.next() * n); },
      pick: function (arr) { return arr[this.int(arr.length)]; },
      chance: function (p) { return this.next() < p; } };
  }

  /* ---- 人名 ---- */
  function personFromRng(rng, opts) {
    opts = opts || {};
    var surname = opts.surname || rng.pick(SURNAMES);
    if (opts.female) {
      if (rng.chance(0.25)) { var g = rng.pick(FGIVEN1); return surname + g + g; }
      return surname + rng.pick(FGIVEN1) + (rng.chance(0.6) ? rng.pick(FGIVEN2) : '');
    }
    if (rng.chance(0.42)) return surname + rng.pick(GIVEN1);
    return surname + rng.pick(GIVEN1) + rng.pick(GIVEN2);
  }
  E.personName = function (rng, opts) { return personFromRng(rng, opts); };
  E.femaleName = function (rng) { return personFromRng(rng, { female: true }); };
  E.childName = function (rng, surname, female) {
    return personFromRng(rng, { surname: surname || rng.pick(SURNAMES), female: !!female });
  };
  /* 确定性人名：同 (seed,key,attempt) 恒同名，不消耗任何随机流 */
  E.nameAt = function (seed, key, attempt, opts) {
    return personFromRng(rngAt(seed, 'entity|person|' + key + '|' + (attempt || 0)), opts);
  };
  /* nameAt 同一人的姓（老X/小X 称呼用）：personFromRng 首抽即姓，
   * 同 seed/key/attempt 复现首抽，与 nameAt 全名同姓（含复姓）。 */
  E.surnameAt = function (seed, key, attempt) {
    return rngAt(seed, 'entity|person|' + key + '|' + (attempt || 0)).pick(SURNAMES);
  };

  /* ---- 地名 ---- */
  function stemsFor(level) {
    return (level === 'village' || level === 'community') ? VILLAGE_STEMS : PLACE_STEMS;
  }
  E.placeAt = function (seed, level, key, attempt) {
    var suffix = LEVEL_SUFFIX[level] || '县';
    if (level === 'community') {
      var w = COMMUNITY_WORDS[hash32(seed + '|entity|community|' + key + '|' + (attempt || 0)) % COMMUNITY_WORDS.length];
      var w2 = COMMUNITY_WORDS[hash32(seed + '|entity|community2|' + key + '|' + (attempt || 0)) % COMMUNITY_WORDS.length];
      /* 社区名：吉祥词单用或双词组合，组合空间 64+64*63 */
      var stem = (attempt || 0) % 3 === 0 ? w : w + (w2 === w ? '新' : w2);
      if (BLOCKED_STEMS[stem]) stem = '安居' + stem;
      return stem + suffix;
    }
    var stems = stemsFor(level);
    var idx = hash32(seed + '|entity|place|' + level + '|' + key + '|' + (attempt || 0)) % stems.length;
    return stems[idx] + suffix;
  };
  E.placeName = function (rng, level) {
    var suffix = LEVEL_SUFFIX[level] || '县';
    if (level === 'community') return rng.pick(COMMUNITY_WORDS) + suffix;
    return rng.pick(stemsFor(level)) + suffix;
  };
  /* 世界树链用：tick 单射映射——同种子同层级，不同 tick 必不同名干
   * （tick < 名干空间），换地方不撞生涯已用属地。 */
  E.chainPlace = function (seed, level, tick, offset) {
    var stems = stemsFor(level);
    var n = stems.length;
    var base = hash32(seed + '|entity|chain|' + level) % n;
    var step = (hash32(seed + '|entity|chainstep|' + level) % (n - 1)) + 1;
    while (gcd(step, n) !== 1) step = step % (n - 1) + 1;
    var idx = (base + ((tick || 0) + (offset || 0)) * step) % n;
    return stems[idx] + (LEVEL_SUFFIX[level] || '县');
  };
  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  /* 一批互不相同候选地名（批内避让/同级换地名用） */
  E.placeCandidates = function (seed, level, count, keyPrefix) {
    var out = [], seen = {}, attempt = 0;
    while (out.length < count && attempt < count * 40 + 40) {
      var name = E.placeAt(seed, level, (keyPrefix || 'cand') + '|' + attempt, 0);
      attempt += 1;
      if (!seen[name]) { seen[name] = 1; out.push(name); }
    }
    return out;
  };

  /* 生成器供给的兼容大池：旧 rng.pick(pool) 调用点不改签名，
   * 池内容由组合生成（固定供给种子，池本身跨生涯一致，
   * 生涯差异来自种子抽取与已用账/tick 单射）。 */
  E.poolSupply = function (level, count) {
    return E.placeCandidates(20261219, level, count || 512, 'pool|' + level);
  };
  /* 池内 tick 单射：同种子同池不同 tick 必不同名（tick<池长） */
  E.chainFromPool = function (seed, pool, tick, offset) {
    if (!pool || !pool.length) return '';
    var n = pool.length;
    var base = hash32(seed + '|entity|chainpool|' + n + '|' + pool[0]) % n;
    var step = (hash32(seed + '|entity|chainpoolstep|' + n) % (n - 1)) + 1;
    while (gcd(step, n) !== 1) step = step % (n - 1) + 1;
    return pool[(base + ((tick || 0) + (offset || 0)) * step) % n];
  };

  /* ---- 机构/项目名变体 ---- */
  var ORG_VARIANT = ['综合', '业务', '督查', '协调', '规划', '改革', '运行', '保障', '监督', '服务',
    '发展', '建设', '管理', '执法', '审批', '考核', '调研', '宣传', '组织', '人事'];
  var PROJECT_VARIANT = ['提质', '攻坚', '示范', '试点', '扩面', '清零', '补短板', '强基础', '惠民生', '保安全',
    '促发展', '稳增长', '防风险', '优服务', '强监管', '提效能'];
  E.orgNameAt = function (seed, key, opts) {
    opts = opts || {};
    var field = opts.field || '综合';
    var suffix = opts.suffix || ({ central: '司', province: '处', city: '科', county: '股', town: '站' }[opts.band] || '科');
    var variant = ORG_VARIANT[hash32(seed + '|entity|org|' + key) % ORG_VARIANT.length];
    return (variant === field ? '' : variant) + field + suffix;
  };
  E.projectNameAt = function (seed, key, opts) {
    opts = opts || {};
    var variant = PROJECT_VARIANT[hash32(seed + '|entity|project|' + key) % PROJECT_VARIANT.length];
    return (opts.place || '') + (opts.field || '重点工作') + variant +
      (opts.suffix == null ? '工程' : opts.suffix);
  };

  var CORP_SECTOR = ['实业', '控股', '建材', '物流', '能源', '科技', '纺织', '电子', '食品', '集团',
    '建设', '投资', '发展', '贸易', '农业', '文旅', '医药', '装备', '新材料', '环保'];
  var CORP_PREFIX = ['宏远', '恒达', '联创', '中泰', '鑫源', '博远', '天成', '华信', '润达', '金桥',
    '盛达', '昌隆', '永兴', '丰源', '嘉禾', '瑞丰', '鼎盛', '翰林', '锦程', '鹏程'];
  E.corpNameAt = function (seed, key) {
    var a = CORP_PREFIX[hash32(seed + '|entity|corp|' + key) % CORP_PREFIX.length];
    var b = CORP_SECTOR[hash32(seed + '|entity|corp2|' + key) % CORP_SECTOR.length];
    var stem = PLACE_STEMS[hash32(seed + '|entity|corp3|' + key) % PLACE_STEMS.length];
    return (hash32(seed + '|entity|corp4|' + key) % 3 === 0 ? stem : a) + b;
  };

  /* ---- 生涯已用账 ---- */
  function coreOf(coreOrState) {
    if (!coreOrState) return null;
    if (coreOrState.core2) return coreOrState.core2;
    return coreOrState;
  }
  E.ledger = function (coreOrState) {
    var core = coreOf(coreOrState);
    if (!core) return null;
    if (!core.entityUsed) core.entityUsed = {};
    var L = core.entityUsed;
    ['person', 'personByKey', 'place', 'placeByKey', 'placeStem',
     'org', 'orgByKey', 'project', 'projectByKey'].forEach(function (k) {
      L[k] = L[k] || {};
    });
    return L;
  };
  function seedOf(coreOrState, opts) {
    if (opts && opts.seed != null) return opts.seed >>> 0;
    var core = coreOf(coreOrState);
    if (core && core.seed != null) return core.seed >>> 0;
    if (coreOrState && coreOrState.seed != null) return coreOrState.seed >>> 0;
    return 20261218;
  }
  /* 认领人名：同 key 幂等返回原名；新 key 生成且不与生涯已用重名。
   * opts: {female, surname, seed, reserve:[已占用名]} */
  E.claimPerson = function (coreOrState, key, opts) {
    opts = opts || {};
    var L = E.ledger(coreOrState);
    var seed = seedOf(coreOrState, opts);
    if (L && L.personByKey[key]) return L.personByKey[key];
    (opts.reserve || []).forEach(function (n) {
      if (L && n && !L.person[n]) L.person[n] = 'reserved';
    });
    for (var attempt = 0; attempt < 10000; attempt++) {
      var name = E.nameAt(seed, key, attempt, opts);
      if (!L || !L.person[name]) {
        if (L) { L.person[name] = key; L.personByKey[key] = name; }
        return name;
      }
    }
    return E.nameAt(seed, key, 10000, opts);
  };
  /* 认领地名：同 key 幂等；新 key 名干不与生涯已用属地重干
   * （随云县之后不再出随云市冒充新属地）。临江永不生成。 */
  E.claimPlace = function (coreOrState, level, key, opts) {
    opts = opts || {};
    var L = E.ledger(coreOrState);
    var seed = seedOf(coreOrState, opts);
    var fullKey = level + '|' + key;
    if (L && L.placeByKey[fullKey]) return L.placeByKey[fullKey];
    (opts.reserve || []).forEach(function (n) {
      if (L && n && !L.place[n]) {
        L.place[n] = 'reserved';
        L.placeStem[stemOf(n)] = 'reserved';
      }
    });
    for (var attempt = 0; attempt < 10000; attempt++) {
      var name = E.placeAt(seed, level, key, attempt);
      var stem = stemOf(name);
      if (stem === '临江') continue;
      if (!L || (!L.place[name] && !L.placeStem[stem])) {
        if (L) {
          L.place[name] = fullKey; L.placeByKey[fullKey] = name;
          L.placeStem[stem] = fullKey;
        }
        return name;
      }
    }
    return E.placeAt(seed, level, key, 10000);
  };
  function stemOf(name) {
    return String(name || '').replace(/(省|市|县|镇|街道|村|社区)$/, '');
  }
  E.stemOf = stemOf;
  /* 登记外部已定名（玩家属地/临江/存档实体）进账，后续生成避让 */
  E.reservePlace = function (coreOrState, name) {
    var L = E.ledger(coreOrState);
    if (L && name && !L.place[name]) {
      L.place[name] = 'external';
      L.placeStem[stemOf(name)] = 'external';
    }
  };
  E.reservePerson = function (coreOrState, name) {
    var L = E.ledger(coreOrState);
    if (L && name && !L.person[name]) L.person[name] = 'external';
  };
  E.claimOrg = function (coreOrState, key, opts) {
    opts = opts || {};
    var L = E.ledger(coreOrState);
    var seed = seedOf(coreOrState, opts);
    if (L && L.orgByKey[key]) return L.orgByKey[key];
    for (var attempt = 0; attempt < 1000; attempt++) {
      var name = E.orgNameAt(seed, key + '|' + attempt, opts);
      if (!L || !L.org[name]) {
        if (L) { L.org[name] = key; L.orgByKey[key] = name; }
        return name;
      }
    }
    return E.orgNameAt(seed, key, opts);
  };
  E.claimCorp = function (coreOrState, key, opts) {
    opts = opts || {};
    var L = E.ledger(coreOrState);
    var seed = seedOf(coreOrState, opts);
    if (L && L.orgByKey[key]) return L.orgByKey[key];
    for (var attempt = 0; attempt < 1000; attempt++) {
      var name = E.corpNameAt(seed, key + '|' + attempt);
      if (!L || !L.org[name]) {
        if (L) { L.org[name] = key; L.orgByKey[key] = name; }
        return name;
      }
    }
    return E.corpNameAt(seed, key);
  };
  E.claimProject = function (coreOrState, key, opts) {
    opts = opts || {};
    var L = E.ledger(coreOrState);
    var seed = seedOf(coreOrState, opts);
    if (L && L.projectByKey[key]) return L.projectByKey[key];
    for (var attempt = 0; attempt < 1000; attempt++) {
      var name = E.projectNameAt(seed, key + '|' + attempt, opts);
      if (!L || !L.project[name]) {
        if (L) { L.project[name] = key; L.projectByKey[key] = name; }
        return name;
      }
    }
    return E.projectNameAt(seed, key, opts);
  };

  /* ---- 组合空间报告 ---- */
  E.spaceReport = function () {
    var personSingle = SURNAMES.length * GIVEN1.length;
    var personDouble = SURNAMES.length * GIVEN1.length * GIVEN2.length;
    var female = SURNAMES.length * (FGIVEN1.length + FGIVEN1.length * FGIVEN2.length);
    return {
      surnames: SURNAMES.length, given1: GIVEN1.length, given2: GIVEN2.length,
      fgiven1: FGIVEN1.length, fgiven2: FGIVEN2.length,
      personSingle: personSingle, personDouble: personDouble,
      personTotal: personSingle + personDouble, femaleTotal: female,
      placeFirst: PLACE_FIRST.length, placeSecond: PLACE_SECOND.length,
      placeStems: PLACE_STEMS.length, villageStems: VILLAGE_STEMS.length,
      communityWords: COMMUNITY_WORDS.length,
      communityCombos: COMMUNITY_WORDS.length +
        COMMUNITY_WORDS.length * (COMMUNITY_WORDS.length - 1),
      orgVariants: ORG_VARIANT.length, projectVariants: PROJECT_VARIANT.length,
      blockedStems: Object.keys(BLOCKED_STEMS)
    };
  };
  E.pools = { surnames: SURNAMES, given1: GIVEN1, given2: GIVEN2,
    fgiven1: FGIVEN1, fgiven2: FGIVEN2, placeFirst: PLACE_FIRST,
    placeSecond: PLACE_SECOND, placeStems: PLACE_STEMS,
    villageStems: VILLAGE_STEMS, communityWords: COMMUNITY_WORDS };
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
