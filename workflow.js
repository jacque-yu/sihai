/* 每步的字段、结果分支和工作日间隔是同一份规则，教案与实际操作共用。 */
window.sihaiFlow = (() => {
const steps = {};
function step(id,stage,title,pages,actions,fields,results,mail=''){
  steps[id]={id,stage:'s'+stage,title,pages,actions:actions.split('|'),
    fields:fields?fields.split('|').map(s=>{const [name,label,...choices]=s.split('~');return {key:name.replace('!',''),required:name.startsWith('!'),label,choices}}):[],
    results:results.split('|').map(s=>{const [label,to,days]=s.split('~');return {label,to,days:+days||0}}),mail};
}
step('web',1,'核实官网产品','5–7',
'先核对官网域名、页脚主体和国家，排除同名企业。打开 Products 或公开目录，进入单品页。|搜索 lawn mower belt、deck belt、Kevlar、aramid、3L / 4L / 5L，记录型号、用途、材质原文。工业带另记应用。|保存具体产品页和查看日期。适配品牌不等于供货品牌，网页在售也不能证明在找供应商。',
'!page~产品页或目录网址|!seen~核实日期|!fact~产品原文、型号与应用|!vertical~品类匹配~割草机皮带专业渠道~园林综合配件~工业传动带~其他相关品类~待核实',
'已核实目标产品~type|需补查目录~web~2|品类不符~lost');
step('type',1,'确认客户类型和采购主体','5–8',
'查 About、经销商招募页、批发目录和保修条款。记录本次采购用途，多业务公司按本次项目分类。|查页脚、集团品牌页或登记资料，区分母公司、子公司和独立经营。另核对网站是否独立、谁签约、谁采购。|记录销售国家、仓库和渠道。批发目录不能证明直接进口，集团品牌也可能独立采购。',
'!ctype~本次客户类型~经销商 / 批发商~品牌 / 零售渠道~主机厂 / 配套厂~其他 / 待确认|!entity~组织关系~独立经营~母公司~子公司 / 品牌~待核实|parent~集团、签约方及采购主体|portal~网站归属~独立官网~集团共用~第三方店铺~待核实|!channel~经营方式、覆盖市场与证据链接|importer~采购渠道~直接进口已证实~本地采购已证实~集团统采已证实~待核实',
'已记录经营方式~official|需核实主体~type~2|不匹配~lost');
step('official',1,'收集官网联系方式','6、11–14',
'按 Contact → Team → 页脚 → Supplier / Vendor 查找公开入口，逐个保存具名联系人、部门邮箱、电话和来源。|区分新供应商申请与现有供应商登录。通用邮箱只用于问路，无法验证的字段留空。|核实国家区号、分机、所在时区和来源日期。没有直联时记录查过的栏目，再从 LinkedIn 补人。',
'office~总机 / 分机|inbox~部门或通用邮箱|vendor~新供应商申请网址|zone~客户当地时区与可联系时段|!officialRef~已查页面、来源日期与缺口',
'已整理官网入口~people|未找到，转查人员~people|继续查官网~official~1');
step('people',1,'找到采购、管理层和转介绍人','8–11',
'核对 LinkedIn 公司域名、所在地和现任员工。小经销商优先 Owner / GM，分工明确的找 Buyer / Purchasing / Category Manager，大厂找 Sourcing / Commodity Buyer。|分开保存采购、老板、总经理、技术、销售和客服的姓名、现职、电话、邮箱、个人页及核实依据。不要猜邮箱。|确认谁负责皮带、谁能批价格、谁做技术认可和供应商准入。Sales 只管销售时先求转介，兼采购时核实范围。',
'!roles~关键人分工、缺口及核实来源|route~首选触达路径~采购直联~老板 / 总经理~销售转介绍~总机 / 公邮~供应商申请~待查',
'已梳理联系人~profile|只有间接入口~profile|继续找人~people~2');
step('profile',1,'评估体量、采购量与切入机会','5–10、81–82',
'查门店、仓库、员工区间、品牌、上游供应或进口主体和下游客户。分别写证据、推测和未知项。|按同一范围的每次补货条数 × 一年次数估算区间，记来源、周期和置信度。只知道 SKU 数时保持未知。|设计主路径和备选路径，例如采购核对畅销型号、Sales 转介、集团准入、技术试样或季前备货。写明转化条件。',
'!scale~体量事实、来源及日期|chain~上游供应 / 采购主体 → 下游渠道|low~每次最少条数|high~每次最多条数|freq~年补货次数|basis~估算来源、范围与周期|certainty~采购量可信度~客户确认~有依据的估算~未知|!plan~首选切入点与备用路径|unknown~待核实问题',
'找采购直联~first|请人转介~refer|申请供应商~apply|电话问路~call|暂缓开发~hold');
step('refer',2,'请销售或公邮转介绍','8–11、16',
'选一位联系人或部门入口，先确认是否兼管皮带选品。仅有公邮时请转给负责该品类的人。|得到姓名后复述拼写、邮箱和职责，记录介绍人。获得转介不等于已联系采购。|若由总部统一开发，问清准入流程和提交入口。',
'!via~联系对象与渠道|referral~转给谁、职责、可否提及介绍人',
'已获转介~people|本人负责采购~first|需要走准入~apply|已询问待回复~refer~3|改打总机~call~1',
'Who handles belt sourcing at {company}?\nDo you also source the belts you sell, or could you point me to the colleague who does?');
step('apply',2,'提交并跟踪供应商申请','12–14',
'检查是否接受新供应商、适用品类和市场。只用获准的公司资料，证书核对产品范围、编号和有效期。|准备英文简介、产品范围和指定附件，人工提交后保存截图、回执号、提交日与承诺周期。|到期按编号询问分配的买手。收到自动回执不等于准入通过。',
'!application~入口、提交日期与申请编号 / 凭证|review~预计审核日和负责部门',
'已提交待审核~apply~5|获准对接~first|需补资料~apply~1|仅限老供应商~refer',
'Supplier application {application}\nCould you confirm whether our application has been routed to the buyer for {category}?');
step('first',2,'准备并发送首封开发信','15–17',
'选定一位收件人，核实职责与邮箱。引用官网上一条可核实的产品事实，避免暗示正在换供应商。|按客户类型选切入点。提供能兑现的一份小资料，只提一个容易回答的问题。不要披露客户名单或无报告的性能数字。|检查英文、签名、附件和收件人。自行发送后再选已发送，后续工作日从实际首封日计算。',
'!via~实际收件人 / 渠道|!hook~英文产品事实短语，如 your 4L belt range|!firstSent~首封实际发送日|deliver~能提供的资料与版本',
'已发送，等回复~d3~3|收到需求~spec|索要目录~catalog|退信或找错人~people|仅起草，待发送~first~1','first');
const responses='已回复需求~spec|要目录~catalog|需转介绍~refer|约会议~meet|已有供应商~window|地址无效~people';
step('d3',2,'第 3 个工作日 · 确认找对人','17–20',
'先查往来、退信和退订。已有回复就按回复分流，停止原节奏。|无回复时在原邮件线程简短确认归属，避免同时联系多人。|记录触达日期和渠道。电话问路时核对时区，得到转介就更新联系人。',
'follow3~渠道与联系记录','仍未回复~d7~7|'+responses+'|改用电话~call',
'Re: {category} sourcing\nAre you the right person for {category}, or is there a category buyer I should contact?');
step('d7',2,'第 7 个工作日 · 补充有用资料','18–20',
'先查是否已回复。仍无回复时挑一份相关型号对照、包装示例或核对清单。|检查版本、可公开性和真实附件，未核实适配关系标待确认。|用一个小问题换取目标型号，记录资料名称及版本。',
'!asset~发送资料、版本和渠道','已补资料未回复~d14~14|'+responses,
'Re: {category} references\nI can prepare a short cross-reference for the range you carry. Which two part numbers would be useful to check first?');
step('d14',2,'第 14 个工作日 · 确认采购窗口','18–20',
'先看最新回复，确认没有拒绝或退订。|最后一次询问采购季、评估时间或是否暂缓。不要每天重复催问。|无回复则暂停，不再排开发信。对方给了具体月份才安排重启。',
'window~客户给出的采购窗口','无回复，暂停~hold|约定再联系~window~30|'+responses,
'Re: timing for {category}\nWould it be better to revisit this before your next buying season? I’ll pause here unless another time works better.');
step('window',2,'核对现有供应与再评估时间','20、23–25',
'尊重既有供应关系，仅确认是否评估备选、缺货型号或季前补货。|记录客户原话、可重联日期和触发条件。没有下次许可时暂停。|到期重查产品页、采购人和需求，不重复原话术。',
'!window~评估月份、联系许可与触发条件','约定复联~first~30|愿意核型~spec|无需跟进~hold',
'Next review for {category}\nWhen do you normally review backup sources for {category}?');
step('catalog',2,'发送针对性目录并收敛需求','15–17',
'问清设备、销售市场和使用位置，仅选择相关页。|标出待核对的型号、长度口径和版本，确认附件已加。|请求 2–3 个常销号和单次补货量。索取目录不等于有订单。',
'!catalog~目录版本、页码及接收人','已发，约定回访~catalog~3|收到型号~spec|约会议~meet|暂无计划~hold',
'Selecting the right belt references\nWhich two or three part numbers and usual order quantities should we check for your range?');
step('call',2,'电话核实负责人','21–25',
'核对客户当地时间和总机分机。准备公司名、来意和一个问题，先问现在是否方便。|向前台问负责品类的人。忙则约时间，已有供应商则问复评窗口。|逐字复述姓名及邮箱，逐位复述型号、数量和单位，电话后书面回顾。',
'!call~拨打时间、号码、接听人、复述结果','取得联系人~people|约定回拨~call~2|确认需求~spec|需书面介绍~first|安排会议~meet|无人接听~refer~2',
'电话开场\nHi, this is {sender} from Zhejiang Sihai. Is this a good time for a quick question? Who handles purchasing for {category}? Could you spell their email address for me?');
step('meet',2,'安排会议并书面确认分工','26–27',
'确认双方时区、时间、参会人和会议链接，预发议程与待核型号。|依次问用途、痛点、采购节奏、技术验证和最终决策人。|会后发已确认事项、开放问题、责任人与日期，请对方纠正。',
'!meeting~双方时间、参与人和纪要链接|!owners~待办、责任人和日期','已确认需求~spec|待开会或补信息~meet~2|待准入~apply',
'Meeting recap for {category}\nWe agreed on [confirmed points]. [Owner] will send [item] by [date and time zone]. Could you confirm or correct this summary?');

step('spec',3,'逐项核实型号、尺寸与工况','28–32',
'记录客户原始询价与来源。每个 SKU 单列，查 OEM 对照只作索引，不能仅凭型号承诺适配。|问清皮带位置、截面、宽高、公差、长度单位及外周 / 内周 / 节线。记录材料、包布或切边、工况和验收方法。|取得图纸版次、批准人和日期。旧带磨损可能影响测量，冲突先请技术复核。缺什么就书面追问什么。',
'!model~客户型号 / OEM 号与出处|!size~截面、长度口径、单位及公差|!material~结构、材质与工况|!drawing~图纸版次或获批规格依据|!test~验收方法及技术确认人',
'规格已确认~qty|信息不全~spec~2|先送样验证~sample',
'Specification check — {model}\nCould you confirm the belt position, section, length basis (outside, inside or pitch), tolerance and cord material? A current drawing or approved sample would help us verify fit.');
step('qty',3,'确认数量、包装和交付条件','32–33',
'按型号分别填客户需求、工厂 MOQ 和数量倍数，无倍数要求填 1。先满足起订量，再向上取整。|核对包装、字码、条码、目的地、收货要求和验收。区分出货日与到货日，问清交期起算条件。|把原数量与建议数量列给客户，记录书面确认数量。不同意时评估例外，不擅自改量。',
'!want~客户需求条数|!moq~起订条数|!multiple~数量倍数|!qty~客户书面确认条数|!packing~包装、标签及箱量|!destination~目的地、目标日期与收货要求',
'数量及要求确认~cost|等客户确认~qty~2|规格变化~spec|先验样~sample',
'Order quantity for {model}\nYou requested {want} pcs. With a minimum of {moq} pcs and increments of {multiple}, could you confirm whether {suggested} pcs would work?');
step('sample',4,'确定样品与测试计划','31–32、42',
'确认型号、版本、样品数、收件地址、电话、样费与运费承担。免费样品也要取得内部同意。|约定设备、工况、测试周期、判定标准和反馈人，留样关联批次。|实际寄出后录入物流号并约签收日，不能把签收当通过。',
'!samplePlan~型号、样号、版本、数量与费用|!sampleTest~测试标准、负责人和反馈日|!tracking~收件信息与物流单号',
'已寄样~testing~3|待备样~sample~2|需改规格~spec',
'Sample plan for {model}\nCould you confirm the delivery address, freight arrangement, test criteria and expected feedback date?');
step('testing',4,'跟进签收与样品测试','31、42、85',
'先查快递签收，再确认上机时间和测试负责人。|按原约定逐项问尺寸、安装、运行、异常与工况，收书面测试结论。|失败则记录批次、照片和偏差，技术复核后重新走规格与样品确认。通过也要重核数量及报价。',
'!sampleResult~测试结论、证据与反馈人',
'测试通过~qty|仍在测试~testing~5|未通过，复核规格~spec',
'Test feedback for {model}\nHow did the sample perform against the agreed criteria? If testing is still underway, when should we check back?');
step('cost',4,'核算底价和毛利','34–35、39–41',
'核对同一税费口径下的成本、包装、物流及手续费，费用按该数量分摊到每条。确认汇率来源和日期。|最低售价 = 单条总成本 ÷（1 − 目标毛利率）。人民币和美元底价各向上取到分，验证对外单价对应的实际毛利。|价格低于目标先走例外审批。记录批准人、日期和依据。内部成本和底价不得出现在外发材料。',
'!cost~单条总成本 CNY|!margin~目标毛利率 %|!fx~汇率 CNY / USD|!price~对外单价 USD|!approval~核价审批、汇率日期与例外依据',
'已核价批准~quote|待内部审批~cost~1|调整数量~qty');
step('quote',4,'编制并发出版本化报价','36–37、42',
'逐行核对型号、图纸、数量、币种、单价和总额。每次变更升版本并注明替代哪一版。|写贸易术语、准确地点及版本，约定责任和费用边界、交期起算、包装、付款节点、银行费用与有效期。|核对客户抬头、批准价格和附件。发出后记录实际发送凭证，约定回访。草稿不能算已报价。',
'!quote~报价编号及版本|!terms~贸易术语、具体地点与版本|!lead~交期及起算条件|!pay~付款节点、手续费和费用范围|!valid~报价有效至|!sentProof~发件凭证或邮件主题',
'已发送报价~review~3|待审批~cost|仍在拟稿~quote~1','quote');
step('review',4,'跟进报价与异议','38–42',
'确认报价版本和客户是否收到。问清卡点是价格、周期、技术、准入还是预算。|客户说贵时先对齐结构、数量、包装、运费、币种和账期，不能猜竞争对手条件。|把口头认可转成规格数量、商业条件及采购流程三项书面确认。需要样品时单独跟踪。',
'!feedback~客户原话、比较条件和确认依据',
'接受，核对订单~po|价格有异议~discount|要求寄样~sample|需改需求~spec|待客户评估~review~4',
'Feedback on {quote}\nDoes the quoted specification and delivery basis match your requirements? Which item would you like us to review first?');
step('discount',4,'评估让价与交换条件','38–41',
'输入客户提出的降幅，检查折后毛利与审批底线。|优先讨论数量、标准包装、合并出运或付款调整，记下双方承诺。|取得书面批准后重新核价、更新版本。不能直接沿用旧报价。',
'!discount~要求降幅 %|!trade~换取条件、批准人及书面依据',
'调整后重核~cost|按原价继续~review~2|等待反馈~discount~3',
'Review of {quote}\nCould we compare the same construction, quantity, packaging and delivery terms? We can review the price if [specific condition] changes.');
step('po',5,'核对 PO 与最终确认件','42、44–46',
'核对买卖方、PO 版本及授权。把最终报价、图纸、样品和包装批准稿并排。|逐项比对规格质量、数量金额、交付包装、付款条款。出现 120 与 150 条冲突时暂停，列差异请客户改 PO 或书面确认。|确认技术认可、预算和准入，保存差异关闭凭证，发订单确认并取得认可。',
'!po~PO 编号、版本及日期|!match~四类差异与关闭凭证|!oc~订单确认件与客户回复',
'书面确认齐全~deposit|待 PO 或修订~po~2|商业条件变更~cost|技术条件变更~spec',
'Order confirmation — {po}\nPlease check the attached confirmation against {quote}, including specification, quantity, packing, payment and delivery. Could you confirm the final version in writing?');
step('deposit',5,'核实订金及开工条件','46–48',
'核对合同约定的付款节点、币种、金额和汇款人。|由财务核对实际到账及差额，水单不代表已入账。免订金时保留批准的付款安排。|检查最终技术、包装文件与交期起算条件，未满足前暂不下生产指令。',
'!deposit~应收、实收、日期与财务确认或免订金审批|!start~生效条件与起算日',
'财务与开工条件已确认~handoff|未满足，暂停开工~deposit~1',
'Payment reference for {po}\nCould you share the remittance reference and value date so our finance team can reconcile the payment?');
step('handoff',6,'交接生产并排定检查节点','47–52',
'交接单引用 PO、规格、标签版次、验收标准及数量，注明替代旧版。|技术、计划、采购、质检、仓库分别签收。安排材料到位、生产完成、检验包装三个计划日。|逐节点对比实际日期，预计延误立即沟通。变更先隔离旧版，评估库存、费用和交期，书面批准后换版。',
'!handoff~交接编号、文件版本与签收人|!milestones~材料 / 生产 / 检验的计划与实际',
'已交接，核对包装~pack|跟踪节点~handoff~2|延误或变更~change');
step('change',6,'处理延期或订单变更','49–52、84',
'记录原计划、当前事实、受影响批次和最晚决策日，暂停受影响部分。|核算在制品、库存、返工费，给出分批或延期等选项和下次更新时间。|获得书面批准，更新交接、标签、交期与报价，收回旧版并让相关岗位重签。',
'!change~影响、选择、审批和新版本|!update~下次更新时间及责任人',
'变更批准，重新交接~handoff|需重报~cost|待批准~change~1',
'Update on {po}\n[Confirmed fact] affects [quantity and timing]. We can offer [option A] or [option B]. Which works better? Our next update will be [time and zone].');
step('pack',6,'核实包装、标签与收货要求','53–64',
'索取仓库指引，核单箱尺寸、限重、数量、是否允混箱、托盘尺寸、限高与卸货条件。|核准纸套、字码、条码、箱唛和托标，实扫条码。混箱先获准并记录逐箱 SKU，木托按目的地要求复核处理标识。|按实测外廓、净毛重和箱数复核，留照片、客户批准稿及验货放行记录。',
'!labels~收货要求与标签批准版本|!cartons~箱数、箱规、净毛重及托盘|!qc~检验记录、批次及放行人',
'验货及包装通过~freight|待核对或返工~pack~2|要求变更~change',
'Receiving instructions for {po}\nPlease confirm carton limits, mixed-carton rules, barcode format, pallet requirements and unloading facilities. Could you send the latest receiving guide?');
step('freight',6,'比较运输方案与订舱','65–72',
'按术语与约定地点确认谁订舱、谁承担费用、风险与保险。核实目的端预约、卸货设备和路线覆盖。|用实重和体积比较承运人计费规则、进位、最低费、附加费和门到门总成本，确认报价有效期。|记截单、截货、备妥日、ETD 和 ETA，区分预计与承诺。核实发货前款项条件再安排发运。',
'!freight~方式、承运人、订舱号与费用依据|!eta~截单 / ETD / ETA / 预约|!shipauth~出运条件和授权',
'已确认运输安排~docs|待订舱~freight~1|预计延误~change',
'Shipment plan for {po}\nOur estimated departure and arrival are [ETD] and [ETA]. Please confirm the delivery appointment and unloading arrangements.');
step('docs',6,'复核单证与报关资料','73–75',
'发票核买卖方、型号、金额、币种、条款。装箱单核逐箱数量、净毛重和箱规。|提单或运单核收发货人、通知人、件数、港口与唛头，三单和实货一致。|提供材料、结构、用途、图片和交易资料给专业人员确认归类及准入。更正差异后保存最终版及实际发运凭证。',
'!docs~发票、装箱单、运单版本和报关确认|!dispatch~发运凭证与实际日期',
'已发运且单证一致~balance|存在差异~docs~1|发运变更~change');
step('balance',7,'核销款项与放单','73–76',
'按合同逐笔对照应收、已收、手续费、币种、付款方和余额，财务书面核销。|有差额先查银行费用或短款，异常账户变更通过原有渠道复核。未满足约定条件不放单。|按授权执行放单，记录正本或电放、收件人、日期和回执。按实际 ETA 安排到货跟踪。',
'!balance~对账明细与财务确认|!release~放单授权、方式、日期和回执',
'已核销并放单~arrival~5|尾款未清~balance~2|单据更正~docs',
'Balance reconciliation for {po}\nCould you confirm the payment reference for the outstanding balance of [currency and amount] by [agreed date]?');
step('arrival',8,'区分到货、验收和使用反馈','76–77',
'查询签收人、日期、箱数、短少、外观及破损，异常保留签收批注与照片。|分别记录入库验收和上机使用反馈，签收不等于质量通过。|约定使用回访日，正常时询问销售速度和补货周期，异常进入客诉。',
'!arrival~签收、验收与使用反馈依据',
'验收及使用正常~stock~10|已签收待反馈~arrival~5|发现异常~claim',
'Arrival check for {po}\nDid all cartons arrive in good condition and in the expected quantities? When would be a good time to review performance?');
step('claim',8,'登记客诉并控制影响','78–80',
'建立唯一客诉号，锁定 PO、型号、批次、箱号、数量和使用环境。先隔离疑似批次。|索要全景和细节照片、测量方法、工况记录及留样，对照生产和检测资料。|明确临时措施、责任人和答复时点。原因未验证前不归责或承诺赔偿。',
'!claim~客诉号、范围、批次与证据|!contain~临时措施、负责人和更新时间',
'证据齐全，验证方案~resolve~1|继续取证~claim~1',
'Investigation of {claim}\nPlease set the affected lot aside and share carton labels, photos, quantities and operating conditions. We will update you by [time and zone].');
step('resolve',8,'验证纠正措施并关闭客诉','79–80、85',
'技术复现问题并限定影响范围。保留验证方法、原因依据和内部授权。|与客户书面确认返工、补货或其他方案、费用、负责人及完成时间。|跟踪履行与复验，取得客户确认后关闭，更新检验和防复发要求。',
'!remedy~原因依据、授权、措施与履行|!verify~复验结果、客户确认与日期',
'客户确认关闭~stock~10|仍待验证~resolve~2|问题复现~claim',
'Corrective action follow-up\nHas the agreed action resolved the issue? Could you confirm the verification result for our records?');
step('stock',8,'计算补货时点与复购建议','81–85',
'按同一 SKU 对齐现货、已占用、按时到达的在途和周销量。核实际前置期、旺季与缓冲。|库存位置 = 现货 − 占用 + 按期在途。触发点 = 周销 ×（前置周数 + 缓冲周数）。|到达触发点后，用目标库存减库存位置，再核 MOQ、倍数与客户预测。复购重新确认版本、数量、价格和交期。',
'!onhand~现货条数|!reserved~已占用条数|!transit~按时在途条数|!weekly~周销量|!weeks~前置周数|!buffer~缓冲周数|!cover~目标覆盖周数',
'客户同意评估新单~spec|暂不需要，约回访~stock~20|资料待更新~stock~5',
'Stock review for {model}\nBased on the figures we reviewed, would you like us to check a replenishment quantity of {reorder} pcs against your current forecast?');
// 以本次业务角色决定开发动作。名称、动作、问法和分支共用同一套配置。
const routes={
 dist:['进口批发商','核对进口与补货节奏','查进口主体、仓库和补货月份，确认谁能直接下单。|索取缺货 OEM 号、采购批量和混批要求，评估旺季备选货源。','进口主体、旺季窗口、补货清单','Which belt references tend to run short, and when do you plan your next stock order?','取得清单~spec|总部采购，求引荐~refer|下季再谈~window'],
 brand:['配件品牌商','评估贴牌与第二供应源','核实自有品牌、包装、审核门槛和保密要求。|选一个高缺货或投诉型号，问清验证标准、准入人和试单时间。','品牌、准入与样品要求','Would you consider a second source for one private-label belt reference?','进入准入~apply|规格已知，讨论样品~sample|核对型号~spec'],
 oem:['主机厂 / 配套厂','核实技术认可和供应商准入','区分配套采购与售后部门，找品类采购和工程师。|确认图纸版次、工况、试装责任人、准入与预算批准人。','技术入口与批准顺序','Who handles technical validation and supplier approval for the belt drive?','先走准入~apply|评审图纸~spec|约技术会议~meet'],
 regional:['区域分销商','核对经销网络与区域边界','查看 Dealer Program、仓库和服务范围，区分自采与上级统配。|确认渠道保护、线上边界及现有产品缺口。有下游需求只提供获准的汇总信息。','区域、网络、代理边界','Which belt sizes are your dealers having trouble sourcing in your territory?','补充产品线~catalog|谈区域合作~meet|上级统采~refer'],
 dealer:['整机经销商','从维修和备件柜台切入','确认代理品牌、维修点、原厂限制和替换件采购权。|问最常缺件的机型与补货周期，不能直采就请介绍上游。','代理机型、备件权限与供货商','Which mower models most often wait for replacement belts during servicing?','自主补货~spec|请介绍上游~refer|核对套装~catalog'],
 shop:['独立维修店','从维修店反查本地批发商','先提供机型与皮带交叉核对，了解返工和难找的件号。|问日常从谁进货、谁能次日送达，请求引荐并记录是否可提及店名。避免绕开现有经销商。','常修机型、供货商、引荐许可','Which local distributor do you rely on for hard-to-find mower belts?','愿意引荐~refer|记录供货商再查人~people|有自采需求~spec'],
 fleet:['商业割草公司','从停机成本追溯备件渠道','查车队机型、维护方式和旺季停机情况。|确认直接备货还是委托维修，询问备件采购方和可转介对象。','车队机型、停机原因与维修渠道','Who supplies the spare belts you keep on hand during mowing season?','转介维修渠道~refer|车队自采~spec|约维护负责人~meet'],
 online:['配件电商','用适配缺口和维修套装切入','比对刀片、主轴、带轮与皮带覆盖机型，筛选差评和退货原因。|选一款机型整理缺失件号、适配证据与组合方案，未经验证不保证适配。','机型、缺件、套装与退货原因','May I send a fitment checklist for a belt and spindle kit for one mower model?','准备组合清单~catalog|核对适配~spec|试样~sample'],
 partner:['互补配件厂 / 引荐伙伴','设计互推或联合供货方案','核对刀片、主轴、带轮等配套关系与共同渠道，明确可以互换的价值。|先给组合方案，取得双方许可再引荐，不交换未经授权的客户名单。','互补资源、授权和引荐对象','Would you be open to a joint parts proposal for one shared mower application?','同意互推~refer|约合作讨论~meet|核对组合产品~spec'],
 retail:['零售渠道','确认选品和上架窗口','区分门店、总部品类团队和供应商门户。|核对包装条码、退货要求、上架时间与试销范围。','品类买手、上架要求和窗口','Who reviews replacement belt assortments for your next seasonal range?','进入门户~apply|新品选型~catalog|总部引荐~refer'],
 stock:['配件专营商','核对长尾件号与库存缺口','查看跨品牌对照与常备型号，区分现货备货和代发。|找出补货慢或 MOQ 过高的件号，核对季节、批量和混批可行性。','常备型号、补货频次与短缺件号','Which hard-to-source references would you like us to cross-check for your next replenishment?','拿到补货清单~spec|先做对照表~catalog|请上游引荐~refer'],
 other:['其他 / 待确认','核实采购模式','核对公司主体和主营渠道。|确认采购用途及有权决定的部门。','经营方式与职责','Who handles purchasing for this category?','确认角色~type|申请引荐~refer']
};
steps.type.fields[0].choices=Object.values(routes).map(r=>r[0]);
steps.type.actions[0]='根据本次业务选择客户类型。主表推断仅供参考，核对官网主营、渠道、品牌和采购权后再确认。';
steps.people.actions=[
 '官网找不到人，先打开 LinkedIn 公司页，核对域名和所在地，再查现任员工。',
 '按采购 / 品类买手 → 总经理 → 老板 → 销售依次查询。逐人记录公开商务联系方式或个人主页、来源与日期。销售先问是否兼采购，否则请求引荐。',
 '没有可用入口则切换到 Meta 等社媒，再查 Google 地图。未验证的邮箱不猜测，个人头衔不代表批准权。'
];
steps.people.results.push({label:'LinkedIn 未找到，查社媒',to:'social',days:0});
step('social',1,'核对 Meta 和其他社媒','6–11','从 Facebook、Instagram 或其他公开商业主页核对官网、城市和电话。|查 About、简介和业务咨询入口，保存主页、公开联系方式及核对日期。|没有可用入口时转查 Google 地图，同名账号需交叉验证。','!socialSource~平台、主页、联系方式或未找到的范围','已找到入口~profile|未找到，查地图~maps');
step('maps',1,'从 Google 地图核对商家','6–11','用公司名、城市和国家检索，区分门店和总部。|交叉核对地址、官网、公开电话和营业时间，记录商家链接。|只有门店电话时请其指向采购部门，无结果则注明缺口，暂缓并安排复查。','!mapSource~地图链接、门店、电话或查找结果','有可用入口~profile|回查公司主体~type~2|暂无入口~hold');
for(const [key,[name,title,actions,label,ask,results]] of Object.entries(routes)){
 step('route_'+key,2,title,'5–17',actions+'|先核对实际采购人。尚未联系时先选首封或转介绍，收到真实回复后再按结果推进。','!path_'+key+'~'+label,'准备首封~first|先求转介~refer|'+results+'|继续核实~route_'+key+'~2',name+' · '+title+'\n'+ask);
 steps['route_'+key].ask=ask;
}
steps.profile.results[0]={label:'按客户类型制定方案',to:'route_dist',days:0};
steps.profile.fields.push(...['渠道证据（自有品牌、仓库、经销网络）','刀片与皮带覆盖、维修套装及现有品牌','供应商切换信号、年度采购月份','可交换资源及允许引荐的伙伴'].map((label,i)=>({key:'market'+i,label,choices:[]})));
window.sihaiRoutes=routes;

const ordered=Object.values(steps);
const at=id=>ordered.findIndex(x=>x.id===id);
for(const id of ['social','maps']) ordered.splice(at(id),1);
ordered.splice(at('people')+1,0,steps.social,steps.maps);
return Object.fromEntries(ordered.map(x=>[x.id,x]));
})();
