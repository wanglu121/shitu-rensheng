# -*- coding: utf-8 -*-
"""同步旧定案断言到 2026-11-10 联网核实的法定口径。

变更范围只限「非领导职级（科员／主任科员）」：
  旧：本级机关自任，政府口经本机关组委会研究决定（U1 / m22740 定案）
  新：地方层由本级委员会组织部部务会议研究审批、组织部行文任命职级
      ——《公务员职务与职级并行规定》第 20 条（省级以下审批权限由省级细化）、
        陵川县「一级至四级主任科员由县委组织部部务会议酝酿、组织部审批」、
        绿春县方案「由县委组织部行文任命职级」；
      中央层仍由本机关党组（党委）及组织人事部门审批、本机关行文（第 20 条前半段）。
领导职务（科长/处长等内设机构）仍走原「组委会／部务会议」自任，断言不动。
本作组织部是委员会下设工作部门（P.PARTY_DEPT / PARTY_DEPTS / org 线），
命名沿用本作已有词，未引入新系统。
"""
import io

# ---- appointtest.js ----
p = '_dev/appointtest.js'
s = io.open(p, encoding='utf-8').read()
old = """console.log('=== 非领导职务（科员/主任科员）任命文件：只此一份本级机关任免通知 ===');"""
new = """/* 2026-11-10 按现实校准：非领导职级是「职级晋升」不是「领导职务任免」。
 * 地方层由本级委员会组织部部务会议研究审批、组织部行文（绿春县方案、
 * 陵川县职级并行、《公务员职务与职级并行规定》第 20 条授权省级细化）；
 * 乡镇不设组织部，由县级组织部门管理。本作组织部是委员会下设工作部门。 */
console.log('=== 非领导职务（科员/主任科员）任命文件：职级晋升通知（组织部行文）===');"""
assert old in s
s = s.replace(old, new, 1)

s = s.replace("""chk(np.files[0] && np.files[0].type === 'E1', '非领导职务文件类型应为 E1（本级自任，U1 裁定），实为 ' + (np.files[0] && np.files[0].type));""",
"""chk(np.files[0] && np.files[0].type === 'E1', '非领导职务文件类型应为 E1，实为 ' + (np.files[0] && np.files[0].type));""", 1)

old2 = """  /* 用户 m22740：政府系统内部任命统一走「经××部门组委会研究决定」——
   * 非领导职务**不进**组委会（没有席位），但文书仍由组委会作为决策机构出具。 */
  chk(/经.+组委会研究决定：/.test(f.body), '政府口内部任命应经本机关组委会研究决定');
  chk(!/常务委员会/.test(f.body), '非领导职务文件不该出现「常务委员会」（不需常议会批准）');
  chk(!/人民政府主任科员|镇人民政府科员/.test(f.body), '非领导职务不能写成「XX人民政府主任科员」');
  chk(f.body.indexOf('主任科员') >= 0, '非领导职务文件应写明职级名');
  chk(!/任主任科员（主任科员）/.test(f.body), '职级名不应重复出现两次');
  chk(!/局务会议/.test(f.body), '政府口不再用「局务会议」（m22740 统一为组委会）');
  chk(/经澄江镇人民政府组委会研究决定：/.test(f.body), '镇政府自任应为「经×镇人民政府组委会研究决定」，实为 '+f.body.slice(0,26));
  chk(f.org === '澄江镇人民政府', '发文机关应为本级镇政府，实为 ' + f.org);
  chk(/^澄江政/.test(f.docNo), '文号机关代字应去掉行政后缀，实为 ' + f.docNo);"""
new2 = """  /* 职级晋升的审批主体＝本级委员会组织部（乡镇不设组织部，归县级）。 */
  chk(/经望江县委组织部部务会议研究审批：/.test(f.body), '职级晋升应经县委组织部部务会议研究审批，实为 '+f.body.slice(0,32));
  chk(!/常务委员会|组委会/.test(f.body), '职级晋升不经常委会／组委会（不是领导职务任免）');
  chk(!/人民政府主任科员|镇人民政府科员/.test(f.body), '非领导职务不能写成「XX人民政府主任科员」');
  chk(f.body.indexOf('主任科员') >= 0, '非领导职务文件应写明职级名');
  chk(/晋升为主任科员/.test(f.body), '职级晋升应写「晋升为」（职务职级并行后的规范用语）');
  chk(!/任主任科员（主任科员）/.test(f.body), '职级名不应重复出现两次');
  chk(f.org === '望江县委组织部', '发文机关应为县委组织部，实为 ' + f.org);
  chk(/^望江组任/.test(f.docNo), '组织部行文文号应为「×组任〔年〕n号」，实为 ' + f.docNo);"""
assert old2 in s, 'appointtest 断言块未找到'
s = s.replace(old2, new2, 1)
io.open(p, 'w', encoding='utf-8', newline='').write(s)

# ---- m22740test.js ----
p2 = '_dev/m22740test.js'
t = io.open(p2, encoding='utf-8').read()
old3 = """var gov=e1({kind:'staff',title:'主任科员',lv:1,band:'county',sys:'gov',deptName:'财政局',display:'主任科员'});
chk('A1 政府部门→组委会', /经.+组委会研究决定：/.test(gov.body), gov.body);
chk('A2 不含局务会议', !/局务会议/.test(gov.body), gov.body);
chk('A3 不含部务会议', !/部务会议/.test(gov.body), gov.body);"""
new3 = """/* A 组是非领导职级（staff 主任科员）＝职级晋升，不是内设领导职务任免。
 * 按《公务员职务与职级并行规定》第 20 条与县级实施方案，地方层由本级委员会
 * 组织部部务会议研究审批、组织部行文；旧断言「→组委会」是把它当成领导职务了。 */
var gov=e1({kind:'staff',title:'主任科员',lv:1,band:'county',sys:'gov',deptName:'财政局',display:'主任科员'});
chk('A1 职级晋升→组织部部务会议', /经.+组织部部务会议研究审批：/.test(gov.body), gov.body);
chk('A2 不含局务会议', !/局务会议/.test(gov.body), gov.body);
chk('A3 不写组委会（非领导职务任免）', !/组委会/.test(gov.body), gov.body);
chk('A4 写「晋升为」职级', /晋升为主任科员/.test(gov.body), gov.body);"""
assert old3 in t, 'm22740 A 组未找到'
t = t.replace(old3, new3, 1)

old4 = """/* F1 党委口机关内设任命 → 本机关行政领导会议自任（E₁）。
 * 「委员会办公室」按机关尾字取会议名 → 室务会议（2026-11-09 meetOf 定案），
 * 旧断言写死「部务会议」已过时；且非领导职级不应再走党委常委会决定。 */
var party=e1({kind:'staff',title:'主任科员',lv:1,band:'county',sys:'party',deptName:'委员会办公室',display:'主任科员'});
chk('F1 党委口→本机关务会议', /经.+?(?:部务|厅务|局务|室务|委务|办务)会议研究决定：/.test(party.body), party.body);
chk('F1b 党委口非领导职级不走党委常委会', !/党委常委会|县委常委会/.test(party.body), party.body);

var town=e1({kind:'staff',title:'主任科员',lv:1,band:'town',sys:'gov',deptName:'人民政府',display:'主任科员'});
chk('G1 乡镇政府→组委会', /经.+?(镇|乡)人民政府组委会研究决定：/.test(town.body), town.body);"""
new4 = """/* F/G 组同为 staff 主任科员＝职级晋升，与 A 组同口径：
 * 由本级委员会组织部审批行文；党委机关、乡镇政府的普通干部职级都归组织部门管理，
 * 不走本机关行政会议，也不走党委常委会。领导职务的会议名口径见 B/C/D/E 组。 */
var party=e1({kind:'staff',title:'主任科员',lv:1,band:'county',sys:'party',deptName:'委员会办公室',display:'主任科员'});
chk('F1 党委口职级晋升→组织部部务会议', /经.+组织部部务会议研究审批：/.test(party.body), party.body);
chk('F1b 党委口非领导职级不走党委常委会', !/党委常委会|县委常委会/.test(party.body), party.body);

var town=e1({kind:'staff',title:'主任科员',lv:1,band:'town',sys:'gov',deptName:'人民政府',display:'主任科员'});
chk('G1 乡镇不设组织部→县委组织部', /经.+县委组织部部务会议研究审批：/.test(town.body), town.body);
chk('G1b 不拼出不存在的镇组织部', !/镇委员会组织部|乡委员会组织部/.test(town.body), town.body);"""
assert old4 in t, 'm22740 F/G 组未找到'
t = t.replace(old4, new4, 1)
io.open(p2, 'w', encoding='utf-8', newline='').write(t)
print('ok')
