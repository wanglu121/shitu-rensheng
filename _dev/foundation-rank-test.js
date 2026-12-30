/* FOUNDATION F7-F11 职位职级断言：逐职位定级，不许公式推导漂移。 */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const P = ST.cfg.posts;
let n=0;
function has(band,lv,sys,title){
  const ok=(P.sysPosts(band,lv)||[]).some(p=>p.sys===sys&&p.title===title);
  if(!ok) throw new Error(`FAIL ${band} lv${lv} ${sys} ${title}`);
  n++;
}
/* F8 县级 */
has('county',6,'party','书记'); has('county',5,'court','院长');
has('county',5,'procuratorate','检察长'); has('county',5,'disc','书记');
has('county',5,'peoplecongress','副主任');
has('county',4,'court','常务副院长'); has('county',4,'disc','副书记');
has('county',3,'court','副院长'); has('county',3,'disc','室主任');
has('county',2,'court','庭长');
/* F9 市级：院长副厅、常务正处、副院长副处、庭长正科 */
has('city',8,'party','书记'); has('city',7,'court','院长');
has('city',7,'peoplecongress','副主任');
has('city',6,'court','常务副院长'); has('city',5,'court','副院长');
has('city',4,'court','庭长');

/* F10 省级：书记正省、院长副省、常务正厅、副院长副厅、庭长正处 */
has('province',10,'party','书记'); has('province',9,'court','院长');
has('province',9,'peoplecongress','副主任');
has('province',8,'court','常务副院长'); has('province',7,'court','副院长');
has('province',6,'court','庭长');
/* F11 中央：主席正国、纪委书记政议局常委、民大副主任副国 */
has('central',13,'party','主席');

/* F8-F11 全量关键席位：委员会7部门/纪委/法检/民大逐层级 */
for (const [band, L] of [['county',6],['city',8],['province',10]]) {
  has(band,L,'party','书记'); has(band,L-1,'party','副书记');
  has(band,L-1,'party','部长'); has(band,L-2,'party','常务副部长');
  has(band,L-3,'party','副部长');
  has(band,L-1,'disc','书记'); has(band,L-2,'disc','副书记');
  has(band,L-3,'disc','室主任');
  has(band,L-1,'court','院长'); has(band,L-2,'court','常务副院长');
  has(band,L-3,'court','副院长');
  has(band,L-1,'peoplecongress','副主任');
  has(band,L-2,'peoplecongress','主任');
  has(band,L-3,'peoplecongress','副主任');
}
has('central',8,'court','庭长'); has('central',11,'court','院长');
has('central',10,'court','常务副院长'); has('central',9,'court','副院长');
has('central',9,'disc','室主任');
/* 政府部门 TITLE 表对齐 F8-F11 */
const T = P.TITLE;
function titleIs(band, lv, t) {
  if (T[band][lv] !== t) throw new Error('FAIL TITLE '+band+' lv'+lv+' '+t+' got '+T[band][lv]);
  n++;
}
titleIs('county',4,'局长'); titleIs('county',3,'副局长'); titleIs('county',2,'股长');
titleIs('city',6,'局长'); titleIs('city',5,'副局长'); titleIs('city',4,'科长');
titleIs('province',8,'厅长'); titleIs('province',7,'副厅长'); titleIs('province',6,'处长');
titleIs('central',10,'部长'); titleIs('central',9,'副部长'); titleIs('central',8,'司长');
console.log(n+'/'+n+' PASS foundation-rank');
