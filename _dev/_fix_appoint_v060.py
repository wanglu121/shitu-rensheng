# -*- coding: utf-8 -*-
"""按 2026-11-10 联网核实的法定口径修正任命文书：
1) 会议名称规范：日期不得插在「常委会」与「会议」之间
   （江苏省地方志办：规范简称「(×届)××委常委会(第×次)会议」／「××委常委会召开会议」）
   → 统一为「经〈日期〉××常委会会议研究决定：」
2) 法检监非领导职级不走民大常委会（法院组织法第43条列举范围不含书记员/行政人员）
3) 公安局长 A₁ 提名漏写机关名
4) 民大机关工作机构用「任免」而非「决定任命」（都江堰《用语辨析》）
"""
import io

P = 'L2-services/appoint.js'
s = io.open(P, encoding='utf-8').read()
orig = s

# ---- 1. 会议名称语序：把 date 从「会议」前移到「经」后 ----
REPL = [
    # A0 组委会
    ("'经' + self + '组委会' + date + '会议研究，建议'",
     "'经' + date + self + '组委会会议研究，建议'"),
    # A1 各分支（upCmtTxt 已含「常委会」）
    ("'经' + upCmtTxt(band, upper, national) + date + '会议研究决定：'",
     "'经' + date + upCmtTxt(band, upper, national) + '会议研究决定：'"),
    # A1p 本级党委常委会
    ("'经' + cmtNameAt(band, self) + '常委会' + date + '会议研究决定：'",
     "'经' + date + cmtNameAt(band, self) + '常委会会议研究决定：'"),
    # 中央委员会
    ("'经中央委员会（政议局主持日常工作）' + date + '会议研究决定：任'",
     "'经' + date + '中央委员会（政议局主持日常工作）会议研究决定：任'"),
    # B1 民代会选举
    ("'次会议' + date + '通过）'", "'次会议' + date + '通过）'"),  # 占位，见下单独处理
]
for a, b in REPL:
    if a in s:
        s = s.replace(a, b)

# A0/免职侧：'经' + ... + '组委会' + date + '会议研究决定'
s = s.replace("+ '组委会' + date + '会议研究决定'", "+ '组委会会议' + date + '研究决定'")

# ---- 2. 法检监非领导职级：本机关组织人事部门审批（E₁），不进民大常委会 ----
old = """    if (legal) {
      /* m23038 对照现实：法院院长、检察长均由本级民众代表大会选举；"""
new = """    if (legal) {
      /* 非领导职级（科员／主任科员／书记员／司法行政人员）不属民大常委会任免范围。
       * 依据：《人民法院组织法》第 43 条只把副院长、审判委员会委员、庭长、
       * 副庭长、审判员列为「由院长提请本级人大常委会任免」；第 45～50 条把
       * 法官助理、书记员、司法警察、司法技术人员列为分类管理人员，由本机关管理。
       * 《公务员职务与职级并行规定》第 20 条：职级晋升由本机关党组（党委）及其
       * 组织（人事）部门审批；第 25 条：晋升职级不改变工作职位和领导指挥关系。
       * 故 staff／clerk 一律 E₁，本机关按职级晋升程序行文，不写「提请民大常委会」。 */
      if (kind === 'staff' || kind === 'clerk') {
        return { seq: ['E1'], note: '法检监非领导职级：本机关组织人事部门按职级晋升程序审批（E₁），不属民大常委会任免范围' };
      }
      /* m23038 对照现实：法院院长、检察长均由本级民众代表大会选举；"""
assert old in s, 'legal 分支锚点未找到'
s = s.replace(old, new, 1)

# ---- 3. 公安局长 A₁ 提名漏机关名 ----
old2 = """        return '经' + upCmtTxt(band, upper, national) + date + '会议研究决定：提名' +
          name + '同志为' + self + legal + '人选。原任职务按有关规定办理。';"""
if old2 not in s:
    old2 = """        return '经' + date + upCmtTxt(band, upper, national) + '会议研究决定：提名' +
          name + '同志为' + self + legal + '人选。原任职务按有关规定办理。';"""
new2 = """        /* 公安局长兼政府副职：legalTitle 对「局长」返回空，旧写法会拼成
         * 「提名××为河东县人选」，漏掉机关全称。补成「河东县公安局局长」。 */
        var a1Target = (syA1 === 'police' && !legal) ? (dept + post) : (self + legal);
        return '经' + date + upCmtTxt(band, upper, national) + '会议研究决定：提名' +
          name + '同志为' + a1Target + '人选。原任职务按有关规定办理。';"""
assert old2 in s, 'A1 公安局长锚点未找到'
s = s.replace(old2, new2, 1)

# ---- 4. B2 用语三分：决定任命（政府组成人员）／任免（法检监、民大机关）----
old3 = """        var isLegal = /court|procuratorate|supervisory/.test(sysOf(c));
        return '（根据' + pet + '提请，' + pl + '民大常委会第' + jie + '届第' + ci +
          '次会议' + date + '通过）' + (isLegal ? '任免' : '决定任命') + '：' + name + '为' +"""
new3 = """        var syB2 = sysOf(c);
        var isLegal = /court|procuratorate|supervisory/.test(syB2);
        /* 都江堰《任免、决定任免、批准任免用语辨析》：
         *  ·「决定任免」用于行政首长提名的政府组成人员（秘书长/厅长/局长/委员会主任）；
         *  ·「任免」用于监察委主任提名、法院院长/检察长提名，以及主任会议提名的
         *    本级民大常委会办事工作机构负责人；
         *  ·「批准任免」专用于下一级检察院检察长（本作走 D 类单独文件）。 */
        var b2Verb = (isLegal || syB2 === 'peoplecongress') ? '任免' : '决定任命';
        return '（根据' + pet + '提请，' + pl + '民大常委会第' + jie + '届第' + ci +
          '次会议' + date + '通过）' + b2Verb + '：' + name + '为' +"""
assert old3 in s, 'B2 锚点未找到'
s = s.replace(old3, new3, 1)

io.open(P, 'w', encoding='utf-8', newline='').write(s)
print('changed:', s != orig, 'bytes:', len(s))
