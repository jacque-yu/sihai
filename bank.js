/* 200-question bank. In every item the FIRST option is the correct one; the page shuffles options. */
(function(){
const B=[];let n=0;
const Q=(c,qz,qe,o,kz,ke)=>B.push({id:'q'+(++n),c,qz,qe,o,kz,ke});
window.SH.CATS={P:['产品与结构','Products'],I:['识别与对照表','Identification'],A:['配件与其他产品线','Accessories & other lines'],C:['证书与标准','Certificates'],K:['竞品','Competitors'],D:['开发客户','Prospecting'],R:['需求与报价','Needs & quoting'],O:['订单·生产·包装','Order, production, packing'],T:['贸易术语','Incoterms'],S:['运输·单证·收款','Freight, documents, payment'],F:['售后与复购','After-sales & reorders']};

/* ===== P 产品与结构 (30) ===== */
Q('P','四海公司全称是？','Sihai’s full company name?',[['浙江四海新材料股份有限公司','Zhejiang Sihai New Materials Co., Ltd.'],['浙江四海橡胶有限公司','Zhejiang Sihai Rubber Co.'],['台州四海传动有限公司','Taizhou Sihai Drive Co.']],'手册封面与“关于我们”：浙江四海新材料股份有限公司。','Manual cover and About us.');
Q('P','四海位于哪里？','Where is Sihai located?',[['浙江台州天台县','Tiantai, Taizhou, Zhejiang'],['浙江宁波','Ningbo, Zhejiang'],['江苏苏州','Suzhou, Jiangsu']],'“坐落于浙江省台州市天台县”。','Tiantai County, Taizhou, Zhejiang.');
Q('P','四海成立于哪一年？','Year Sihai was founded?',['1997','2007','2017'],'1997年成立，2017年起专注草坪机皮带。','Founded 1997; mower belts since 2017.');
Q('P','四海从哪一年起专注草坪机皮带？','Since when focused on mower belts?',['2017','1997','2010'],'自2017年起专注草坪机皮带细分领域。','Since 2017.');
Q('P','四海的主线产品是？','Sihai’s main line?',[['包布三角带（割草机皮带）','Wrapped V-belts (mower belts)'],['输送带','Conveyor belts'],['PU同步带','PU timing belts']],'业务重点：主线包布带，核心标准带，增长配件。','Main line wrapped; core standard; growth accessories.');
Q('P','“干布带”指的是？','“Dry cloth belt” means…',[['包布三角带','Wrapped V-belt'],['切边带','Raw edge belt'],['多楔带','Ribbed belt']],'手册把包布带称为“干布带”。','The manual calls wrapped belts 干布带.');
Q('P','包布带最外层是什么？','Outermost layer of a wrapped belt?',[['离合包布','Clutching cover'],['芳纶线绳','Aramid cord'],['氯丁胶','CR rubber']],'结构：①离合包布 ②芳纶线绳 ③氯丁胶 ④芳纶纤维。','Structure order.');
Q('P','包布带的强力层（线绳）是什么材料？','Tensile cord material?',[['芳纶','Aramid'],['钢丝','Steel'],['棉线','Cotton']],'高强度芳纶线绳，拉伸变形小、尺寸稳定。','Aramid cord, low stretch.');
Q('P','包布带主体胶料是？','Body compound?',[['氯丁胶 CR','Chloroprene (CR)'],['天然橡胶','Natural rubber'],['硅胶','Silicone']],'四海自主研发氯丁胶配方。','In-house CR compound.');
Q('P','芳纶短纤维加在胶里的作用？','Why aramid short fibre in the rubber?',[['增强横向刚性，均衡载荷','Lateral stiffness, even load'],['改变颜色','Change colour'],['降低成本','Lower cost']],'配合芳纶短纤维增强横向刚性，均衡载荷分布。','Lateral stiffness.');
Q('P','包布带为什么适合割草机张紧轮“离合”？','Why do wrapped belts suit idler clutching?',[['包布耐磨、能承受打滑','Cover tolerates wear and slip'],['更重','Heavier'],['不需要张紧','Need no tension']],'离合包布 + 专有帆布，耐磨性提升。','Clutching cover resists slip wear.');
Q('P','3L 的顶宽（目录）？','3L top width (catalogue)?',['9.7 mm','12.7 mm','16.7 mm'],'3L 9.7 / 4L 12.7 / 5L 16.7 mm。','Catalogue table.');
Q('P','4L 的顶宽（目录）？','4L top width?',['12.7 mm','9.7 mm','13 mm'],'4L 顶宽12.7、厚7.9。','4L 12.7 × 7.9.');
Q('P','5L 的顶宽（目录）？','5L top width?',['16.7 mm','17 mm','12.7 mm'],'5L 顶宽16.7、厚9.7。','5L 16.7 × 9.7.');
Q('P','3L 的厚度？','3L thickness?',['5.6 mm','7.9 mm','9.7 mm'],'3L 9.7 × 5.6。','3L 9.7 × 5.6.');
Q('P','4L 的厚度？','4L thickness?',['7.9 mm','5.6 mm','11 mm'],'4L 12.7 × 7.9。','4L 12.7 × 7.9.');
Q('P','包布带的角度是？','Belt angle?',['40°','30°','60°'],'规格表所有型号角度均为40°。','All sections 40°.');
Q('P','4L 包布带长度范围（目录）？','4L length range?',['432–11000 mm','318–3900 mm','508–21000 mm'],'3L 318–3900；4L 432–11000；5L 508–21000。','From the spec table.');
Q('P','HA 的规格（顶宽×厚度）？','HA width × thickness?',['13 × 8 mm','17 × 11 mm','13 × 10 mm'],'HA 13×8，HB 17×11，AA 13×10，BB 17×13。','Spec table.');
Q('P','BB 的厚度？','BB thickness?',['13 mm','11 mm','10 mm'],'BB 17 × 13 mm，1800–5800。','BB 17 × 13.');
Q('P','AA 的长度范围？','AA length range?',['1500–4750 mm','420–3000 mm','1800–5800 mm'],'AA 1500–4750。','AA 1500–4750.');
Q('P','AA/BB 属于哪种结构？','AA/BB are…',[['双面（六角）带','Double V (hex)'],['联组带','Banded'],['同步带','Timing']],'对照表TYPE 4 = Double V（Hexagonal）。','Double V / hexagonal.');
Q('P','HA/HB 属于？','HA/HB are…',[['联组带','Banded'],['双面带','Double V'],['多楔带','Ribbed']],'模具表里列为“联组带HA/HB”。','Mould table: banded HA/HB.');
Q('P','四海割草机皮带有几种标准颜色？','How many standard colours?',['6','3','10'],'蓝、绿、白、红、紫、灰。','Blue, green, white, red, purple, grey.');
Q('P','GANCO 目录里 “Emerald” 对应哪种颜色？','“Emerald” in GANCO is…',[['绿','Green'],['蓝','Blue'],['红','Red']],'Cobalt蓝、Emerald绿、Walnut、Brick红、Umber、Ash。','Colour names.');
Q('P','以下哪个不在四海列出的五类应用里？','Not among the five listed applications?',[['电动自行车','E-bike'],['吹雪机','Snow blower'],['遥控割草机','RC mower']],'应用：零转向、骑乘式、手推式、吹雪机、遥控割草机。','Five applications.');
Q('P','ZTR 是什么？','ZTR means…',[['零转向割草机','Zero-turn mower'],['拖拉机','Tractor'],['打草机','Trimmer']],'Zero-Turn Mower / ZTR。','Zero-turn.');
Q('P','手册说全规格长度覆盖多少？','Overall length coverage stated in the text?',['350–6000 mm','100–1000 mm','1000–30000 mm'],'卖点：全规格长度覆盖350–6000mm。','Selling point text.');
Q('P','“批次间长度高度一致”对客户的好处？','Benefit of consistent length?',[['减少调试和维护，降低运营成本','Less adjustment & maintenance'],['颜色更好看','Nicer colour'],['更便宜','Cheaper']],'手册卖点原文。','Manual selling point.');
Q('P','包布接头的特别工艺是？','What’s special about the cover joint?',[['强化包覆，减少包布开裂','Reinforced wrap, less cracking'],['用胶水粘','Glued'],['无接头','No joint']],'包布接头采用强化包覆工艺。','Reinforced joint.');

/* ===== I 识别与对照 (25) ===== */
Q('I','顶宽 3/8″ 对应？','3/8″ top width is…',['3L','4L','5L'],'3/8(0.375)=3L，1/2=4L，5/8=5L。','Width mapping.');
Q('I','顶宽 0.5″ 对应？','0.5″ is…',['4L','3L','5L'],'0.5 = 1/2″ = 4L。','1/2″ = 4L.');
Q('I','顶宽 0.625″ 对应？','0.625″ is…',['5L','4L','3L'],'0.625 = 5/8″ = 5L。','5/8″ = 5L.');
Q('I','1/2″ × 98.25″ 读作？','1/2″ × 98.25″ reads as…',[['4L，98.25英寸','4L, 98.25 in'],['5L，98.25 mm','5L, 98.25 mm'],['3L，9.8英寸','3L, 9.8 in']],'识别文档原例。','From the ID guide.');
Q('I','识别OEM号的第一步？','First step to identify an OEM no.?',[['Google搜号，优先看品牌官网','Google it; prefer the official site'],['直接报价','Quote right away'],['问竞争对手','Ask a rival']],'官网查顶宽和长度；不同网页长度可能不同。','ID guide.');
Q('I','官网查不到时，去哪查？','If the official site lacks it…',[['亚马逊权威卖家（如GANCO）','Authoritative Amazon seller (e.g. GANCO)'],['随便一个论坛','Any forum'],['猜','Guess']],'识别文档：去亚马逊权威卖家搜索。','ID guide.');
Q('I','1 英寸 = ？毫米','1 inch = ? mm',['25.4','24.5','30'],'英寸×25.4=毫米。','in × 25.4.');
Q('I','104″ = ？mm','104″ = ? mm',['2641.6','2600','2540'],'104 × 25.4 = 2641.6。','Training case.');
Q('I','三种长度里最短的是？','Shortest length reference?',[['内周长','Inside'],['外周长','Outside'],['节线长','Pitch']],'外周 > 节线 > 内周。','Outside > pitch > inside.');
Q('I','节线长沿哪里量？','Pitch length runs along…',[['线绳中心','The cord line'],['皮带最外面','The top'],['皮带底面','The bottom']],'节线（有效长度）在线绳中心。','Cord line.');
Q('I','对照表共有多少页？','Pages in the cross reference?',['229','28','6'],'SIHAI Mower Belt Cross Reference 229页。','229 pages.');
Q('I','对照表 TYPE 1 表示？','TYPE 1 means…',[['包布','Wrapped / covered'],['切边','Raw edge'],['齿形','Cogged']],'1包布，2切边，3齿形，4双面，5联组，6多楔。','TYPE legend.');
Q('I','对照表 TYPE 6 表示？','TYPE 6 means…',[['多楔','Multi-ribbed'],['联组','Banded'],['双面','Double V']],'(Type 6 - Multi-Ribbed)。','Type 6 ribbed.');
Q('I','TYPE 一栏是“–”表示？','A dash in TYPE means…',[['来源没标注是哪种结构','Source didn’t specify'],['停产','Discontinued'],['无库存','Out of stock']],'目录说明：dash表示来源未指明六种结构之一。','Catalogue note.');
Q('I','对照表提醒确认适配要看什么？','Fitment should be confirmed with…',[['设备型号和序列号','Equipment model and serial number'],['颜色','Colour'],['价格','Price']],'“Confirm fitment with the equipment model and serial number.”','Catalogue note.');
Q('I','互换号里出现的 Oregon、Stens、8TEN 是？','Oregon, Stens, 8TEN in the list are…',[['美国售后配件品牌','US aftermarket brands'],['主机厂','OEMs'],['物流公司','Forwarders']],'客户报这些号也能用OEM查询搜。','Aftermarket brands.');
Q('I','对照表里 OEM 1670835 是？','OEM 1670835 is…',[['1/2″ × 79″ 包布芳纶','1/2″ × 79″ wrapped Kevlar'],['5/8″ × 88″','5/8″ × 88″'],['3/8″ × 31″','3/8″ × 31″']],'Allis Chalmers 1670835：1/2″ X 79″ Wrapped / Kevlar cord, TYPE 1。','Cross ref entry.');
Q('I','Toro 106-5492 对应的尺寸？','Toro 106-5492 size?',['5/8″ × 88″','1/2″ × 88″','5/8″ × 106″'],'对照表 2027639 行互换号含 TORO 106-5492，5/8″ X 88″。','Cross ref entry.');
Q('I','“MXV4-1000” 这种命名里 1000 代表？','In MXV4-1000, 1000 means…',[['100英寸（长度×10）','100 in (length × 10)'],['1000 mm','1000 mm'],['1000条','1000 pcs']],'PIX North America MXV4-1000 = 0.5 × 100 in。','Naming convention.');
Q('I','查到对照结果后能直接承诺“完全替代”吗？','Promise “fully interchangeable” from a lookup?',[['不能，要确认机型、长度口径和图纸','No: confirm model, length ref and drawing'],['能','Yes'],['看心情','Depends']],'培训：OEM号和型号是索引，以获批规格为准。','Training slide 31.');
Q('I','同一OEM号不同网站长度略有差异，怎么做？','Sites disagree on length. Do what?',[['以官网为准并请客户确认','Trust official site; confirm with customer'],['取平均','Average'],['取最短','Shortest']],'识别文档：最好点权威官网。','ID guide.');
Q('I','对照表收录多少个品牌（目录索引）？','Brands in the index?',[['约70个','About 70'],['10个','10'],['500个','500']],'品牌索引从Allis Chalmers到Wright，约70个。','Brand index.');
Q('I','OEM 是什么意思？','OEM means…',[['原厂（设备制造商）件号','Original equipment manufacturer part no.'],['海外订单','Overseas order'],['在线商城','Online mall']],'OEM号 = 整机厂零件号。','Glossary.');
Q('I','“2L/3L/4L/5L” 体系对应哪份美国标准？','2L–5L system is in…',['RMA IP-23','RMA IP-20','ISO 9001'],'RMA IP-23 2009 (2L 3L 4L 5L)。','Certificates folder.');
Q('I','客户只说“4L104”，报价前必须追问？','Customer says “4L104”. Must ask…',[['104是外周、内周还是节线长','Is 104 outside, inside or pitch'],['要什么颜色','Colour'],['公司几个人','Headcount']],'培训：型号只提供线索，长度口径另外确认。','Training slide 4.');

/* ===== A 配件与其他产品线 (25) ===== */
Q('A','AX 的规格？','AX spec?',[['13 × 8 mm，600–3500','13 × 8, 600–3500'],['17 × 11，600–4500','17 × 11, 600–4500'],['13 × 8，500–4000','13 × 8, 500–4000']],'齿形切边：AX 13×8 600–3500；BX 17×11 600–4500。','Raw edge table.');
Q('A','BX 的长度范围？','BX length range?',['600–4500 mm','600–3500 mm','650–5000 mm'],'BX 17×11，600–4500。','BX.');
Q('A','A-R 是什么带？','A-R is…',[['切边无齿带','Raw edge plain'],['齿形切边带','Cogged'],['包布带','Wrapped']],'切边无齿带：A-R、B-R。','Raw edge plain.');
Q('A','B-R 的长度范围（四海手册）？','B-R length (Sihai manual)?',['650–5000 mm','500–4000 mm','600–4500 mm'],'B-R 17×11，650–5000。','B-R.');
Q('A','切边带可选的胶料？','Raw edge compounds?',[['氯丁胶或三元乙丙','CR or EPDM'],['只有天然胶','Natural only'],['硅胶','Silicone']],'采用氯丁胶（CR）或三元乙丙（EPDM）。','Manual p.4.');
Q('A','齿形切边带底部用高延伸率帆布是为了？','Why high-elongation cog fabric?',[['防止底部开裂','Prevent base cracking'],['变色','Colour'],['导电','Conductivity']],'特殊高延伸率齿底帆布有效防止底部开裂。','Manual p.4.');
Q('A','多楔带楔距最小的是？','Smallest rib pitch?',['PH','PJ','PM'],'PH 1.60、PJ 2.34、PK 3.56、PL 4.70、PM 9.40。','Ribbed table.');
Q('A','PK 的楔距？','PK rib pitch?',['3.56 mm','2.34 mm','4.70 mm'],'PK 3.56，高约4.6。','PK.');
Q('A','PM 典型应用？','Typical PM use?',[['造纸、农机、甘蔗机械','Paper, farm, sugar cane'],['家电','Appliances'],['小工具','Small tools']],'Profile PM：paper industry, agricultural machines, sugar cane.','Ribbed catalogue.');
Q('A','多楔带顶面材料？','Ribbed belt top surface?',[['耐磨氯丁胶','Wear-resistant polychloroprene'],['帆布','Fabric'],['钢带','Steel']],'1 top surface polychloroprene；2 polyester cord；3 V-ribs。','Ribbed catalogue.');
Q('A','弹性多楔带 EPH/EPJ/EPK 的优点？','Elastic EPH/EPJ/EPK advantage?',[['固定中心距安装，无需张紧调整','Fixed centres, no tensioning'],['更宽','Wider'],['耐高温1000°C','1000°C rated']],'Assembly on fixed centres with no need for adjustment.','Ribbed catalogue.');
Q('A','芳纶线绳和同粗细聚酯比，断裂强度约？','Aramid vs polyester breaking strength?',[['约两倍','About double'],['一样','Same'],['一半','Half']],'aramid has almost twice the breaking strength.','Ribbed catalogue.');
Q('A','GANCO 同步带 8M 的齿距？','GANCO 8M pitch?',['8 mm','5 mm','14 mm'],'3M/5M/8M/14M，数字即齿距mm。','Timing table.');
Q('A','GANCO 同步带 14M 厚度？','14M thickness?',['10.00 mm','6.00 mm','3.80 mm'],'14M：齿距14、齿高6.02、厚10.00、784–4578。','Timing table.');
Q('A','刀片材料？','Blade steel?',['40MnB','Q235','304'],'高强度40MnB硼合金钢。','Manual p.5.');
Q('A','刀片硬度？','Blade hardness?',['HRC 48–52','HRC 20–25','HRC 60–65'],'Salt quench & temper, HRC 48–52.','GANCO p.4.');
Q('A','刀片CNC磨刃角度？','CNC cutting angle?',['25–30°','10–15°','45–50°'],'CNC edge grinding, 25–30° cutting angle.','GANCO p.4.');
Q('A','刀片表面处理？','Blade finish?',[['粉末喷涂防锈','Powder coat'],['电镀金','Gold plating'],['不处理','None']],'Durable powder coat, corrosion protection.','GANCO p.4.');
Q('A','以下哪种不是GANCO列出的刀片中心孔形状？','Not a listed centre-hole shape?',[['三角形','Triangle'],['蝴蝶形','Bow-tie'],['7角星','7-point star']],'5/7/6角星、蝴蝶、菱形、椭圆、圆形。','GANCO p.4.');
Q('A','刀片三种类型？','Three blade types?',[['高升力、碎草、标准','High-lift, mulching, standard'],['长、中、短','Long, mid, short'],['红、黑、白','Red, black, white']],'产品提供高升力刀片、碎草刀片和标准刀片。','Manual p.5.');
Q('A','主轴总成的作用？','Spindle assembly role?',[['固定刀片并高速旋转，内有轴承','Holds and spins the blade, has bearings'],['点火','Ignition'],['储油','Holds fuel']],'连接皮带轮和刀片。','Manual p.5.');
Q('A','PTO 电磁离合器怎么工作？','How does the PTO clutch work?',[['通电吸合，把动力传到刀盘','Electromagnet engages deck drive'],['靠手拉','By hand'],['液压','Hydraulic']],'PTO = Power Take-Off 动力输出。','Manual p.5.');
Q('A','刀盘套件包含？','A deck kit includes…',[['刀片、主轴、皮带、惰轮、皮带轮','Blades, spindles, belt, idlers, pulleys'],['轮胎和座椅','Tires & seat'],['发动机','Engine']],'适用于主流骑乘式割草机。','Manual p.5.');
Q('A','文件名带“履带”的GANCO目录实际是？','The “履带” GANCO file is…',[['打草头','Trimmer heads'],['履带','Tracks'],['轮胎','Tires']],'Trimmer Heads and Line Guide。','File library.');
Q('A','惰轮（张紧轮）在刀盘里的作用？','Idler’s role in the deck?',[['保持皮带张力并实现离合','Tension and clutching'],['切草','Cutting'],['发电','Generate power']],'皮带打滑、跳槽常先查惰轮。','Exploded deck.');

/* ===== C 证书与标准 (12) ===== */
Q('C','ISO 9001:2015 证明什么？','ISO 9001:2015 proves…',[['质量管理体系','Quality management system'],['环保','Environmental'],['产品尺寸','Dimensions']],'客户问工厂质量体系时发。','QMS.');
Q('C','“浙江制造”认证覆盖哪个产品？','Zhejiang Made covers…',[['包布经典三角带B系列','Wrapped classical V-belt B series'],['刀片','Blades'],['同步带','Timing belts']],'证书夹：Sihai New Materials-Zhejiang Manufacturing Certificate。','Certificate.');
Q('C','RoHS 主要管什么？','RoHS controls…',[['有害物质（如铅、镉等）','Hazardous substances'],['尺寸公差','Tolerances'],['包装','Packing']],'CE/EU RoHS 测试报告：橡胶带B1100Li/1140Ld。','RoHS report.');
Q('C','REACH 是哪里的法规？','REACH is from…',[['欧盟','EU'],['美国','US'],['日本','Japan']],'欧盟REACH测试报告。','EU.');
Q('C','RMA IP-20 覆盖哪些型号？','RMA IP-20 covers…',['A/B/C/D','2L/3L/4L/5L','PH–PM'],'RMA IP-20-2007 (ABCD)。','Classical V.');
Q('C','RMA IP-20/IP-23 是认证吗？','Are RMA IP-20/23 certificates?',[['不是，是美国尺寸标准文件','No, US dimension standards'],['是ISO认证','ISO certs'],['是欧盟认证','EU certs']],'标准文件，可作为尺寸依据。','Standards.');
Q('C','RoHS/REACH 报告测的是哪个型号？','Which belt was tested?',['B1100Li / 1140Ld','4L104','PK6'],'报告文件名含 B1100Li1140Ld。','Report file name.');
Q('C','欧洲客户问化学物质合规，优先发？','EU chemical compliance: send…',[['REACH报告','REACH report'],['模具表','Mould table'],['对照表','Cross ref']],'只交相关、有效、可核实的材料。','Training slide 13.');
Q('C','发证书的原则？','Rule for sending certificates?',[['只发相关、有效、可核实的','Relevant, valid, verifiable only'],['越多越好','The more the better'],['全部打包','Everything']],'培训：证书与附件只交相关、有效、可核实的材料。','Slide 13.');
Q('C','美国客户问L型带尺寸依据，可引用？','US buyer asks for L-section standard…',['RMA IP-23','REACH','ISO 9001'],'IP-23：2L/3L/4L/5L。','IP-23.');
Q('C','CE-RoHS 报告编号前缀（文件名）？','CE-RoHS report prefix?',['HK2504245563','HK2507088829','ISO9001'],'RoHS: HK2504245563；REACH: HK2507088829。','File names.');
Q('C','证书合集在本地哪个文件？','Certificates bundle file?',['证书.rar','模具表(1).xlsx','CATALOG.zip'],'资料库：证书.rar。','Files.');

/* ===== K 竞品 (12) ===== */
Q('K','美国割草机皮带市场量最大的对手（按你的信息）？','Biggest US rival (per your notes)?',['PIX','Gates','Bando'],'美国市场主要做PIX多。','Your notes.');
Q('K','PIX 来自哪个国家？','PIX is from…',[['印度','India'],['美国','USA'],['德国','Germany']],'PIX Transmissions，总部孟买。','pixtrans.com.');
Q('K','PIX 割草机专用包布带系列叫？','PIX mower wrapped line?',['PIX-LawnMaster®','PIX-Spectra®-XR','PIX-THERMAL®'],'芳纶线绳、包布，割草机专用。','pixtrans.com.');
Q('K','PIX-DUO®-XS 是什么带？','PIX-DUO®-XS is…',[['双面六角包布带','Hexagonal wrap belt'],['多楔带','Poly V'],['同步带','Timing']],'twin-power hexagonal wrap belts。','pixtrans.com.');
Q('K','Carlisle 皮带业务现在属于？','Carlisle belts now belong to…',['Timken','Gates','PIX'],'Timken 2015年收购Carlstar皮带业务。','Thomasnet.');
Q('K','Timken 收购的皮带业务当时年销售约？','Carlstar belts sales at the time?',[['约1.4亿美元','~US$140M'],['约1千万美元','~US$10M'],['约10亿美元','~US$1B']],'截至2015年6月的12个月约1.4亿美元。','Thomasnet.');
Q('K','三力士的股票代码？','Sanlux stock code?',[['002224（深交所）','002224 (SZ)'],['603033（上交所）','603033 (SH)'],['未上市','Unlisted']],'三力士1984年成立。','CNPP.');
Q('K','三维股份的股票代码？','Sanwei stock code?',[['603033（上交所）','603033 (SH)'],['002224','002224'],['未上市','Unlisted']],'三维控股1990年成立。','CNPP.');
Q('K','“农机带天花板”指的是？','“Top of farm belts” refers to…',['Bando 阪东','Gates','Fenner'],'你的进口品牌笔记。','Your notes.');
Q('K','Gates 的知名同步带产品？','Gates flagship synchronous belt?',['Poly Chain','LawnMaster','Ultimax'],'你的笔记：美国盖茨GATES（POLY CHAIN）。','Your notes.');
Q('K','客户已用PIX，换供应商一般需要多大价差？','Price gap to switch from PIX?',[['约15%','~15%'],['约2%','~2%'],['约60%','~60%']],'培训Q&A经验值。','Training Q&A.');
Q('K','打PIX/Carlisle客户最好的首封“交付物”？','Best first-email deliverable vs PIX/Carlisle?',[['两型号对比表（对到四海型号）','Two-item comparison sheet'],['公司简介PPT','Company deck'],['报价单全表','Full price list']],'首封：一条事实+一项具体交付物+一个小请求。','Slide 15.');

/* ===== D 开发客户 (22) ===== */
Q('D','对经销商/批发商，先谈什么？','With distributors, lead with…',[['常销型号、补货、毛利、供货稳定','Fast movers, restocking, margin, stability'],['图纸和测试','Drawings, testing'],['品牌包装','Brand packaging']],'培训第5页。','Slide 5.');
Q('D','对主机厂/配套厂，先谈什么？','With OEMs, lead with…',[['图纸、工况、测试、准入、一致性','Drawings, duty, testing, approval'],['毛利空间','Margin'],['退换货','Returns']],'培训第5页。','Slide 5.');
Q('D','对品牌/零售渠道，先谈？','With brands/retail…',[['选品、包装、标签、退换货','Range, packaging, labels, returns'],['工况','Duty'],['补货','Restocking']],'培训第5页。','Slide 5.');
Q('D','搜索公式“产品+渠道+国家”的例子？','Search formula example?',['"mower belts" distributor Poland','cheap belts','belt factory China'],'培训第7页演示。','Slide 7.');
Q('D','网站有皮带产品页，能说明？','A belt product page proves…',[['只能证明有这个品类，不代表在找新供应商','Category only, not that they want suppliers'],['一定需要我们','They need us'],['采购量很大','Big volume']],'培训第6页：事实与待确认分开写。','Slide 6.');
Q('D','小型经销商通常找谁？','At a small dealer, contact…',[['老板/总经理','Owner'],['仓库员','Warehouse'],['前台','Reception']],'老板亲自进货。','Slide 8.');
Q('D','大型品牌/主机厂找谁？','At large OEMs, contact…',[['品类采购/Sourcing','Category / sourcing buyer'],['老板','Owner'],['销售','Sales']],'按品类采购。','Slide 8.');
Q('D','联系到Sales，应该先问？','If you reach Sales, ask…',[['他是否管采购，或请转介','Do they source, or refer you'],['直接报价','Quote'],['要老板手机','Boss’s mobile']],'Do you also source the belts you sell…','Slide 9.');
Q('D','试单前客户内部通常要哪四项批准？','Four approvals before a trial?',[['品类需求、产品认可、商业批准、正式下单','Category, product, commercial, PO'],['老板、财务、仓库、司机','Boss, finance, warehouse, driver'],['只要采购同意','Just buyer']],'培训第10页。','Slide 10.');
Q('D','info@ 邮箱的正确用法？','Using info@?',[['简要说明，请转采购或供应商入口','Brief note asking to forward to sourcing'],['群发报价','Mass quotes'],['不用','Never']],'公共邮箱回复不直接记为采购机会。','Slide 11/16.');
Q('D','没有退信说明什么？','No bounce means…',[['不代表已读','Not that it was read'],['客户感兴趣','Interest'],['已下单','Ordered']],'自动回执也不等于采购意向。','Slide 11.');
Q('D','官网 “Supplier login” 入口是给谁的？','“Supplier login” is for…',[['已合作供应商','Existing suppliers'],['新供应商申请','New applicants'],['消费者','Consumers']],'新申请找 Become a supplier。','Slide 12.');
Q('D','首封邮件公式？','First email formula?',[['一条已核实信息+一项交付物+一个小请求','1 verified fact + 1 deliverable + 1 small ask'],['公司介绍+全部产品','Company intro + all products'],['价格表','Price list']],'培训第15页。','Slide 15.');
Q('D','第一次跟进在第几个工作日？','First follow-up on workday…',['3','1','10'],'Day 3：确认是否找对人。','Slide 18.');
Q('D','第二次跟进（第7个工作日）带什么？','Day-7 follow-up brings…',[['一页新资料（型号对照）','A one-page new sheet'],['再问看了没','“Did you see my email?”'],['催下单','Push for PO']],'新的联系理由来自有用资料。','Slide 19.');
Q('D','第14个工作日的邮件做什么？','Day-14 email does…',[['确认时机，然后暂停','Ask timing, then pause'],['降价','Discount'],['威胁','Threaten']],'不把沉默当成同意。','Slide 20.');
Q('D','客户说 “Not interested. Please stop.”','“Not interested. Please stop.”',[['记录并停止联系','Log it and stop'],['一周后再发','Retry in a week'],['换邮箱再发','Use another address']],"Understood. I'll close the enquiry.",'Slide 17.');
Q('D','客户说 “Please send your catalogue.” 之后？','After “Please send your catalogue.”…',[['发相关短资料，再问常用两个型号','Short relevant sheet + ask top two parts'],['发300页全目录就结束','Send everything and stop'],['不回','Ignore']],'Which two part numbers do you use most?','Slide 17.');
Q('D','电话里没听清数字怎么办？','Missed a number on the call?',[['请对方慢说或发邮件（fifteen还是fifty）','Ask to repeat or email it'],['猜一个','Guess'],['挂断','Hang up']],'通话关键数字以书面复核。','Slide 23.');
Q('D','打国际电话前要确认的三件事？','Three checks before an international call?',[['号码区号、当地时间、资费','Number, local time, cost'],['天气、心情、颜色','Weather, mood, colour'],['只看号码','Number only']],'培训第24页。','Slide 24.');
Q('D','客户档案“当前阶段”怎么定义？','Pipeline stage is defined by…',[['真实结果（如已获转介）','Real outcomes'],['自己的感觉','Gut feel'],['发了几封邮件','Emails sent']],'不把推测写成已确认。','Slide 14.');
Q('D','培训漏斗例子：100家 → 最终成交几家？','Training funnel: 100 → how many won?',['2','20','10'],'100→40建联→20需求→10报价→2成交；整体2%。','Slide 86.');

/* ===== R 需求与报价 (24) ===== */
Q('R','“4L104，120条，尽快交货”为什么不能直接报价？','Why can’t you quote “4L104, 120 pcs ASAP” yet?',[['长度口径、图纸、包装、交期都没确认','Length ref, drawing, packing, date unknown'],['数量太少','Too few'],['客户太小','Customer too small']],'培训第29页。','Slide 29.');
Q('R','案例里确认的图纸版本？','Approved drawing in the case?',['D01 V02','D01 V01','Q-001 V02'],'V01是旧版。','Slide 30.');
Q('R','MOQ 和“数量倍数”是一回事吗？','Are MOQ and multiples the same?',[['不是，两件事','No, two different rules'],['是','Yes'],['看客户','Depends']],'MOQ最低订购量；倍数是另设的供货要求。','Slide 33.');
Q('R','需求120、MOQ 50、50条一倍，建议？','Need 120, MOQ 50, multiple 50: suggest…',['150','120','100'],'并且数量和金额要客户确认。','Slide 33.');
Q('R','成本¥10，毛利率25%，底价？','Cost ¥10, 25% margin: price?',['¥13.34','¥12.50','¥12.00'],'10÷(1−25%)=13.333 → 向上取 13.34。','Slide 34.');
Q('R','加价25%（¥12.50）的实际毛利率？','Markup 25% (¥12.50) margin?',['20%','25%','30%'],'2.50 ÷ 12.50 = 20%。','Slide 35.');
Q('R','毛利率公式？','Gross margin formula?',[['(售价−成本)÷售价','(Price − cost) ÷ price'],['(售价−成本)÷成本','(Price − cost) ÷ cost'],['成本÷售价','Cost ÷ price']],'加价率分母是成本。','Slide 35.');
Q('R','¥13.34 按汇率7换成美元？','¥13.34 at 7.00 = ?',['USD 1.91','USD 1.90','USD 2.00'],'13.34÷7≈1.9057，向上保留两位 1.91。','Slide 34.');
Q('R','USD1.91 × 150 = ？','USD 1.91 × 150 = ?',['USD 286.50','USD 265.00','USD 300.00'],'报价 Q-001 V02。','Slide 36.');
Q('R','30% 订金是多少？','30% deposit?',['USD 85.95','USD 200.55','USD 95.00'],'286.50 × 30% = 85.95。','Slide 36.');
Q('R','报价单必须带什么便于追溯？','A quote must carry…',[['编号和版本号（如Q-001 V02）','Number and version'],['表情','Emoji'],['老板签名照','Boss photo']],'最终引用报价版本。','Slide 36.');
Q('R','案例报价有效期？','Quote validity in the case?',[['14天','14 days'],['1年','1 year'],['3天','3 days']],'Validity & scope：14天。','Slide 37.');
Q('R','案例交期从什么时候起算？','Lead time starts when…',[['订金到账且最终规格批准后','Deposit received AND spec approved'],['客户下单当天','PO date'],['发货日','Ship date']],'30个日历日。','Slide 37.');
Q('R','FCA工厂报价不包含？','An FCA-factory quote excludes…',[['主运输、进口清关和进口税','Main freight, import clearance & duties'],['出口包装','Export packing'],['产品本身','Goods']],'培训第37页。','Slide 37.');
Q('R','客户说“你贵”，第一步？','“Too expensive.” First step?',[['把规格、数量、包装、术语、付款放在一起比','Compare like for like'],['立刻降价','Cut price'],['说对手质量差','Bad-mouth rival']],'不猜测竞争对手用料或质量。','Slide 38.');
Q('R','降价20%后毛利率（成本¥10、原价¥13.34）约？','Margin after 20% off?',['6.6%','20%','15%'],'约¥10.71，毛利约6.63%。','Slide 41.');
Q('R','让步的原则？','Concession rule?',[['每次让步换一个明确条件','Trade each concession for a condition'],['一次降到底','Cut to the bone'],['口头答应','Agree verbally']],'If we agree on [condition], I can review the price…','Slide 40.');
Q('R','客户要求降价20%才下单，正确做法？','“Cut 20% and we order.”',[['问清预算和真实数量，展示影响，按授权审批','Clarify, show impact, get approval'],['马上答应','Agree'],['拒绝沟通','Refuse to talk']],'获批前不对外承诺底价以下条件。','Slide 41.');
Q('R','可以擅自换料来降价吗？','Can you swap materials to cut price?',[['不可以','No'],['可以','Yes'],['小单可以','On small orders']],'不得擅自换料或降低约定标准。','Slide 40.');
Q('R','成交前要哪三份确认？','Three confirmations before go?',[['规格数量、商业条件、客户采购流程','Spec/qty, commercial terms, buyer process'],['价格、颜色、logo','Price, colour, logo'],['只要PO','Just a PO']],'培训第42页。','Slide 42.');
Q('R','需求确认表“一条SKU一条记录”的意义？','Why one row per SKU?',[['每个型号的规格和状态都可追溯','Each part traceable'],['好看','Looks nice'],['节省纸','Saves paper']],'共用条件另列订单页。','Slide 32.');
Q('R','询问长度口径的英文？','English to ask length reference?',['Does this dimension refer to the outside, inside or pitch length?','How long?','Is it big?'],'常用句式表。','Slide 27.');
Q('R','询问试单前要完成什么的英文？','Ask what’s needed before a trial?',['What needs to be completed before you can place a trial order?','Order now?','Why not buy?'],'记录为人员、资料和日期。','Slide 10.');
Q('R','资料不足时可以给什么？','When info is incomplete you may give…',[['有条件的参考价，写清假设','A conditional indicative price with assumptions'],['最终报价','A final quote'],['什么都不给','Nothing']],'正式报价前补齐。','Slide 29.');

/* ===== O 订单·生产·包装 (22) ===== */
Q('O','PO写120条、旧图纸V01，报价是150条V02，怎么办？','PO 120 / V01 vs quote 150 / V02?',[['暂停受影响部分，列差异请客户确认或改PO','Pause, list gaps, ask to confirm or revise'],['按PO生产','Follow PO'],['按报价生产不说','Follow quote silently']],'不能挑对自己方便的一版执行。','Slide 45.');
Q('O','订单评审的四类核对？','Four review areas?',[['商业、技术、交付、付款','Commercial, technical, delivery, payment'],['颜色、尺寸、重量、价格','Colour, size, weight, price'],['老板、员工、客户、物流','People']],'输出：通过/附条件通过/待确认。','Slide 46.');
Q('O','“长度要一致”翻译成内部要求是？','“Consistent length” internally means…',[['按D01 V02的尺寸、公差及测量方法','Per drawing tolerances & method'],['差不多就行','Roughly'],['全部一样颜色','Same colour']],'交接单直接引用文件版本。','Slide 47.');
Q('O','“邮件已发”等于对方已接单执行吗？','Is “email sent” the same as accepted?',[['不等于，要对方确认接收','No, receiver must confirm'],['等于','Yes'],['看情况','Sometimes']],'交接人确认接收并约定完成时间。','Slide 48.');
Q('O','生产中客户要换纸套S02→S03，第一步？','Mid-production sleeve change S02→S03?',[['圈定影响范围：旧纸套、已包装数量、印刷周期','Scope impact first'],['直接换','Just change'],['拒绝','Refuse']],'再给可选方案，确认后执行。','Slide 49.');
Q('O','交期拆成哪三个检查节点？','Three lead-time checkpoints?',[['开工前、生产中、发货前','Before start, in production, before dispatch'],['周一、周三、周五','Mon, Wed, Fri'],['早中晚','Morning, noon, night']],'只报可验证的进度。','Slide 50.');
Q('O','预计延误的邮件要包含？','A delay email contains…',[['事实、影响、方案、下次更新时间','Facts, impact, options, next update time'],['道歉就够','Apology only'],['不通知','Nothing']],'“明天”写成具体日期。','Slide 51.');
Q('O','案例装箱：每箱多少条？','Pcs per carton in the case?',['25','50','20'],'25条/箱，6箱。','Slide 53.');
Q('O','案例纸箱尺寸？','Carton size in the case?',['650×370×260 mm','600×400×300 mm','500×500×500 mm'],'教学实测。','Slide 55.');
Q('O','案例每箱净重/毛重？','Carton N.W./G.W.?',['7.00 / 8.00 kg','8 / 9 kg','5 / 6 kg'],'单条0.28kg×25=7kg，+1kg包装。','Slide 59.');
Q('O','150条全批毛重？','Total G.W. for 150 pcs?',['48 kg','42 kg','76 kg'],'8kg × 6箱 = 48kg；净重42kg。','Slide 59.');
Q('O','有统一适用所有仓库的单箱限重吗？','Is there a universal carton weight limit?',[['没有，按客户/仓库/运输书面要求','No; follow written requirements'],['有，25kg','Yes, 25 kg'],['有，50kg','Yes, 50 kg']],'不要把经验数字当批准条件。','Slide 55.');
Q('O','未经确认就混箱可能导致？','Unapproved mixed cartons may cause…',[['收货端拒收或重新贴标费用','Rejection or relabel fees'],['更便宜','Savings'],['更快到货','Faster']],'先获准再混箱。','Slide 56.');
Q('O','仓库条码/SSCC 怎么生成？','Warehouse barcode / SSCC…',[['按客户/仓库指定规则生成','Per the customer’s rules'],['自己编号','Make one up'],['不需要','Not needed']],'课堂内部编号不冒充正式标准编码。','Slide 57.');
Q('O','打托后（案例）总毛重？','Palletised G.W. in the case?',['76 kg','48 kg','100 kg'],'箱货48+托盘25+保护材料3。','Slide 63.');
Q('O','打托后外廓与体积？','Pallet dims & volume?',['1200×800×680 mm，0.6528 m³','1000×1000×1000，1 m³','650×370×260，0.0625 m³'],'加托后不能继续用原六箱数据订舱。','Slide 60/63.');
Q('O','HT 标识代表？','HT mark means…',[['热处理','Heat treated'],['熏蒸','Fumigated'],['高温运输','High temp transport']],'HT不等于熏蒸。','Slide 61.');
Q('O','全部为胶合板等加工木材的包装，ISPM15？','All processed-wood packaging and ISPM15?',[['可豁免','Exempt'],['必须熏蒸','Must fumigate'],['禁止出口','Banned']],'“胶合板面板+实木墩块”要继续判断。','Slide 61/62.');
Q('O','贵重货物（培训Q&A）一般？','High-value goods usually…',[['基本都要打托','Get palletised'],['散箱发','Loose cartons'],['空运','Air freight']],'不到半托的少，会散箱。','Q&A.');
Q('O','缠绕膜能当万能防水层吗？','Is stretch wrap a waterproof layer?',[['不能','No'],['能','Yes'],['缠三层就能','Three layers yes']],'防潮按路线与材料设计。','Slide 64.');
Q('O','加盖板就等于能叠托吗？','Top cap means stackable?',[['不等于，需另确认','No, confirm separately'],['等于','Yes'],['看颜色','Colour']],'培训第64页。','Slide 64.');
Q('O','四海相对很多工厂的服务优势？','A service edge vs many factories?',[['每批生产与验货照片/视频','Batch production & inspection photos/videos'],['不验货','No QC'],['只接大单','Big orders only']],'客户看了更放心。','Q&A.');

/* ===== T 贸易术语 (25) ===== */
Q('T','Incoterms® 2020 一共有几个术语？','How many Incoterms® 2020 rules?',['11','6','13'],'7个适用任何运输方式 + 4个仅海运/内河。','11 rules.');
Q('T','以下哪个只能用于海运/内河？','Sea/inland waterway only?',['FOB','FCA','DAP'],'仅海运：FAS、FOB、CFR、CIF。','Sea-only four.');
Q('T','EXW 卖方义务？','Seller’s duty under EXW?',[['在自己工厂把货备好交买方处置，不装车','Goods ready at premises, not loaded'],['装船','Load on vessel'],['送到客户门口','Deliver to door']],'卖方义务最小；出口清关由买方负责。','EXW.');
Q('T','EXW 下谁负责出口清关？','Export clearance under EXW?',[['买方','Buyer'],['卖方','Seller'],['承运人','Carrier']],'外国买方往往难在中国报关，常改用FCA。','EXW pitfall.');
Q('T','EXW 风险何时转移？','EXW risk passes…',[['货在卖方处交由买方处置时','When placed at buyer’s disposal at seller’s premises'],['装船时','On board'],['到港时','At destination']],'最早转移的术语。','EXW.');
Q('T','FCA 卖方工厂交货时，谁装车？','FCA at seller’s premises: who loads?',[['卖方','Seller'],['买方','Buyer'],['海关','Customs']],'卖方装上买方安排的车辆，并办出口清关。','FCA.');
Q('T','FCA 可用于哪些运输方式？','FCA works for…',[['任何运输方式','Any mode'],['仅海运','Sea only'],['仅空运','Air only']],'集装箱货常比FOB更合适。','FCA.');
Q('T','FCA 下谁办出口清关？','Export clearance under FCA?',[['卖方','Seller'],['买方','Buyer'],['无需','None']],'培训第66页。','Slide 66.');
Q('T','FOB 风险何时转移？','FOB risk passes…',[['在装运港货物装上船时','On board at port of shipment'],['到目的港','At destination'],['出工厂','At factory gate']],'常见误读：以为到港才转。','Slide 65.');
Q('T','FOB 后面写的地点是？','The place after FOB is…',[['装运港，如 FOB Ningbo','Port of shipment, e.g. FOB Ningbo'],['目的港','Destination port'],['客户仓库','Buyer warehouse']],'写完整术语、准确地点和版本。','Slide 65.');
Q('T','FOB 下主运费谁付？','Main freight under FOB?',[['买方','Buyer'],['卖方','Seller'],['平分','Split']],'卖方负责到装船。','FOB.');
Q('T','CIF 中 “I” 代表？','The “I” in CIF?',[['保险','Insurance'],['进口','Import'],['检验','Inspection']],'Cost, Insurance and Freight。','CIF.');
Q('T','CIF 风险何时转移？','CIF risk passes…',[['装运港装上船时','On board at loading port'],['到目的港','At destination port'],['客户收货','On receipt']],'费用到目的港，风险在起运港转。','Slide 65.');
Q('T','CIF 后面写的地点是？','Place after CIF is…',[['目的港，如 CIF Los Angeles','Destination port'],['装运港','Loading port'],['工厂','Factory']],'卖方付到目的港的运费和保险。','CIF.');
Q('T','CIF 下卖方最低投保标准（2020）？','CIF minimum insurance (2020)?',[['ICC (C) 条款，至少货值110%','ICC (C), at least 110%'],['ICC (A)','ICC (A)'],['不用保','None']],'CIP 是 ICC (A)。','Incoterms 2020.');
Q('T','DAP 卖方交货点？','DAP delivery point?',[['指定目的地，在运输工具上待卸货','Named place, ready for unloading'],['装运港船上','On board'],['卖方工厂','Seller premises']],'买方负责卸货。','Slide 66.');
Q('T','DAP 下谁办进口清关和交税？','DAP import clearance & duties?',[['买方','Buyer'],['卖方','Seller'],['承运人','Carrier']],'培训第66页。','Slide 66.');
Q('T','DDP 下谁承担进口税费？','DDP import duties?',[['卖方','Seller'],['买方','Buyer'],['平摊','Split']],'卖方义务最大，先确认当地能否实际履行。','Slide 66.');
Q('T','DDP 的主要风险？','Main DDP risk for us?',[['要在进口国清关交税，可能做不到或算不准','Must clear & pay import taxes abroad'],['货太轻','Too light'],['没有风险','None']],'很少用，四海以FOB/EXW为主。','Q&A.');
Q('T','四海最常用的贸易术语（培训Q&A）？','Sihai’s usual terms?',[['FOB 和 EXW','FOB and EXW'],['DDP','DDP'],['DAP','DAP']],'小客户没货代时才可能代办。','Q&A.');
Q('T','集装箱货在码头交给承运人时，FOB还是FCA更合适？','Container handed to carrier at terminal?',[['常应评估FCA','Usually FCA'],['一定FOB','Always FOB'],['EXW','EXW']],'避免照抄FOB。','Slide 66.');
Q('T','哪个术语卖方义务最小？','Least seller obligation?',['EXW','FCA','DDP'],'EXW < FCA < FOB < CIF < DAP < DDP（大致）。','Ladder.');
Q('T','哪个术语卖方义务最大？','Most seller obligation?',['DDP','DAP','CIF'],'含进口清关和关税。','DDP.');
Q('T','报价写法最规范的是？','Best way to write the term?',['FOB Ningbo Incoterms® 2020','FOB','FOB China'],'术语 + 准确地点 + 版本。','Slide 65.');
Q('T','DAP 和 DDP 的唯一大区别？','Key DAP vs DDP difference?',[['谁办进口清关、付进口税','Who clears import & pays duties'],['运输方式','Mode'],['包装','Packing']],'DAP买方，DDP卖方。','Slide 66.');

/* ===== S 运输·单证·收款 (14) ===== */
Q('S','停机急补少量货，优先询？','Urgent small replenishment: quote first…',[['快递/空运','Express / air'],['整箱海运','FCL'],['铁路','Rail']],'核实可用时间与门到门总费用。','Slide 68.');
Q('S','小批非紧急补货？','Small, non-urgent?',[['海运拼箱 LCL','LCL'],['空运','Air'],['包机','Charter']],'问两端最低收费。','Slide 67.');
Q('S','体积重系数6000时，6箱650×370×260的体积重？','Vol. weight at ÷6000?',['62.53 kg','75.04 kg','48 kg'],'650×370×260×6÷6,000,000。','Slide 70.');
Q('S','系数5000时体积重？','At ÷5000?',['75.036 kg','62.53 kg','48 kg'],'系数越小，体积重越大。','Slide 70.');
Q('S','“空派、海派、卡派”可以直接下单吗？','Can you book on “空派/海派” labels alone?',[['不能，要书面服务清单','No: get a written scope'],['可以','Yes'],['口头就行','Verbal is fine']],'门到门、到仓、包税都要展开责任和费用。','Slide 69.');
Q('S','“到门”就等于有人卸货入库吗？','Does “to door” include unloading?',[['不等于，要确认预约、设备、责任','No: confirm booking, equipment, who unloads'],['等于','Yes'],['看司机','Depends on driver']],'尾板也不能替代仓库收货能力。','Slide 72.');
Q('S','商业发票（CI）主要说明？','The CI shows…',[['买卖双方、商品、交易金额','Parties, goods, value'],['每箱数量和毛重','Per-carton weights'],['船名','Vessel']],'名称、型号、数量、单价、总额、币种、条款。','Slide 73.');
Q('S','装箱单（PL）主要说明？','The PL shows…',[['货物怎样包装：箱号、每箱数量、净毛重、箱规','How goods are packed'],['付款条件','Payment'],['保险','Insurance']],'培训第73页。','Slide 73.');
Q('S','客户改成每箱最多20条，150条怎么装？','Max 20 per carton for 150 pcs?',[['7箱×20 + 1箱×10','7×20 + 1×10'],['6箱×25','6×25'],['8箱×20','8×20']],'同步更新PL、箱贴、订舱资料。','Slide 74.');
Q('S','HS编码国际统一到几位？','HS is harmonised to how many digits?',['6','10','4'],'各国再细分。','Slide 75.');
Q('S','案例付款方式？','Payment in the case?',[['30%订金，70%发货前付清','30% deposit, 70% before shipment'],['100%到港后','100% after arrival'],['月结90天','90 days']],'85.95 + 200.55 = 286.50。','Slide 37.');
Q('S','银行手续费承担方应该？','Bank charges should be…',[['在报价中约定','Agreed in the quote'],['默认客户付','Customer by default'],['不提','Not mentioned']],'培训第37页。','Slide 37.');
Q('S','从客户要货日倒排时，要区分？','When scheduling back from the need date, separate…',[['出厂、开船、到货','Ex-works, sailing, arrival'],['早上和晚上','AM and PM'],['工作日和周末','Weekdays']],'预计到达不写成保证。','Slide 71.');
Q('S','货代报价至少核对？','Check on a forwarder quote…',[['计费重量/体积、含哪些费用、有效期、时效、附加费、责任边界','Chargeable weight, inclusions, validity, transit, surcharges, liability'],['只看总价','Total only'],['只看公司名','Name only']],'培训第71页。','Slide 71.');

/* ===== F 售后与复购 (14) ===== */
Q('F','发货后到货反馈要问？','After delivery ask about…',[['箱数、外观、短少、破损','Cartons, condition, shortage, damage'],['天气','Weather'],['下一单价格','Next price']],'到货、验收、付款是不同状态。','Slide 76.');
Q('F','客户说“整批不好”，第一步？','“Whole batch is bad.” First?',[['安抚，并定位订单批次、数量、证据、使用条件','Acknowledge; locate PO, batch, qty, evidence, conditions'],['全额退款','Refund all'],['说是安装问题','Blame installation']],'原因未查明前不预设。','Slide 77.');
Q('F','客诉时能提前承诺补货/退款吗？','Promise replacement/refund early?',[['不能，依据证据、责任和授权','No: evidence, responsibility, approval'],['能','Yes'],['小金额能','Small amounts yes']],'培训第78页及录音。','Slide 78.');
Q('F','排查皮带损坏可能的使用原因？','Possible usage causes of failure?',[['张紧过度/过松、毛刺、安装错误、运行时间过长','Over/under-tension, burrs, installation, overuse'],['颜色','Colour'],['包装好看','Pretty box']],'录音：设备、安装、张紧、运行时间。','Recording.');
Q('F','客诉关闭四步？','Four steps to close a complaint?',[['控制影响→查明原因→落实方案→验证关闭','Contain → cause → fix → verify'],['道歉→补货→结束','Apologise → resend → done'],['等客户忘记','Wait']],'客户确认效果+内部验证改进。','Slide 79.');
Q('F','客诉只发出补货就算关闭吗？','Is resending goods enough to close?',[['不算，要验证效果','No, verify effectiveness'],['算','Yes'],['看客户','Depends']],'客诉关闭要验证效果。','Slide 79.');
Q('F','客诉首次回复要给？','First complaint reply gives…',[['受理、需要的证据、下次更新时间','Acknowledge, evidence needed, next update time'],['结论','A verdict'],['赔偿金额','Compensation']],'调查未完成也要按约更新。','Slide 78.');
Q('F','复购：客户月销量怎么得到？','Reorders: their monthly sales…',[['问客户，不自己猜','Ask, don’t guess'],['自己猜','Guess'],['看网站','Check website']],'When do you usually review replenishment?','Slide 81.');
Q('F','案例库存位置（现货90含占用30，在途60）？','Stock position (90 on hand incl. 30 reserved, 60 in transit)?',['120','150','180'],'90 + 60 − 30 = 120。','Slide 82.');
Q('F','周销30、前置4周+缓冲1周，补货触发点？','Weekly 30, lead 4 + buffer 1: reorder point?',['150','120','240'],'30 × 5 = 150。','Slide 82.');
Q('F','目标覆盖8周，初步补货量（位置120）？','Target 8 weeks, position 120: order?',['120','240','150'],'30×8=240；240−120=120，再核MOQ和倍数。','Slide 82.');
Q('F','客户同时改数量、标签、交期，怎么办？','Qty, label and date change at once?',[['拆开三个变更评估，给一个整体方案','Assess separately, reply with one plan'],['逐个答应','Agree one by one'],['全部拒绝','Refuse all']],'不能分别答应后才发现无法同时满足。','Slide 84.');
Q('F','订单闭环的标准？','When is an order closed?',[['货到、款齐、资料归档、售后验证、记下次补货日','Delivered, paid, archived, verified, reorder date set'],['货发出','Shipped'],['收订金','Deposit']],'有未到账、未关客诉、未落实承诺记为未关闭。','Slide 85.');
Q('F','每周复盘看什么？','Weekly review covers…',[['3个停滞机会 + 3个在执行订单 + 逾期款、客诉、复购','3 stalled deals, 3 live orders, overdue, complaints, reorders'],['发了多少邮件','Emails sent'],['同事迟到','Lateness']],'培训第87页。','Slide 87.');

window.SH.BANK=B;
})();
