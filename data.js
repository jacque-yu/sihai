/* Content data for the Sihai sales desk. Bilingual pairs are [zh, en]. */
window.SH = {};

/* ---------- local files (inside the 四海皮带 folder) ---------- */
SH.FILES = {
  manual: ['CATALOG/四海/浙江四海割草机皮带及配件手册.pdf', '四海割草机皮带及配件手册（6页）', 'Sihai mower belt & accessories manual (6 p.)', 'man'],
  xref: ['CATALOG/四海/SIHAI Mower Belt Cross Reference.pdf', '割草机皮带OEM对照表（229页）', 'Mower belt cross reference (229 p.)'],
  rib: ['CATALOG/四海/SIHAI RIBBED BELT CATALOG.pdf', '多楔带技术手册（28页）', 'Ribbed belt technical manual (28 p.)', 'rib'],
  ganco: ['CATALOG/GANCO/GANCO CATALOG全系列图册.pdf', 'GANCO全系列图册（6页）', 'GANCO full catalogue (6 p.)', 'gan'],
  blade: ['CATALOG/GANCO/GANCO Mower Blade Cross Reference 割草机刀片（配件）.pdf', 'GANCO刀片对照表', 'GANCO mower blade cross reference'],
  pto: ['CATALOG/GANCO/GANCO PTO Clutch Cross Reference PTO离合器（配件）.pdf', 'GANCO PTO离合器对照表', 'GANCO PTO clutch cross reference'],
  tire: ['CATALOG/GANCO/GANCO Tires & Wheels CATALOG 轮胎（配件）.pdf', 'GANCO轮胎目录', 'GANCO tires & wheels catalogue'],
  trimmer: ['CATALOG/GANCO/GANCO Trimmer Heads and Line Guide 履带（配件）.pdf', 'GANCO打草头目录（文件名写“履带”，实为打草头）', 'GANCO trimmer heads (file name says “履带”)'],
  mind: ['Product - 思维导图 (2).pdf', '产品思维导图', 'Product mind map'],
  id: ['割草机皮带识别.docx', '割草机皮带识别方法', 'How to identify mower belts'],
  ppt: ['外贸业务全流程实战.pptx', '外贸业务全流程实战（88页PPT）', 'Export sales end to end (88 slides)'],
  mold: ['模具表(1).xlsx', '模具表（起订量/每模数量）', 'Mould table (MOQ / per mould)'],
  cert: ['证书.rar', '证书合集（ISO、浙江制造、RoHS、REACH、RMA）', 'Certificates bundle'],
  rec: ['（项目文件）培训视频/meeting_01_自动转写.txt', '培训录音转写', 'Training recording transcript'],
};

/* ---------- belt families: cross-section key + memory hooks ---------- */
SH.BELTS = [
  { k: 'wrap', svg: 'wrap', img: 'wrap-belt', z: '包布三角带（干布带）', e: 'Wrapped V-belt (dry cover)', star: 1,
    hook: ['穿了“外衣”的V带', 'A V-belt wearing a jacket'],
    look: ['整根被布包住，表面是布纹，颜色多（蓝绿白红紫灰）', 'Fully covered in fabric; coloured cover'],
    why: ['包布耐磨、允许打滑 → 割草机用张紧轮“离合”，最适合', 'Cover resists wear and tolerates slip → ideal for idler-clutched mower drives'],
    sihai: '3L · 4L · 5L · HA · HB · AA · BB', use: ['割草机刀盘带、行走带（四海主线）', 'Mower deck & drive belts (main line)'] },
  { k: 'raw', svg: 'raw', img: 'rawedge', z: '切边无齿带', e: 'Raw edge plain (laminated)',
    hook: ['“脱了外衣”的V带：两侧露胶', 'Jacket off: bare rubber sides'],
    look: ['两侧切开露出橡胶，只有顶/底有布', 'Cut sides show rubber; fabric only top/bottom'],
    why: ['侧面摩擦力大、传动效率高，但不耐长期打滑', 'More grip and efficiency, less slip-tolerant'],
    sihai: 'A-R · B-R', use: ['行走、变速传动', 'Drive and variable-speed duties'] },
  { k: 'cog', svg: 'cog', img: 'cogged', z: '齿形切边带', e: 'Raw edge cogged',
    hook: ['底下长了“牙”，所以特别好弯', 'Teeth underneath = bends easily'],
    look: ['切边 + 底部一排齿', 'Raw edge + cogs on the underside'],
    why: ['齿让皮带更柔软、散热好，适合小直径带轮', 'Cogs add flexibility and cooling for small pulleys'],
    sihai: 'AX · BX', use: ['小轮径、高转速位置', 'Small pulleys, higher speeds'] },
  { k: 'band', svg: 'band', z: '联组带', e: 'Banded V-belt',
    hook: ['几根V带“手拉手”连在一起', 'Several V-belts holding hands'],
    look: ['顶部有一层带把多根连成一片', 'A top tie-band joins several belts'],
    why: ['防止单根翻转、跳槽，受冲击更稳', 'Stops individual belts turning over or jumping'],
    sihai: 'HA · HB（联组）', use: ['冲击大、多槽轮的传动', 'Shock-loaded multi-groove drives'] },
  { k: 'hex', svg: 'hex', z: '双面带 / 六角带', e: 'Double V / hexagonal',
    hook: ['截面像六角形，正反两面都能干活', 'Hexagon section: works on both faces'],
    look: ['上下都是V形', 'V-shape top and bottom'],
    why: ['蛇形绕法时，带轮在皮带两面 → 刀盘里让刀片反向转', 'Serpentine layouts drive pulleys on both faces'],
    sihai: 'AA · BB', use: ['蛇形绕法的刀盘', 'Serpentine deck drives'] },
  { k: 'rib', svg: 'rib', img: 'ribbed', z: '多楔带', e: 'Poly V / ribbed belt',
    hook: ['“扁平带 + 一排小V”', 'Flat belt with a row of mini V’s'],
    look: ['又薄又宽，底部多条小楔', 'Thin and wide with many small ribs'],
    why: ['像平带一样柔软，又有V带的传动力；小轮、大速比', 'Flat-belt flexibility with V-belt grip; small pulleys'],
    sihai: 'PH · PJ · PK · PL · PM', use: ['家电、压缩机、工具、农机', 'Appliances, compressors, tools, farm'] },
  { k: 'tim', svg: 'tim', img: 'timing', z: '同步带', e: 'Timing belt',
    hook: ['带齿“咬合”齿轮，绝不打滑', 'Teeth mesh with the pulley: no slip'],
    look: ['方齿或圆弧齿，等距排列', 'Evenly spaced square or round teeth'],
    why: ['靠啮合传动，速比精准、同步', 'Positive drive, exact timing'],
    sihai: '3M · 5M · 8M · 14M · RPP8M（GANCO）', use: ['需要精准同步的传动', 'Where exact timing matters'] },
];

/* ---------- wrapped belt layers ---------- */
SH.LAYERS = [
  ['离合包布', 'Clutching cover', '最外层的布，专为“离合打滑”设计，耐磨；四海接头强化包覆，减少开裂。', 'Outer fabric built for clutching slip; reinforced joint reduces cracking.'],
  ['芳纶线绳', 'Aramid (Kevlar) cord', '皮带的“骨头”，承受拉力，伸长很小，长度稳定，抗冲击。', 'The belt’s skeleton: carries tension, barely stretches, resists shock.'],
  ['氯丁胶 CR', 'Chloroprene rubber (CR)', '主体胶料，四海自研配方，抗疲劳，适合高负载和强振动。', 'Body compound, in-house formula, fatigue-resistant under load and vibration.'],
  ['芳纶短纤维', 'Aramid short fibre', '加在底胶里，增强横向刚性，让载荷分布均匀，不易变形。', 'Mixed into the base rubber for lateral stiffness and even load.'],
];

/* ---------- product map (clickable) ---------- */
SH.MAP = [
  { k: 'pt', z: '传动带', e: 'Power transmission', kids: [
    { k: 'v', z: '三角带', e: 'V-belt', d: ['最常见的V形截面皮带，靠两侧楔入带轮槽摩擦传动。', 'The classic V section; grips by wedging into the groove.'], kids: [
      { k: 'wrap', z: '★ 包布三角带', e: 'Wrapped V-belt', img: 'wrap-belt', belt: 'wrap', d: ['四海主线：割草机皮带。3L/4L/5L/HA/HB/AA/BB。', 'Sihai main line: mower belts.'] },
      { k: 'raw', z: '切边三角带', e: 'Raw edge V-belt', img: 'rawedge', belt: 'raw', d: ['分齿形（AX/BX）和切边无齿（A-R/B-R）。', 'Cogged (AX/BX) and plain (A-R/B-R).'] },
      { k: 'cog', z: '齿形带', e: 'Cogged belt', img: 'cogged', belt: 'cog', d: ['切边+底部齿，小轮径友好。', 'Raw edge with cogs; small pulleys.'] } ] },
    { k: 'band', z: '联组带', e: 'Banded V-belt', belt: 'band', d: ['包布联组 / 切边联组。', 'Wrapped or raw-edge banded.'] },
    { k: 'rib', z: '多楔带', e: 'Poly V-belt', img: 'ribbed', belt: 'rib', d: ['PH/PJ/PK/PL/PM 五种楔距。', 'Five rib pitches PH–PM.'] },
    { k: 'tim', z: '同步带', e: 'Timing belt', img: 'timing', belt: 'tim', d: ['橡胶同步带、PU同步带（开口/环形）、特殊同步带（加胶、碳纤维、饼干机）。', 'Rubber, PU (open/endless), special.'] },
    { k: 'conv', z: '输送带', e: 'Conveyor belts', d: ['重型：挡边、耐热、耐油、糙面、EP、钢丝、环形、耐寒、人字、耐酸碱。轻型：PVC、PU、食品级、硅胶、跑带、导条/挡板/皮带扣、接头机。', 'Heavy-duty and light-duty families plus accessories.'] },
    { k: 'oth', z: '其他皮带与带轮', e: 'Other belts & pulleys', d: ['圆带、广角带、Linked V-Belt；V带轮、同步带轮、割草机皮带轮；输送带托辊。', 'Round, wide-angle, linked V-belts; pulleys; rollers.'] } ] },
  { k: 'acc', z: '割草机配件', e: 'Mower accessories', kids: [
    { k: 'deck', z: '刀盘配件', e: 'Deck parts', img: 'deck', d: ['刀盘套件包：刀片 + 主轴总成 + 皮带 + 惰轮 + 皮带轮。下方爆炸图可以看清它们怎么装在一起。', 'Deck kit: blades, spindles, belt, idlers, pulleys. See the exploded view below.'], kids: [
      { k: 'blade', z: '刀片', e: 'Blade', img: 'blade', d: ['40MnB硼钢，HRC 48–52，CNC磨刃25–30°，动平衡，粉末喷涂。高升力/碎草/标准。', '40MnB, HRC 48–52, CNC edge 25–30°, balanced, powder coated.'] },
      { k: 'spindle', z: '主轴总成', e: 'Spindle assembly', img: 'spindle', d: ['固定刀片并高速旋转，内有轴承；上面装皮带轮，下面装刀片。', 'Spins the blade; pulley on top, blade below.'] },
      { k: 'pulley', z: '皮带轮 / 惰轮', e: 'Pulley / idler', img: 'pulley', d: ['驱动轮传动力；惰轮（张紧轮）压住皮带，决定松紧和“离合”。', 'Drive pulleys transmit power; idlers set tension and clutch.'] } ] },
    { k: 'pto', z: 'PTO电磁离合器', e: 'PTO electric clutch', img: 'pto', d: ['通电吸合，把发动机动力接到刀盘皮带（PTO=动力输出）。', 'Engages electrically to drive the deck belt.'] },
    { k: 'trim', z: '打草头 / 打草绳', e: 'Trimmer head & line', img: 'a-trimmer', d: ['割灌/打草机用。', 'For string trimmers.'] },
    { k: 'tire', z: '轮胎 / 前后轮', e: 'Tires & wheels', img: 'a-tire', d: ['割草机轮胎，见GANCO轮胎目录。', 'See GANCO tire catalogue.'] },
    { k: 'eng', z: '发动机件', e: 'Engine parts', img: 'a-coil', d: ['化油器、火花塞、点火线圈、燃油泵、空滤/燃油滤/机油滤、启动电机、启动绳。', 'Carburettor, plugs, coils, pumps, filters, starters.'] },
    { k: 'cab', z: '拉线', e: 'Cables', img: 'a-cable', d: ['离合、刹车、油门、熄火拉线。', 'Clutch, brake, throttle, stop cables.'] },
    { k: 'misc', z: '其他配件与工具', e: 'Other parts & tools', img: 'a-sharpener', d: ['锯链、导板、机器人刀片、刀片平衡器、磨刀器、集草袋、防尘罩、点火钥匙、吹雪机滑靴。', 'Saw chain, robot blades, balancers, sharpeners, catchers, covers, keys, skid shoes.'] } ] },
];

SH.ACC = [['a-balancer','刀片平衡器','Blade balancer'],['pulley','皮带轮','Mower pulley'],['a-tractorcover','整机罩','Tractor cover'],['a-airfilter','空气滤清器','Air filter'],['spindle','主轴','Spindle'],['a-trimmer','打草绳/打草头','Trimmer line & head'],['pto','PTO离合器','PTO clutch'],['a-cable','控制拉线','Control cable'],['a-sawchain','锯链','Saw chain'],['a-starterrope','启动绳','Starter rope'],['a-skidshoe','吹雪机滑靴','Skid shoe set'],['a-startmotor','启动电机','Start motor'],['a-sparkplug','火花塞','Spark plug'],['a-tire','轮胎','Mower tire'],['a-keys','点火钥匙','Ignition keys'],['a-fuelline','油管','Fuel line'],['a-sharpener','磨刀器','Blade sharpener'],['a-robotblade','机器人刀片','Robot mower blade'],['a-catcher','集草袋','Grass catcher'],['a-coil','点火线圈','Ignition coil'],['a-fuelpump','燃油泵','Fuel pump']];

/* ---------- exploded mower deck hotspots ---------- */
SH.PARTS = {
  pto: ['PTO电磁离合器 + 发动机皮带轮', 'PTO clutch + engine pulley', 'pto', '发动机曲轴向下伸出，PTO通电吸合后带动刀盘皮带。坏了刀片就不转。', 'On the crankshaft; when energised it drives the deck belt.'],
  belt: ['刀盘皮带（Deck belt）', 'Deck belt', 'wrap-belt', '从PTO绕到每个主轴皮带轮，再经过惰轮。四海的包布带就用在这里；蛇形绕法会用到AA/BB双面带。', 'Runs from the PTO round each spindle pulley via idlers. Wrapped belts live here; serpentine routes may use AA/BB.'],
  idler: ['惰轮 / 张紧轮', 'Idler / tensioner', 'pulley', '压住皮带保持张力，也负责“离合”。皮带打滑、跳槽，常先查它。', 'Keeps tension and does the clutching. Check it first for slip or jumping.'],
  spul: ['主轴皮带轮', 'Spindle pulley', 'pulley', '装在主轴顶部，被皮带带着转。', 'Sits on top of the spindle; driven by the belt.'],
  spin: ['主轴总成', 'Spindle assembly', 'spindle', '穿过刀盘，里面有轴承；上接皮带轮，下接刀片。', 'Passes through the deck with bearings; pulley above, blade below.'],
  deck: ['刀盘壳体', 'Deck shell', 'deck', '整个切割系统的外壳；套件包按刀盘尺寸（如42″/48″/54″）配。', 'The housing; kits are matched by deck width.'],
  blade: ['刀片', 'Blade', 'blade', '用中心孔（星形、蝴蝶、圆形等）对准主轴；40MnB硼钢。', 'Centre hole (star, bow-tie, round…) fits the spindle; 40MnB steel.'],
  bolt: ['刀片螺栓', 'Blade bolt', 'blade-holes', '把刀片固定在主轴下端。中心孔形状决定通用性。', 'Holds the blade to the spindle; hole shape decides fitment.'],
  drive: ['行走皮带（Traction belt）', 'Traction / drive belt', 'cogged', '另一条皮带：发动机 → 变速箱，让车走起来。', 'A second belt: engine to transaxle for movement.'],
};

/* ---------- competitors ---------- */
SH.COMP_US = [
  { k: 'pix', n: 'PIX', star: 1, z: '印度PIX Transmissions，总部孟买。美国市场主要竞争对手（PIX North America）。草坪园林线：PIX-LawnMaster®（芳纶线绳、包布，割草机专用）、Enforcer®-XS（重载芳纶反弯包布）、DUO®-XS（双面六角）、X’tra®-ML（切边多层布）。美国零售渠道也能买到，如 MXV4-1000 = 1/2″ × 100″。',
    e: 'India’s PIX Transmissions (Mumbai); sells in the US as PIX North America. Lawn & garden: PIX-LawnMaster® (aramid wrapped), Enforcer®-XS, DUO®-XS hex, X’tra®-ML raw edge. Sold at US retail, e.g. MXV4-1000 = 1/2″ × 100″.',
    src: [['PIX lawn & garden belts', 'https://www.pixtrans.com/products/lawnmower-belts/lawnmower-belts.php'], ['PIX North America', 'https://www.hvhindustrial.com/brand/pix-north-america']] },
  { k: 'timken', n: 'Timken / Carlisle', star: 1, z: 'Carlisle（卡莱）是美国老牌割草机皮带品牌。Timken（铁姆肯）2015年收购Carlstar的皮带业务，包括Carlisle、Ultimax、Panther等品牌；当时年销售约1.4亿美元，总部密苏里州Springfield，美国2个工厂。现在以“Timken / Carlisle”出现。',
    e: 'Carlisle is a long-standing US mower belt brand. Timken bought Carlstar’s belts business in 2015 (Carlisle, Ultimax, Panther; ~US$140M sales; Springfield, MO; two US plants).',
    src: [['Timken completes acquisition', 'https://news.thomasnet.com/companystory/timken-completes-acquisition-of-belts-business-further-expanding-its-power-transmission-offering-30007836']] },
  { k: 'after', n: 'Oregon · Stens · 8TEN', z: '这些是美国售后配件品牌，在四海对照表“互换号”里大量出现。客户报这些号码时，可以用「OEM查询」直接搜。',
    e: 'US aftermarket parts brands; their numbers fill the “also replaces” column in Sihai’s cross reference. Search them in OEM lookup.', src: [] },
];
SH.COMP_CN = [
  { k: 'sanlux', n: '三力士 SANLUX', z: '三力士股份有限公司，1984年成立，深交所上市（002224）。国内V带大厂。', e: 'Sanlux Co., founded 1984, Shenzhen-listed (002224). Major Chinese V-belt maker.', src: [['CNPP V带品牌榜', 'https://www.cnpp.cn/china/2026/list_6854.html']] },
  { k: 'sanwei', n: '三维 Sanwei', z: '三维控股集团股份有限公司，1990年成立，上交所上市（603033）。', e: 'Sanwei Holding Group, founded 1990, Shanghai-listed (603033).', src: [['CNPP V带品牌榜', 'https://www.cnpp.cn/china/2026/list_6854.html']] },
  { k: 'baihua', n: '百花', z: '公开资料很少，请在下面笔记里补充（产品线、价格带、主要市场）。', e: 'Little public info; add notes below.', src: [] },
  { k: 'hfy', n: '华方园', z: '公开资料很少，请在下面笔记里补充。', e: 'Little public info; add notes below.', src: [] },
];
SH.IMPORT = [['Optibelt 欧皮特','德国','工业带天花板'],['Gates 盖茨','美国','Poly Chain'],['Bando 阪东','日本','农机带天花板'],['Mitsuboshi 三星','日本','工业带走量不错'],['Dayco 岱高','美国','Timing belt kit'],['Megadyne 麦高迪','意大利','同步带出名'],['Continental 马牌','德国','中规中矩'],['Timken / Carlisle','美国','割草机皮带的神'],['PIX','印度','印度战神'],['Fenner','印度','印度战神二号'],['Misuba','泰国','泰国战神'],['Threefive 三五','台湾','老字号'],['Dongil 东一','韩国','']];

/* ---------- lessons for week 1–2 (ids match the learning path) ---------- */
const q = (z, e, o, a, xz, xe) => ({ z, e, o, a, xz, xe });
SH.LESSONS = {
  l1: { goal: ['看懂公司是谁、卖什么、卖给谁', 'Know who Sihai is, what it sells, to whom'], img: ['wrap-structure', 'colors', 'deck'], files: ['manual'], page: 'man',
    pts: [['浙江四海新材料股份有限公司，浙江台州天台，1997年成立；2017年起专注割草机皮带。', 'Founded 1997 in Tiantai, Zhejiang; mower belts since 2017.'], ['手册6页：封面 → 干布带规格 → 卖点与颜色 → 切边带 → 刀盘配件 → 关于我们和适配品牌。', 'Six pages: cover, wrapped specs, selling points & colours, raw edge, deck parts, about us & brands.'], ['海外品牌 GANCO 用于配件和英文目录。', 'GANCO is the export / accessories brand.']],
    quiz: [q('四海从哪一年开始专注割草机皮带？', 'Since when has Sihai focused on mower belts?', ['1997', '2017', '2007'], 1, '1997年成立，2017年起专注。', 'Founded 1997, focused since 2017.'), q('GANCO 是什么？', 'What is GANCO?', [['竞争对手', 'A competitor'], ['四海的海外/配件品牌', 'Sihai’s export / accessories brand'], ['美国经销商', 'A US dealer']], 1, '手册和GANCO目录联系人相同。', 'Same contacts appear in both catalogues.')] },
  l2: { goal: ['能说出产品的两大块和主要分支', 'Name the two big families and their branches'], files: ['mind'], map: 1,
    pts: [['传动带：三角带、联组带、多楔带、同步带、输送带、其他带与带轮。', 'Belts: V, banded, poly V, timing, conveyor, others & pulleys.'], ['割草机配件：刀盘件、皮带、PTO离合器、打草头、发动机件、拉线、轮胎、工具。', 'Mower parts: deck, belts, PTO, trimmer, engine, cables, tires, tools.'], ['点开「产品知识」上方的可点击产品地图，每个节点都有图和说明。', 'Use the clickable product map on the Products tab.']],
    quiz: [q('包布三角带属于哪一类？', 'Wrapped V-belt sits under…', [['三角带', 'V-belt'], ['同步带', 'Timing belt'], ['输送带', 'Conveyor']], 0, '三角带 → 包布三角带 / 切边三角带。', 'V-belt → wrapped / raw edge.'), q('PTO离合器属于？', 'PTO clutch belongs to…', [['传动带', 'Belts'], ['割草机配件', 'Mower accessories']], 1, '', '')] },
  l3: { goal: ['记住业务重点，知道推什么', 'Know what to push first'],
    pts: [['主线：包布带（干布带），也就是割草机皮带。', 'Main line: wrapped (dry cover) belts = mower belts.'], ['核心：标准带（经典三角带、窄V带等工业标准件）。', 'Core: standard belts.'], ['增长：配件（刀片、主轴、皮带轮、PTO等）。客户买了皮带，就顺带推刀盘套件。', 'Growth: accessories; cross-sell deck kits with belts.']],
    quiz: [q('客户已经买我们的割草机皮带，下一步最自然的增长是推？', 'Customer buys our mower belts. Most natural next push?', [['输送带', 'Conveyor belts'], ['刀盘配件/套件', 'Deck parts / kits'], ['同步带', 'Timing belts']], 1, '配件是增长线，和皮带同一个使用场景。', 'Accessories share the same application.')] },
  l4: { goal: ['能讲清包布带为什么耐用', 'Explain why the wrapped belt lasts'], img: ['wrap-structure'], layers: 1, files: ['manual'], page: 'man-2',
    pts: [['四层：离合包布 → 芳纶线绳 → 氯丁胶 → 芳纶纤维。', 'Four layers: clutch cover → aramid cord → CR → aramid fibre.'], ['记忆：“衣服、骨头、肉、筋” —— 包布是衣服，线绳是骨头，氯丁胶是肉，纤维是筋。', 'Memory: jacket, bones, flesh, sinew.']],
    quiz: [q('哪一层承受拉力、决定长度稳定？', 'Which layer carries tension and keeps length stable?', [['离合包布', 'Cover'], ['芳纶线绳', 'Aramid cord'], ['氯丁胶', 'CR rubber']], 1, '线绳是“骨头”。', 'The cord is the skeleton.'), q('包布的主要作用？', 'Main job of the cover?', [['耐磨、耐离合打滑', 'Wear and clutch-slip resistance'], ['增加重量', 'Add weight'], ['导电', 'Conduct electricity']], 0, '', '')] },
  l5: { goal: ['记住包布带主要型号规格', 'Know the wrapped belt sections'], files: ['manual'], page: 'man-2',
    pts: [['3L 顶宽9.7、4L 12.7、5L 16.7 mm（目录值）。英寸约 3/8″、1/2″、5/8″。', '3L 9.7, 4L 12.7, 5L 16.7 mm ≈ 3/8″, 1/2″, 5/8″.'], ['HA/HB 是联组；AA/BB 是双面（六角）。', 'HA/HB banded; AA/BB double (hex).'], ['口诀：“3-4-5，八分之三、二分之一、八分之五”。', 'Rhyme: 3-4-5 → 3/8, 1/2, 5/8.']],
    quiz: [q('4L 的顶宽约是？', '4L top width?', ['3/8″', '1/2″', '5/8″'], 1, '', ''), q('AA/BB 是什么带？', 'AA/BB are…', [['双面/六角带', 'Double V / hex'], ['同步带', 'Timing'], ['切边带', 'Raw edge']], 0, '', ''), q('5L 的厚度是？', '5L thickness?', ['7.9 mm', '9.7 mm', '5.6 mm'], 1, '3L 5.6，4L 7.9，5L 9.7。', '3L 5.6, 4L 7.9, 5L 9.7.')] },
  l6: { goal: ['拿到一个OEM号，能自己判断型号和长度', 'Turn an OEM number into section + length'], files: ['id'],
    pts: [['Google搜OEM号，优先点品牌官网，看顶宽和长度。', 'Google the OEM no.; prefer the official site.'], ['官网没有，就看亚马逊权威卖家（如GANCO）。', 'Else check an authoritative Amazon seller like GANCO.'], ['3/8″=3L，1/2″=4L，5/8″=5L。例：1/2″ × 98.25″ = 4L，98.25英寸。', '3/8″=3L, 1/2″=4L, 5/8″=5L. e.g. 1/2″ × 98.25″ = 4L 98.25 in.'], ['行业命名：4L + 长度×10，如 PIX 的 MXV4-1000 = 1/2″ × 100″。', 'Naming: section + length×10, e.g. MXV4-1000 = 1/2″ × 100″.']],
    quiz: [q('5/8″ × 88″ 是哪种？', '5/8″ × 88″ is…', ['3L', '4L', '5L'], 2, '', ''), q('官网查不到时，下一步去哪里查？', 'Not on the official site? Next…', [['直接猜', 'Guess'], ['亚马逊权威卖家', 'Authoritative Amazon seller'], ['问竞争对手', 'Ask a competitor']], 1, '', '')] },
  l7: { goal: ['看懂对照表每一列', 'Read the cross reference'], files: ['xref'],
    pts: [['OEM = 原厂件号；SIZE = 顶宽 × 长度（英寸）；DETAIL = 用途/结构；TYPE = 结构类型。', 'OEM, SIZE (width × length in), DETAIL, TYPE.'], ['TYPE：1 包布，2 切边，3 齿形，4 双面六角，5 联组，6 多楔，– 未标注。', 'TYPE 1 wrapped, 2 raw edge, 3 cogged, 4 double V, 5 banded, 6 ribbed.'], ['下面灰色小字是互换号：其他品牌、Oregon、Stens、8TEN 的对应号。', 'Grey lines list interchange numbers.']],
    quiz: [q('TYPE 2 表示？', 'TYPE 2 means…', [['包布', 'Wrapped'], ['切边', 'Raw edge'], ['多楔', 'Ribbed']], 1, '', ''), q('SIZE “1/2″ X 92.5″” 里 92.5 是？', 'In “1/2″ X 92.5″”, 92.5 is…', [['长度（英寸）', 'Length (in)'], ['顶宽', 'Top width'], ['价格', 'Price']], 0, '', '')] },
  l8: { goal: ['熟练使用OEM查询', 'Get fast at OEM lookup'], lookup: 1,
    pts: [['在「OEM查询」输入号码，可以不管空格和横杠。', 'Type a number in OEM lookup; dashes/spaces ignored.'], ['可以用“型号 + 长度”反查，例如 4L + 92.5。', 'Reverse search by section + length, e.g. 4L + 92.5.'], ['练习号码：754-04060、532144959、M151277、106-5492、1-323344。', 'Practise: 754-04060, 532144959, M151277, 106-5492, 1-323344.']],
    quiz: [q('查到结果后，可以直接告诉客户“完全替代”吗？', 'Can you promise “fully interchangeable” from a lookup?', [['可以', 'Yes'], ['不可以，要确认机型、长度口径和图纸', 'No: confirm model, length reference and drawing']], 1, '查询结果只是线索。', 'A lookup is a lead.')] },
  l9: { goal: ['分清三种长度', 'Tell the three lengths apart'], lenfig: 1,
    pts: [['外周长（Outside）：沿皮带最外面量一圈，最长。', 'Outside length: around the top, longest.'], ['内周长（Inside）：沿最里面量，最短。', 'Inside length: around the bottom, shortest.'], ['节线长（Pitch / Effective）：沿线绳中心量，介于两者之间。', 'Pitch length: along the cord line, in between.'], ['英寸 × 25.4 = 毫米。104″ = 2641.6 mm。', 'in × 25.4 = mm. 104″ = 2641.6 mm.']],
    quiz: [q('三种长度哪个最长？', 'Which is longest?', [['外周长', 'Outside'], ['内周长', 'Inside'], ['节线长', 'Pitch']], 0, '', ''), q('92.5″ 约等于多少mm？', '92.5″ ≈ ? mm', ['2349.5', '2540', '2032'], 0, '92.5 × 25.4 = 2349.5', '92.5 × 25.4 = 2349.5')] },
  l10: { goal: ['独立完成一次识别', 'Do one identification on your own'], files: ['id'],
    pts: [['任选3个OEM号（如 21546080、71460035、954-0349），先用Google按方法查出型号和长度，再和对照表核对。', 'Pick 3 OEM numbers (e.g. 21546080, 71460035, 954-0349), identify them via Google, then check the cross ref.'], ['把结果和「OEM查询」对比，不一致时记下来请教同事。', 'Compare with OEM lookup; note mismatches.']],
    quiz: [q('同一个OEM号在不同网站长度略有不同，怎么办？', 'Different sites show slightly different lengths. What now?', [['取平均值', 'Average them'], ['以官网为准，并找客户确认', 'Trust the official site and confirm with the customer'], ['选最短的', 'Pick the shortest']], 1, '', '')] },
  l11: { goal: ['分清包布带和切边带', 'Wrapped vs raw edge'], img: ['cogged', 'rawedge'], files: ['manual'], page: 'man-4', belts: ['wrap', 'raw', 'cog'],
    pts: [['切边带两侧露胶，传动效率高；包布带耐打滑，适合离合。', 'Raw edge: bare sides, efficient. Wrapped: slip-tolerant, for clutching.'], ['AX/BX：齿形切边（底部有齿）；A-R/B-R：切边无齿。', 'AX/BX cogged; A-R/B-R plain.'], ['胶料可选氯丁胶或三元乙丙（EPDM）；齿底用高延伸率帆布防开裂。', 'CR or EPDM; high-elongation cog fabric.']],
    quiz: [q('客户的位置靠张紧轮离合、经常打滑，推荐？', 'Idler-clutched drive with frequent slip. Recommend…', [['包布带', 'Wrapped'], ['切边带', 'Raw edge']], 0, '', ''), q('AX 和 A-R 的区别？', 'AX vs A-R?', [['AX底部有齿', 'AX has cogs'], ['A-R更宽', 'A-R is wider'], ['没区别', 'No difference']], 0, '', '')] },
  l12: { goal: ['认识多楔带', 'Know ribbed belts'], img: ['ribbed'], files: ['rib'], page: 'rib-3', belts: ['rib'],
    pts: [['五种楔距：PH 1.60、PJ 2.34、PK 3.56、PL 4.70、PM 9.40 mm。', 'Rib pitch: PH 1.60, PJ 2.34, PK 3.56, PL 4.70, PM 9.40 mm.'], ['口诀：H-J-K-L-M 字母越往后越粗。', 'H→M: later letter, bigger rib.'], ['起订量：PK 150楔、PL 110楔、PJ 230楔、PH 400楔。', 'MOQ in ribs: PK 150, PL 110, PJ 230, PH 400.']],
    quiz: [q('哪个楔距最大？', 'Largest rib pitch?', ['PH', 'PK', 'PM'], 2, '', '')] },
  l13: { goal: ['认识配件全家福', 'Know the accessory range'], img: ['deck', 'blade-holes'], files: ['ganco'], page: 'gan-5', explode: 1,
    pts: [['刀盘套件：刀片 + 主轴 + 皮带 + 惰轮 + 皮带轮。', 'Deck kit: blades, spindles, belt, idlers, pulleys.'], ['刀片看中心孔：5/6/7角星、蝴蝶、菱形、椭圆、圆形。', 'Blade centre holes: stars, bow-tie, diamond, oval, round.'], ['看「产品知识」里的刀盘爆炸图，点每个零件。', 'Click each part in the exploded deck view.']],
    quiz: [q('哪个零件负责张紧和“离合”？', 'Which part tensions and clutches?', [['惰轮', 'Idler'], ['刀片', 'Blade'], ['火花塞', 'Spark plug']], 0, '', ''), q('刀片钢材？', 'Blade steel?', ['40MnB', '304不锈钢 304 SS', 'Q235'], 0, '', '')] },
  l14: { goal: ['知道4本GANCO配件目录各是什么', 'Know the 4 GANCO accessory books'], files: ['blade', 'pto', 'tire', 'trimmer'],
    pts: [['刀片对照表、PTO离合器对照表：按OEM号找替换件，用法和皮带对照表一样。', 'Blade and PTO cross refs work like the belt one.'], ['轮胎目录、打草头目录：按尺寸/型号选。', 'Tires and trimmer heads by size / model.'], ['注意：文件名写“履带”，内容其实是打草头。', 'Note: the “履带” file is trimmer heads.']],
    quiz: [q('文件名带“履带”的GANCO目录实际是？', 'The GANCO file named “履带” is actually…', [['轮胎', 'Tires'], ['打草头', 'Trimmer heads'], ['履带', 'Tracks']], 1, '', '')] },
  l15: { goal: ['知道起订量，报价前心里有数', 'Know MOQs before quoting'], files: ['mold'],
    pts: [['经典带：Z 50、A 40、B 30条。', 'Classical: Z 50, A 40, B 30.'], ['窄V/切边：XPZ 50、XPA 40、XPB 30、XPC 20；AV13/AX 40、AV17/BX 30。', 'Narrow/raw edge: XPZ 50, XPA 40, XPB 30, XPC 20; AX 40, BX 30.'], ['规律：越粗的型号，起订量越小。', 'Rule: bigger section, smaller MOQ.']],
    quiz: [q('B型带起订量？', 'MOQ for B section?', ['50', '40', '30'], 2, '', '')] },
  l16: { goal: ['知道每张证书能证明什么', 'Know what each certificate proves'], files: ['cert'],
    pts: [['ISO 9001:2015 → 工厂质量体系。', 'ISO 9001 → quality system.'], ['浙江制造 → 区域品质认证（包布经典三角带B系列）。', 'Zhejiang Made → regional quality mark.'], ['RoHS / REACH → 欧盟环保、化学物质，欧洲客户常要。', 'RoHS / REACH → EU environmental / chemical.'], ['RMA IP-20（A/B/C/D）、IP-23（2L/3L/4L/5L）→ 美国尺寸标准文件，不是认证。', 'RMA IP-20, IP-23 → US dimension standards, not certificates.']],
    quiz: [q('欧洲客户问有害物质合规，发哪份？', 'EU buyer asks about hazardous substances. Send…', [['RoHS / REACH', 'RoHS / REACH'], ['ISO 9001', 'ISO 9001'], ['RMA IP-23', 'RMA IP-23']], 0, '', ''), q('RMA IP-23 是？', 'RMA IP-23 is…', [['割草机L型带的美国尺寸标准', 'US dimension standard for L-section belts'], ['质量体系认证', 'QMS certificate']], 0, '', '')] },
};

/* ---------- final exam ---------- */
SH.EXAM = [
  q('四海的主线产品是？', 'Sihai’s main line?', [['包布三角带（割草机皮带）', 'Wrapped V-belts (mower belts)'], ['输送带', 'Conveyor belts'], ['同步带', 'Timing belts']], 0, '', ''),
  q('包布带的四层结构，从外到内？', 'Wrapped belt layers, outside in?', [['包布、芳纶线绳、氯丁胶、芳纶纤维', 'Cover, aramid cord, CR, aramid fibre'], ['线绳、包布、纤维、橡胶', 'Cord, cover, fibre, rubber'], ['氯丁胶、包布、线绳、纤维', 'CR, cover, cord, fibre']], 0, '', ''),
  q('顶宽 1/2″ 对应？', 'Top width 1/2″ is…', ['3L', '4L', '5L'], 1, '', ''),
  q('3L 的顶宽（目录值）？', '3L top width (catalogue)?', ['9.7 mm', '12.7 mm', '16.7 mm'], 0, '', ''),
  q('割草机靠张紧轮离合的位置，为什么用包布带？', 'Why wrapped belts on idler-clutched drives?', [['包布耐磨、能承受打滑', 'Cover tolerates wear and slip'], ['更便宜', 'Cheaper'], ['更轻', 'Lighter']], 0, '', ''),
  q('“背上长牙、特别好弯”的是？', '“Teeth underneath, bends easily” is…', [['齿形切边带 AX/BX', 'Cogged raw edge AX/BX'], ['联组带', 'Banded'], ['包布带', 'Wrapped']], 0, '', ''),
  q('蛇形绕法、两面都要传动，用？', 'Serpentine drive using both faces needs…', [['AA/BB 双面带', 'AA/BB double V'], ['PK 多楔带', 'PK ribbed'], ['3L', '3L']], 0, '', ''),
  q('HA/HB 是？', 'HA/HB are…', [['联组带', 'Banded'], ['同步带', 'Timing'], ['切边带', 'Raw edge']], 0, '', ''),
  q('对照表 TYPE 3 = ？', 'Cross ref TYPE 3 = ?', [['齿形', 'Cogged'], ['联组', 'Banded'], ['包布', 'Wrapped']], 0, '', ''),
  q('客户说“4L104”，报价前第一件要确认的是？', 'Customer says “4L104”. First thing to confirm?', [['长度口径：外周/内周/节线', 'Length reference: outside / inside / pitch'], ['颜色', 'Colour'], ['付款方式', 'Payment']], 0, '', ''),
  q('104 英寸 = ？', '104 in = ?', ['2641.6 mm', '2600 mm', '2540 mm'], 0, '', ''),
  q('多楔带楔距最小的是？', 'Smallest rib pitch?', ['PH', 'PL', 'PM'], 0, '', ''),
  q('刀片材料与硬度？', 'Blade material & hardness?', [['40MnB，HRC 48–52', '40MnB, HRC 48–52'], ['铝合金', 'Aluminium'], ['不锈钢 HRC 30', 'Stainless HRC 30']], 0, '', ''),
  q('PTO 是什么意思？', 'PTO stands for…', [['Power Take-Off 动力输出', 'Power Take-Off'], ['Pulley Tension Option', 'Pulley Tension Option'], ['Part To Order', 'Part To Order']], 0, '', ''),
  q('欧洲客户问化学物质合规，发？', 'EU chemical compliance request: send…', [['REACH 报告', 'REACH report'], ['RMA IP-20', 'RMA IP-20'], ['模具表', 'Mould table']], 0, '', ''),
  q('美国割草机皮带市场最主要的两家对手？', 'Top two US mower-belt competitors?', [['PIX 和 Timken/Carlisle', 'PIX and Timken/Carlisle'], ['Gates 和 Bando', 'Gates and Bando'], ['三力士和三维', 'Sanlux and Sanwei']], 0, '', ''),
  q('客户已有稳定供应商，一般价格要低多少才考虑换？', 'Price gap usually needed to switch supplier?', [['约15%', 'About 15%'], ['约3%', 'About 3%'], ['约50%', 'About 50%']], 0, '培训Q&A经验值。', 'From the training Q&A.'),
  q('新客户试单，一般先给多少比例的量？', 'Typical trial share from a new buyer?', [['约20%', 'About 20%'], ['100%', '100%'], ['约1%', 'About 1%']], 0, '', ''),
  q('成本¥10，目标毛利率25%，人民币底价？', 'Cost ¥10, 25% margin: price?', ['¥12.50', '¥13.34', '¥12.00'], 1, '10 ÷ (1−25%) = 13.33 → 13.34。12.50 是加价25%，毛利只有20%。', '10 ÷ 0.75 = 13.34; ¥12.50 is a 25% markup (20% margin).'),
  q('客户需求120条，MOQ 50、50条一倍，建议？', 'Need 120, MOQ 50, multiples of 50: suggest…', ['120', '150', '100'], 1, '并且要客户确认数量和金额。', 'And get the customer to confirm.'),
  q('首封邮件后，按培训节奏第几个工作日跟进？', 'Follow-up days after the first email?', [['第3、7、14个工作日', 'Workdays 3, 7, 14'], ['每天', 'Daily'], ['一个月后', 'After a month']], 0, '', ''),
  q('四海最常用的贸易术语？', 'Sihai’s most common Incoterms?', [['FOB 和 EXW', 'FOB and EXW'], ['DDP', 'DDP'], ['CIF', 'CIF']], 0, '', ''),
  q('FOB 的风险在什么时候转移？', 'FOB risk passes when…', [['货在装运港装上船时', 'Goods are on board at the loading port'], ['货到目的港', 'Goods reach destination'], ['客户付款时', 'Customer pays']], 0, '', ''),
  q('木托含实木构件出口，要符合？', 'Solid-wood pallets must meet…', ['ISPM 15', 'ISO 9001', 'RoHS'], 0, '', ''),
  q('客户说“整批都不好”，第一步？', '“The whole batch is bad.” First step?', [['安抚，然后收集订单/批次/数量/照片/工况', 'Acknowledge, then collect PO, batch, qty, photos, conditions'], ['立刻全部退款', 'Refund everything now'], ['说是客户安装问题', 'Blame installation']], 0, '', ''),
  q('PO 写 120 条、报价是 150 条，怎么办？', 'PO says 120, quote says 150. What now?', [['暂停，列出差异请客户确认或改PO', 'Pause, list gaps, ask to confirm or revise PO'], ['按120做', 'Make 120'], ['按150做', 'Make 150']], 0, '', ''),
  q('订单什么时候才算闭环？', 'When is an order closed?', [['货到、款齐、资料归档、售后验证、记下次补货日', 'Delivered, paid, archived, after-sales verified, reorder date logged'], ['货物发出', 'Goods shipped'], ['收到订金', 'Deposit received']], 0, '', ''),
];
