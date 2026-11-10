# -*- coding: utf-8 -*-
"""按法定程序主体修正「非领导职级（科员／主任科员）」的任命文书。

现实依据（2026-11-10 联网核实）：
  ·《公务员职务与职级并行规定》第 20 条：中央机关公务员晋升职级由本机关
    党组（党委）及其组织（人事）部门审批；省级以下审批权限由省级公务员
    主管部门提出意见、报省级党委审定。第 25 条：晋升职级不改变工作职位
    和领导指挥关系。
  · 陵川县职务职级并行：一级至四级主任科员职级由县委组织部部务会议酝酿，
    县委组织部组织实施和审批。
  · 绿春县方案：其他干部经单位党委（党组）研究审核后，报县委组织部部务会议
    研究审批，由县委组织部行文任命职级。

本作事实（不可再写「本作没有组织部」）：
  · 组织部是委员会下设工作部门：P.PARTY_DEPT 正则、PARTY_DEPTS[0]、org 线、
    P.partyDeptLabel(band, '组织部')，sysOf('组织部') === 'party'。
  · 命名沿用本作已有的「组织部」「部务会议」「组委会」（Q3 命名基线）。

只改非领导职级这一档的「谁审批、谁行文、发什么文」；
领导职务任免、会议命名、其余文种一律不动。
"""
import io

P = 'L2-services/appoint.js'
s = io.open(P, encoding='utf-8').read()
orig = s

# ---- 1. 新增统一 helper：非领导职级的审批行文主体 ----
anchor = """  function deptCode(s, c) {"""
helper = """  /* ---- 非领导职级（科员／主任科员）的审批行文主体 ----
   * 现实：地方层由本级委员会组织部部务会议研究审批、组织部行文任命职级
   *   （《公务员职务与职级并行规定》第 20 条授权省级细化；陵川县、绿春县方案）；
   *   中央层按该条第 20 条前半段，由本机关党组（党委）及组织人事部门审批、
   *   本机关行文，故返回 null 走原来的「本机关自任」。
   * 本作：组织部是委员会下设工作部门（P.PARTY_DEPT／PARTY_DEPTS／org 线），
   *   不是外部系统；会议名沿用本作「部务会议」，文号代字沿用 PARTY_CODE 的「组」。 */
  function rankApprover(s, c, band) {
    var b = band || bandOfC(s, c);
    if (b === 'national') return null;
    var Po = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.posts) ? ST.cfg.posts : null;
    if (!Po || !Po.partyDeptLabel) return null;
    var label = Po.partyDeptLabel(b, '组织部');           /* 县委组织部／市委组织部 */
    var org = AP.deptFull(s, label, b) || label;          /* 河东县委组织部 */
    return { org: org, meet: '部务会议', code: shortPlace(AP.place(s, false, b)) + '组' };
  }
  function isRankOnly(c) { return !!(c && (c.kind === 'staff' || c.kind === 'clerk')); }

"""
assert anchor in s
s = s.replace(anchor, helper + anchor, 1)

# ---- 2. e1Parts：非领导职级用组织部主体 ----
old = """    var orgC = isUnitC ? innerParent(s, c, band) : deptC;
    /* 纪委不设党组（组委会），机关内部职务由委务会议决定（m24110）。 */
    /* 非领导职级虽按《公务员职务与职级并行规定》第 20 条由本机关党组（党委）
     * 及其组织（人事）部门审批，但本作沿用用户定案的架空会议名（Q3 命名基线）：
     * 政府口＝组委会、委员会口＝部务/厅务/局务/室务会议、民大口＝主任会议、
     * 纪委＝委务会议。只改「谁决定、发什么文」，不推翻既有会议命名。 */
    var meetC = isUnitC ? adminMeeting(orgC)
      : (isDisc(c) ? '委务会议'
        : (isCommittee ? meetOf(orgC)
          : (sysC === 'peoplecongress' ? '主任会议' : '组委会')));"""
new = """    /* 非领导职级：由本级委员会组织部审批行文（地方层），详见 rankApprover。
     * 中央层返回 null，仍走本机关自任。 */
    var approver = isRankOnly(c) ? rankApprover(s, c, band) : null;
    var orgC = approver ? approver.org : (isUnitC ? innerParent(s, c, band) : deptC);
    /* 纪委不设党组（组委会），机关内部职务由委务会议决定（m24110）。
     * 其余领导职务沿用本作既有会议命名：政府口＝组委会、委员会口＝部务/
     * 厅务/局务/室务会议、民大口＝主任会议。命名层不动，只换程序主体。 */
    var meetC = approver ? approver.meet
      : (isUnitC ? adminMeeting(orgC)
        : (isDisc(c) ? '委务会议'
          : (isCommittee ? meetOf(orgC)
            : (sysC === 'peoplecongress' ? '主任会议' : '组委会'))));"""
assert old in s, 'e1Parts 锚点未找到'
s = s.replace(old, new, 1)

# ---- 3. orgName(E1)：发文机关改为组织部 ----
old2 = """      case 'E1': {
        /* 公安/法院/检察院内部职务：发文机关是本系统机关（公安厅/公安局/人民法院…），"""
new2 = """      case 'E1': {
        /* 非领导职级：地方层由本级委员会组织部行文任命职级（rankApprover）。 */
        var apprOrg = isRankOnly(c) ? rankApprover(s, c, band) : null;
        if (apprOrg) return apprOrg.org;
        /* 公安/法院/检察院内部职务：发文机关是本系统机关（公安厅/公安局/人民法院…），"""
assert old2 in s, 'orgName E1 锚点未找到'
s = s.replace(old2, new2, 1)

# ---- 4. deptCode：非领导职级用组织部代字 ----
old3 = """  function deptCode(s, c) {
    var syD = sysOf(c);"""
new3 = """  function deptCode(s, c) {
    /* 非领导职级（职级晋升通知）由组织部行文，代字用「×组」，
     * 不是任职机关的「×财政」「×教育」。 */
    var apprCode = isRankOnly(c) ? rankApprover(s, c) : null;
    if (apprCode) return apprCode.code;
    var syD = sysOf(c);"""
assert old3 in s, 'deptCode 锚点未找到'
s = s.replace(old3, new3, 1)

# ---- 5. docNo：组织部行文用「×组任〔年〕n号」 ----
old4 = """    if (type === 'E1') {
      var sy = sysOf(c);"""
new4 = """    if (type === 'E1') {
      var sy = sysOf(c);
      /* 职级晋升由组织部行文：文号「×组任〔年〕n号」，与红头机关一致。 */
      if (isRankOnly(c) && rankApprover(s, c)) {
        tpl = '{部}任〔{y}〕{n}号';
      } else"""
assert old4 in s, 'docNo E1 锚点未找到'
s = s.replace(old4, new4, 1)
# 紧接着的 if (isDisc(c)) 要变成 else if 结构里的分支，调整
s = s.replace("""      } else
      /* 纪委是党的工作机关，不设党组：文号用「×纪〔年〕n号」，不加「组」字 */
      if (isDisc(c)) {""", """      /* 纪委是党的工作机关，不设党组：文号用「×纪〔年〕n号」，不加「组」字 */
      if (isDisc(c)) {""", 1)

# ---- 6. 正文：非领导职级用「研究审批」＋「晋升为」 ----
old5 = """        var lead = '经' + orgC + ep.meetC + '研究决定：';"""
new5 = """        var lead = '经' + orgC + ep.meetC +
          (isNonLead ? '研究审批：' : '研究决定：');"""
assert old5 in s, 'E1 lead 锚点未找到'
s = s.replace(old5, new5, 1)
# isNonLead 目前在 lead 之后定义，需要提前
old6 = """        var isNonLead = (c.kind === 'staff' || c.kind === 'clerk');
        if (isNonLead) return lead + name + '同志晋升为' + (rank || innerName) + '。';"""
new6 = """        if (isNonLead) return lead + name + '同志晋升为' + (rank || innerName) + '。';"""
assert old6 in s
s = s.replace(old6, new6, 1)
s = s.replace("""        var eTail = (c.kind === 'staff' || c.kind === 'clerk') ? '。原职级自然免去。' : '，免去原任职务。';""",
"""        var isNonLead = (c.kind === 'staff' || c.kind === 'clerk');
        var eTail = isNonLead ? '。原职级自然免去。' : '，免去原任职务。';""", 1)

# ---- 7. 免职侧同步 ----
s = s.replace("""        return '经' + ep2.orgC + ep2.meetC + '研究决定：免去' + name + '同志' + ep2.deptC + ep2.inner + '职务。';""",
"""        return '经' + ep2.orgC + ep2.meetC +
          (isRankOnly(c) ? '研究审批：免去' : '研究决定：免去') +
          name + '同志' + ep2.deptC + ep2.inner + '职务。';""", 1)

# ---- 8. 修正注释里「本作没有组织部」的错误陈述 ----
s = s.replace("""       * 即：常委会管领导职务任免，组织部部务会／机关行政会议管职级晋升，
       * 两者不是一回事。本作没有独立的组织部发文类型，故落到 E₁（机关内部
       * 任免通知），由本机关行政会议研究、行文用「晋升为〈职级〉」——
       * 这是对「组织人事部门审批职级」的架空简化，但不写成党委常委会决定。
       * 注意：不要因为正文里出现「常委会会议」就以为与 E₁ 的「部务会议」矛盾。 */""",
"""       * 即：常委会管领导职务任免，组织部部务会管职级晋升，两者不是一回事。
       * 本作有组织部（委员会下设工作部门：P.PARTY_DEPT／PARTY_DEPTS／org 线），
       * 故地方层落到 E₁ 时由本级委员会组织部部务会议研究审批、组织部行文，
       * 正文用「晋升为〈职级〉」；中央层按第 20 条由本机关自任（rankApprover）。
       * 注意：不要因为正文里出现「常委会会议」就以为与 E₁ 的「部务会议」矛盾。 */""")
s = s.replace("""        return { seq: ['E1'], note: '法检监非领导职级：本机关组织人事部门按职级晋升程序审批（E₁），不属民大常委会任免范围' };""",
"""        return { seq: ['E1'], note: '法检监非领导职级：由本级委员会组织部按职级晋升程序审批行文（E₁），不属民大常委会任免范围' };""")
s = s.replace("""        return { seq: ['E1'], note: '党委机关非领导职级：按职级晋升程序由组织人事部门审批（E₁ 机关内部任免通知），不由党委常委会决定' };""",
"""        return { seq: ['E1'], note: '党委机关非领导职级：由本级委员会组织部部务会议研究审批、行文任命职级（E₁），不由党委常委会决定' };""")

io.open(P, 'w', encoding='utf-8', newline='').write(s)
print('changed:', s != orig)
