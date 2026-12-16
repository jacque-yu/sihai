window.createSalesDesk = ({getCustomers,saveCust,openC,today,addWork,esc:E,icon:I,toast,refreshHome}) => {
const root=document.querySelector('#pipeline'), flow=window.sihaiFlow;
const stages=['客户背调','建立联系','确认需求','报价与样品','订单评审','生产交付','收款放单','售后复购'];
const kinds=['s1','s2','s3','s4','s5','s6','s7','s8','hold','lost'];
const labels={...Object.fromEntries(stages.map((s,i)=>['s'+(i+1),s])),hold:'暂停',lost:'已关闭'};
const routes=window.sihaiRoutes;
let segment='';
const suggestType=value=>Object.entries(routes).find(([k,r])=>value?.startsWith(r[0]))?.[0]||[
 ['stock',/^配件专营商/],
 ['shop',/维修店|repair shop|service shop/i],['fleet',/割草公司|landscaping contractor|lawn care service/i],
 ['partner',/互补配件厂|referral partner/i],['oem',/主机厂|equipment manufacturer/i],
 ['brand',/自有品牌|品牌商|private[- ]label|own[- ]brand|house brand|parts brand|aftermarket brand/i],['dist',/进口商|批发|importer|wholesale/i],
 ['regional',/分销|distributor|distribution network|经销网络/i],['dealer',/整机经销|设备经销|equipment dealer|machinery dealer/i],['online',/电商|e-?commerce|online|网店/i],['retail',/零售|retail/i],['stock',/备货商|专营商|配件供应商|专业经销|专业长尾|stockist|parts specialist|aftermarket parts channel|备件仓/i]
].find(([,re])=>re.test((value||'').replace(/非(?:单店)?(?:维修店|主机厂|整机经销商|零售商)/g,'')))?.[0]||'other';
const role=c=>c.ctype||'other';
const badge=c=>`<span class="s-role">${c.inferred&&role(c)!=='other'?'建议 · ':''}${E(routes[role(c)]?.[0]||'待确认')}</span>`;
const routeStep=(s,d)=>s.id!=='profile'?s:{...s,results:s.results.map((r,i)=>i?r:{...r,to:'route_'+(d.f.ctype||'other')})};
const types=Object.keys(routes), names=flow.type.fields[0].choices;
const steps=Object.values(flow),first=s=>steps.find(x=>x.stage===s)||flow.web;
const getStep=c=>flow[c.step]?.stage===c.stage?flow[c.step]:first(c.stage);
const closed=c=>['hold','lost'].includes(c.stage);
const next=c=>closed(c)?c.reason||labels[c.stage]:c.next||getStep(c).title;
const num='low high freq want moq multiple qty cost margin fx price discount onhand reserved transit weekly weeks buffer cover'.split(' ');
const dateKeys=['seen','firstSent','valid'];
const fields=Object.fromEntries(steps.flatMap(s=>s.fields.map(f=>[f.key,f])));
let pool={},status='本浏览器保存',view='queue',pick='',filter='focus',query='',owner='',grade='',stage='',limit=50,detail=false,preview='',drafts={},previousScroll=0;
const local=location.host==='127.0.0.1:8765'&&!window.trainingOnly;
let practice=null;
const byId=id=>practice?.id===id&&practice||getCustomers()[id]||pool[id];
function persist(item){
 if(!item.demo)return saveCust(item);
 practice=item;render();return true;
}
function loadRows(rows){
 const list={};
 for(const r of rows){
  const domain=r.domain.trim().toLowerCase().replace(/^www\./,'');
  const id='csv-'+domain;
  list[id]={id,name:r.company,web:r.website||domain,country:r.country,grade:r.priority,score:+r.score||0,stage:'s1',ctype:suggestType(r.type),inferred:true,source:'客户主表',checks:{},log:[],base:r};
 }
 pool=list;
}
async function sync(){
 if(!local)return;
 try{
 const r=await fetch('/api/prospects',{headers:{'X-Sihai-Desk':'1'},cache:'no-store'});
 if(!r.ok)throw Error();
 const rows=await r.json();loadRows(rows);
 status='主表 '+rows.length+' 条 · 跟进仅存本浏览器';
 }catch{status='主表读取失败，请检查本地文件';}
 render();refreshHome();
}
const base=c=>pool[c.id]?.base||{};
function records(){
 const saved=getCustomers(),sites=new Set(Object.values(saved).filter(c=>!pool[c.id]&&c.web).map(c=>domain(c.web)));
 return [...Object.values(saved),...Object.values(pool).filter(c=>!saved[c.id]&&!sites.has(domain(c.web)))];
}
function domain(s){try{return new URL(/^https?:/i.test(s)?s:'https://'+s).hostname.toLowerCase().replace(/^www\./,'')}catch{return ''}}
function url(s){try{if(!s||/^[^/]+:(?!\/\/)/.test(s))return '';const u=new URL(/^https?:\/\//i.test(s)?s:'https://'+s);return /^https?:$/.test(u.protocol)?u.href:''}catch{return ''}}
const link=(s,t)=>url(s)?`<a href="${E(url(s))}" target="_blank" rel="noopener noreferrer">${E(t)} ${I('arrow-up-right')}</a>`:'';
const btn=(act,text,key='',cls='')=>`<button type="button" class="${cls}" data-do="${act}" data-key="${E(key)}">${text}</button>`;
const opts=(values,v)=>values.map(a=>{const [k,t]=Array.isArray(a)?a:[a,a];return `<option value="${E(k)}" ${k===v?'selected':''}>${E(t)}</option>`}).join('');
const sel=(key,all,values,v)=>`<select aria-label="${all}" data-filter="${key}">${opts([['',all],...values],v)}</select>`;
const gradeTag=c=>c.grade?`<span class="sg sg-${E(c.grade)}">${E(c.grade)} 级</span>`:'';
const stamp=c=>closed(c)?labels[c.stage]:!c.nextDate?getCustomers()[c.id]?'待安排':'新线索':c.nextDate<today()?'逾期 '+c.nextDate.slice(5):c.nextDate===today()?'今天':c.nextDate.slice(5);
const tag=c=>`<small class="${c.nextDate<today()&&c.nextDate&&!closed(c)?'warn':''}">${stamp(c)}</small>`;
const timeLog=c=>(c.log||[]).slice().reverse().map(l=>`<div class="s-event"><small>${E(l.d)}　${E(l.who)}</small><div>${E(l.t)}</div>${l.note?`<p>${E(l.note)}</p>`:''}${l.facts?`<details><summary>查看当时记录</summary>${Object.entries(l.facts).map(([k,v])=>`<p>${E(fields[k]?.label||k)}　${E(v)}</p>`).join('')}</details>`:''}</div>`).join('')||'<p>尚未提交跟进结果</p>';
function draft(c){
 if(!drafts[c.id]){
 const f={seen:today(),ctype:c.ctype||'other',model:c.products||'',firstSent:c.firstSent||'',...c.f};
 drafts[c.id]={f,people:structuredClone(c.people||((c.contact||c.phone||c.email)?[{name:c.contact,role:c.role,email:c.email,phone:c.phone}]:[])),owner:c.owner||'',sender:c.sender||'',category:c.category||'',note:'',out:null,...(c.pending?.step===getStep(c).id?c.pending:{})};
 }
 return drafts[c.id];
}
function numbers(f){
 const ready=(...keys)=>keys.every(k=>String(f[k]??'').trim()!==''&&Number.isFinite(+f[k])&&+f[k]>=0);
 const result={};
 if(ready('low','high','freq')&&+f.low>0&&+f.high>=+f.low&&+f.freq>0&&f.basis?.trim()&&f.certainty&&f.certainty!=='未知')result.annual=`${Math.round(f.low*f.freq).toLocaleString()} – ${Math.round(f.high*f.freq).toLocaleString()} 条 / 年`;
 if(ready('moq','multiple','want')&&Math.min(f.want,f.moq,f.multiple)>0)result.suggested=Math.ceil(Math.max(+f.want,+f.moq)/f.multiple)*f.multiple;
 if(ready('cost','margin','fx')&&+f.cost>0&&+f.fx>0&&+f.margin<100){
 const ceil=x=>Math.ceil(x*100-1e-8)/100;
 result.cny=ceil(f.cost/(1-f.margin/100));result.floor=ceil(result.cny/f.fx);
 if(+f.price>0){
 result.gross=100*(1-f.cost/(f.price*f.fx));
 if(+f.qty>0)result.total=(f.price*f.qty).toFixed(2);
 if(ready('discount')&&+f.discount<100){
 result.net=Math.round((f.price*(100-f.discount))+1e-8)/100;
 if(result.net>0)result.after=100*(1-f.cost/(result.net*f.fx));
 }
 }
 }
 if(ready('onhand','reserved','transit','weekly','weeks','buffer','cover')&&+f.cover>0&&+f.onhand>=+f.reserved&&+f.cover>=+f.weeks+Number(f.buffer)){
 result.position=+f.onhand-f.reserved+Number(f.transit);
 result.trigger=f.weekly*(+f.weeks+Number(f.buffer));
 const need=result.position<=result.trigger?Math.max(0,Math.ceil(f.weekly*f.cover-result.position)):0;
 result.need=need;
 result.reorder=need?Math.ceil(Math.max(need,+f.moq||1)/(+f.multiple||1))*(+f.multiple||1):0;
 }
 return result;
}
function insight(s,f,c){
 const n=numbers(f);
 switch(s.id){
 case 'web':{
 const text=[base(c).lg_scope,f.fact].join(' ');
 const keys=[...new Set((text.match(/kevlar|aramid|[345]L\d*|(?:lawn )?mower belts?|deck belts?|割草机|芳纶/ig)||[]).map(t=>t.toLowerCase()))];
 return keys.length?'主表及录入内容命中　'+E(keys.slice(0,10).join(' · '))+'。请回原页确认。':'尚未识别关键词，可粘贴官网原文核对。';
 }
 case 'profile':return '年采购量　'+(n.annual||'未知 · 需补齐单次区间、频次、依据和可信度');
 case 'qty':return n.suggested?'建议 '+n.suggested+' 条 · 需客户书面确认，不自动更改数量':'填写需求、起订量和倍数后计算建议数量';
 case 'discount':case 'cost':case 'quote':
 return n.floor?`内部核算　¥${n.cny.toFixed(2)} / 条　最低 USD ${n.floor.toFixed(2)}${n.total?'　总额 USD '+n.total:''}${n.gross!=null?'　实际毛利 '+n.gross.toFixed(2)+'%':''}${n.after!=null?'　折后 USD '+n.net.toFixed(2)+'，毛利 '+n.after.toFixed(2)+'%':''}${(n.after??n.gross)<+f.margin?'　⚠ 低于目标，须记录例外审批':''}`:'待核实成本、目标毛利率和汇率';
 case 'stock':return n.reorder!=null?`库存位置 ${n.position} 条　触发点 ${n.trigger} 条　缺口 ${n.need} 条　按起订量与倍数建议补货 ${n.reorder} 条`:'填齐库存、销量和周期后生成补货建议';
 default:return '';
 }
}
function mail(s,c,d){
 if(!s.mail)return '';
 const f=d.f, n=numbers(f);
 const group=f.ctype;
 const category=d.category||(/工业/.test(f.vertical||'')?'industrial V-belts':/割草机|园林/.test(f.vertical||'')?'mower belts':'[belt category]');
 const values={...f,...n,category,company:c.name,sender:d.sender||'[your name]'};
 let raw=s.mail;
 if(s.ask)raw='A question about {category} at {company}\n'+s.ask;
 if(raw==='first'){
 const approach={
 dist:'I can prepare a short cross-reference for recurring stock items. Which two part numbers do you replenish most often?',
 brand:'I can share a private-label packaging checklist for review. Who evaluates new items for this range?',
 oem:'We can review a drawing against the operating conditions. Who handles technical approval for this application?',
 other:'I can send a short reference list for review. Who handles sourcing for this category?'
 };
 raw='A question about {category} at {company}\nI noticed {hook} on your website. I’m {sender} from Zhejiang Sihai, a manufacturer of wrapped V-belts.\n\n'+(routes[group]?.[4]||approach[group]);
 }
 if(raw==='quote')raw='Quotation {quote} — {model}\nPlease review our quotation for {company}.\n\nItem: {model} · {drawing}\nSpecification: {size}, {material}\nQuantity: {qty} pcs × USD {price}/pc = USD {total}\nPacking: {packing}\nDelivery: {terms}\nLead time: {lead}\nPayment and charges: {pay}\nValid through: {valid}\n\nCould you confirm the specification, quantity and delivery basis?';
 const content=raw.replace(/\{(\w+)\}/g,(_,k)=>values[k]||'['+(fields[k]?.label||k)+']');
 const [subject,...body]=content.split('\n');
 if(s.id==='call')return body.join('\n');
 const person=d.people.find(p=>p.primary);
 return 'Subject: '+subject+'\n\nHi '+(person?.name||'[name]')+',\n\n'+body.join('\n')+'\n\nBest regards,\n'+values.sender+'\nZhejiang Sihai';
}
function inputs(s,f,readonly=false){
 return s.fields.map(({key:k,label,choices,required})=>{
 let v=f[k]??'';
 if(readonly)return v?`<div><small>${E(label)}</small><div>${E(k==='ctype'?names[types.indexOf(v)]:v)}</div></div>`:'';
 const type=num.includes(k)?'number':dateKeys.includes(k)?'date':'text';
 const long=!choices.length&&type==='text'&&!['office','inbox','zone','vendor','po','quote','model'].includes(k);
 return `<label class="${long?'span2':''}">${E(label)}${required?'<em> *</em>':''}${choices.length?`<select data-field="${k}">${opts([['','请选择'],...choices.map((t,i)=>[k==='ctype'?types[i]:t,t])],v)}</select>`:long&&k!=='page'?`<textarea data-field="${k}" rows="2">${E(v)}</textarea>`:`<input data-field="${k}" type="${type}" value="${E(v)}" ${type==='number'?'min="0" step="any"':''}>`}</label>`;
 }).join('');
}
const contacts=c=>[c.contact,c.role,c.email,c.phone].filter(Boolean).join(' · ');
function evidence(c){
 const r=base(c);
 if(!r.company)return '';
 const src=[...new Set(((r.source_urls||'')+' '+(r.contact_source||'')).match(/https?:\/\/[^ ;|，；\n]+/g)||[])];
 return `<details class="s-evidence"><summary>主表背调线索 · 待核实　${E(r.date)}</summary>${[['客户类型',r.type],['产品',r.lg_scope],['品牌',r.current_belt_brands],['规模',r.scale_evidence],['具名联系人',r.key_contact],['岗位',r.key_contact_title],['公开入口',r.public_contact],['可信度',r.confidence],['开发建议',r.notes]].filter(x=>x[1]).map(x=>`<p><b>${x[0]}</b>　${E(x[1])}</p>`).join('')}<div class="s-flex">${src.map((s,i)=>link(s,'来源 '+(i+1))).join('')}</div></details>`;
}
function peopleBlock(c,d){
 return `<div class="s-contacts">${d.people.map((p,i)=>`<div class="s-person"><div class="s-flex"><strong>联系人 ${i+1}</strong>${btn('primary',p.primary?'✓ 当前收件人':'设为收件人',i,p.primary?'chosen':'')}${btn('remove','移除',i,'s-link')}</div><div class="s-grid">${[['name','姓名'],['role','现任职位'],['email','公开邮箱'],['phone','电话 / 分机'],['linkedin','LinkedIn 个人页'],['social','社媒主页 / 地图链接'],['source','核实来源与日期'],['power','实际职责及批准范围'],['intro','介绍人、转介对象与结果']].map(([k,t])=>`<label>${t}<input data-person="${i}" data-prop="${k}" value="${E(p[k])}"></label>`).join('')}<label>联系角色<select data-person="${i}" data-prop="kind">${opts(['待核实','采购','老板 / 总经理','销售 / 转介绍','技术 / 质量','财务','其他'],p.kind)}</select></label></div></div>`).join('')}${btn('person',I('plus')+' 添加联系人')} </div>`;
}
function actionLinks(c,s){
 const site=domain(c.web),google=q=>'https://www.google.com/search?q='+encodeURIComponent(q);
 const lq='https://www.linkedin.com/search/results/people/?keywords=';
 const r=base(c),p=r.source_urls?.match(/https?:\/\/[^ |，；\n]+/)?.[0];
 let a=[link(c.web,'客户官网')];
 if(c.demo)return '';
 if(s.id==='web')a.push(link(p,'主表来源'),site&&link(google('site:'+site+' ("lawn mower belt" OR "aramid" OR "Kevlar" OR "4L")'),'站内查产品'));
 if(['type','profile'].includes(s.id))a.push(link(google('"'+c.name+'" parent company subsidiaries distributor'),'查集团关系'));
 if(s.id==='official'&&site)a.push(link(google('site:'+site+' contact OR purchasing OR "become a supplier"'),'查官网入口'));
 if(['people','official','refer','first','call'].includes(s.id)){
 a.push(link('https://www.linkedin.com/search/results/companies/?keywords='+encodeURIComponent(c.name),'① LinkedIn 公司'));
 for(const [q,t] of [['(Buyer OR Purchasing OR Sourcing OR "Category Manager")','② 采购'],['"General Manager"','③ 总经理'],['(Owner OR Founder OR CEO)','④ 老板'],['Sales','⑤ 销售转介']])a.push(link(lq+encodeURIComponent('"'+c.name+'" '+q),t));
 }
 const q=encodeURIComponent([c.name,c.country].filter(Boolean).join(' '));
 if(['people','social'].includes(s.id))a.push(link('https://www.facebook.com/search/pages/?q='+q,'Facebook'),link(google('site:instagram.com "'+c.name+'"'),'Instagram'),link(google('"'+c.name+'" social media contact'),'其他社媒'));
 if(['people','social','maps'].includes(s.id))a.push(link('https://www.google.com/maps/search/?api=1&query='+q,'Google 地图'));
 if(['spec','qty','cost','pack','stock','discount','freight'].includes(s.id))a.push('<a href="#tools">计算工具 ↗</a>','<a href="#lookup">OEM 对照 ↗</a>');
 return a.filter(Boolean).join('');
}

function planned(c,s,r,d){
 if(!r||['hold','lost'].includes(r.to))return '';
 const day=/^d(3|7|14)$/.test(r.to);
 const sent=d.f.firstSent||today();
 return addWork(day?sent:today(),r.days);
}
function task(c,d,s){
 const actual=getStep(c),training=preview&&s.id!==actual.id;
 const outcome=d.out===null?null:s.results[d.out];
 const info=insight(s,d.f,c),stepsIn=steps.filter(x=>x.stage===s.stage&&(!x.id.startsWith('route_')||x.id==='route_'+d.f.ctype||x.id===s.id));
 const checklist=`<div class="s-guide"><div class="s-flex"><b>${I('list-checks')} 操作指引</b><small>《外贸业务全流程实战》P${s.pages}</small></div><ol>${s.actions.map(a=>`<li>${E(a)}</li>`).join('')}</ol></div>`;
 const top=`<div class="s-flex s-line"><span class="s-chip">${labels[s.stage]}　${stepsIn.indexOf(s)+1} / ${stepsIn.length}</span>${btn('guide','全部步骤 '+I('chevron-right'),s.id,'s-link')}</div><h2>${s.title}</h2>`;
 if(training)return top+checklist+`<h3>本步要记录</h3><p>${s.fields.map(f=>f.label).join(' · ')}</p><h3>结果与下一步</h3>${s.results.map(r=>`<p>${E(r.label)} → ${E(flow[r.to]?.title||labels[r.to])}</p>`).join('')}${s.mail?`<pre>${E(mail(s,c,d))}</pre>`:''}<div class="s-flex">${btn('backstep','返回当前任务','','pri')}${!closed(c)&&c.log?.some(l=>l.step===s.id)?btn('amend','补录这一步的资料',s.id):''}</div>`;
 if(closed(c))return `<h2>${E(c.reason||labels[c.stage])}</h2><p>${c.dnc?'客户已要求停止联系。此账户不再安排开发任务。':'暂停期间不生成跟进任务。'}</p>${c.dnc?'':btn('resume','恢复到原步骤')}`;
 const recent=c.log?.at(-1);
 const intro=s.stage==='s1'?base(c).lg_scope:'';
 return top+`${c.next&&c.next!==s.title?`<p class="s-remind">本次待办　${E(c.next)}</p>`:''}
 ${recent?`<p class="s-last">上次结果　${E(recent.t)} ${E(recent.note)}</p>`:''}
 ${intro?`<p class="s-last"><strong>待核实</strong>　${E(intro.slice(0,150))}</p>`:''}
 <div class="s-flex s-resources">${actionLinks(c,s)}</div>${checklist}
 ${['type','profile','first','d3','d7','d14','refer','review'].includes(s.id)?`<p class="s-play"><strong>${E(routes[d.f.ctype]?.[0])} · ${E(routes[d.f.ctype]?.[1])}</strong><br>${E(routes[d.f.ctype]?.[2].replace('|',' '))}</p>`:''}
 ${evidence(c)}
 ${base(c).company&&['web','official'].includes(s.id)?`<div class="s-flex s-autofill">${btn('suggest','从主表填入待核实资料')}<small>只填空白项，须打开原页核实</small></div>`:''}
 ${s.stage==='s2'&&d.f.firstSent?`<p class="s-last">首封 ${E(d.f.firstSent)}　${[3,7,14].map(n=>'D'+n+' '+addWork(d.f.firstSent,n)).join('　')} · 不含周末</p>`:''}
 ${['people','official','social','maps'].includes(s.id)?peopleBlock(c,d):''}
 <div class="s-flex s-line"><h3>本步记录</h3>${btn('people',I('users-round')+' 联系人 '+d.people.length,'','s-link')}</div>
 <div class="s-grid">${inputs(s,d.f)}</div>
 <div id="s-calc">${info}</div>
 ${s.mail?`<details class="s-email" open><summary>${s.id==='call'?'英文电话话术':'英文邮件草稿'}</summary><div class="s-grid"><label>英文署名<input data-d="sender" value="${E(d.sender)}"></label><label>英文品类<input data-d="category" placeholder="mower belts" value="${E(d.category)}"></label></div><pre id="s-mail">${E(mail(s,c,d))}</pre><div class="s-flex">${btn('copy','复制英文草稿')}<small>请替换括号、核对附件并人工发送</small></div></details>`:''}
 <h3>本次结果</h3><div class="s-flex s-results">${s.results.map((r,i)=>btn('result',E(r.label),i,d.out===i?'chosen':'')).join('')}</div>
 <label class="s-note">跟进备注<textarea data-d="note" rows="2" placeholder="客户原话、已完成动作、未决问题或例外原因">${E(d.note)}</textarea></label>
 <div class="s-grid s-plan"><label>负责人<input data-d="owner" placeholder="销售姓名" value="${E(d.owner)}"></label>
 ${outcome&&flow[outcome.to]?`<label>下次跟进日期<input type="date" data-d="date" value="${E(d.date)}"></label><label class="span2">下一步 · ${labels[flow[outcome.to].stage]}<input data-d="next" value="${E(d.next)}"></label>`:outcome?`<p>将移至${labels[outcome.to]}，不再安排待办</p>`:'<small>选择结果后，自动安排下一步</small>'}</div>
 <div class="s-flex s-save">${btn('save','保存进度')}${btn('advance','保存并继续 '+I('arrow-right'),'','pri')}${!detail?btn('another','保存并处理下一家','','s-link'):''}${btn('stop','暂停 / 停止联系','','s-link')}</div>`;
}
function account(c){
 const d=draft(c), s=routeStep(flow[preview]||getStep(c),d);
 const header=`${c.demo?'<div class="s-practice s-flex">教学数据 · 仅本次练习，不写入客户库 '+btn('practice','选择练习步骤')+'</div>':''}<div class="s-flex s-account"><div class="s-title"><h2>${E(c.name)} ${gradeTag(c)} ${btn("classify",badge(c),"","s-link")}</h2><small>${E([c.country,d.owner||'未分配',contacts(c)].filter(Boolean).join('　·　'))}</small></div>${btn(detail?'profile':'detail',detail?'客户档案':'客户详情 '+I('chevron-right'))}</div>`;
 if(!detail)return header+`<div class="s-pad">${task(c,d,s)}</div>`;
 return `<div class="s-box">${header}<div class="s-track">${stages.map((t,i)=>{
 const k='s'+(i+1),seen=c.log?.some(l=>l.stage===k);
 return btn('stage',`<i>${seen&&k!==c.stage?'✓':i+1}</i>${t}`,k,(c.stage===k?'now':seen?'passed':'')+(preview&&s.stage===k?' peek':''));
 }).join('')}</div></div><div class="s-detail"><div class="s-box s-pad">${task(c,d,s)}</div><aside><div class="s-box s-pad"><h3>${labels[s.stage]} · 操作步骤</h3>${steps.filter(x=>x.stage===s.stage&&(!x.id.startsWith('route_')||x.id==='route_'+d.f.ctype||x.id===s.id)).map(x=>btn('peek',`${x.id===getStep(c).id&&!closed(c)?'当前 · ':''}${x.title}`,x.id,x.id===s.id?'active':'')).join('')}</div><div class="s-box s-pad"><h3>跟进时间线</h3>${timeLog(c)}</div></aside></div>`;
}
function filtered(){
 const term=query.toLowerCase().trim();
 return records().filter(c=>(!segment||role(c)===segment)&&(!owner||(c.owner||'未分配')===owner)&&(!grade||c.grade===grade)&&(!stage||stage===c.stage||stage==='orders'&&['s5','s6','s7','s8'].includes(c.stage))&&(!term||[c.name,c.web,c.country,c.contact,c.email,c.products,c.owner,c.f?.model,base(c).type,base(c).lg_scope,base(c).key_contact,...(c.people||[]).flatMap(p=>[p.name,p.role,p.email])].join(' ').toLowerCase().includes(term))).sort((a,b)=>{
 const rank=c=>closed(c)?4:c.nextDate&&c.nextDate<=today()?0:getCustomers()[c.id]?1:2;
 return rank(a)-rank(b)||(a.nextDate||'9').localeCompare(b.nextDate||'9')||(base(b).date||'').localeCompare(base(a).date||'')||(b.score||0)-(a.score||0)||a.name.localeCompare(b.name);
 });
}
const todaysWork=c=>!closed(c)&&(getCustomers()[c.id]?(!c.nextDate||c.nextDate<=today()):base(c).date===today());
const subsets={focus:['今日工作',todaysWork],all:['全部',c=>!closed(c)],late:['逾期',c=>!closed(c)&&c.nextDate&&c.nextDate<today()],due:['今日',c=>!closed(c)&&c.nextDate===today()],new:['新线索',c=>!getCustomers()[c.id]],working:['跟进中',c=>!!getCustomers()[c.id]&&!closed(c)]};
function queue(list){
 if(filter==='focus'&&list.length&&!list.some(todaysWork)&&!list.some(c=>getCustomers()[c.id]&&!closed(c)))filter='all';
 const rows=list.filter(subsets[filter][1]);
 if(!rows.some(c=>c.id===pick))pick=rows[0]?.id||'';
 const c=byId(pick);
 const tabs=Object.entries(subsets).map(([k,[t,test]])=>btn('subset',t+' '+list.filter(test).length,k,filter===k?'active':'')).join('');
 return `<div class="s-split s-box"><aside class="s-queue"><div class="s-filters">${tabs}</div>${filter==='focus'?'<div class="s-hint">逾期与到期待办优先，再看今天新入库的线索</div>':''}<div class="s-rows">${rows.slice(0,limit).map(a=>btn('choose',`<span class="s-flex s-line"><b>${E(a.name)}</b>${tag(a)}</span><span class="s-flex">${gradeTag(a)}${badge(a)}<span>${E(next(a))}</span></span><small>${E(a.country)} · ${E(a.owner||'未分配')}</small>`,a.id,a.id===pick?'selected':'')).join('')}${rows.length>limit?btn('more','再显示 50 家','','s-more'):''}</div></aside><article>${c?account(c):empty()}</article></div>`;
}
const empty=()=>`<div class="s-empty">${I('circle-check-big')}<h2>当前没有匹配的待办</h2>${btn('clear','查看全部客户')} ${btn('demo','用示例练习')}</div>`;
function board(list){
 return `<div class="s-board">${kinds.filter(k=>!stage||stage===k||stage==='orders'&&['s5','s6','s7','s8'].includes(k)).map(k=>{
 const cs=list.filter(c=>c.stage===k);
 return `<div><div class="s-flex s-line"><b>${labels[k]}</b><small>${cs.length}</small></div>${cs.slice(0,limit).map(c=>btn('open',`<div class="s-flex s-line">${gradeTag(c)}${badge(c)}${tag(c)}</div><b>${E(c.name)}</b><small>${E(c.country)} · ${E(c.owner||'未分配')}</small><span>${I('arrow-right')} ${E(next(c))}</span>`,c.id)).join('')}${cs.length>limit?btn('more','加载更多'):''}${!cs.length?'<small>暂无客户</small>':''}</div>`;
 }).join('')}</div>`;
}
function library(list){
 return `<div class="s-box s-library"><div class="s-lineitem"><b>客户 / 国家</b><b>级别</b><b>当前阶段</b><b>下一步</b><b>负责人</b><b>时间</b></div>${list.slice(0,limit).map(c=>btn('open',`<span><b>${E(c.name)}</b><small>${E(c.country)}</small>${badge(c)}</span><span>${gradeTag(c)}</span><span>${labels[c.stage]}</span><span>${E(next(c))}</span><span>${E(c.owner||'未分配')}</span>${tag(c)}`,c.id,'s-lineitem')).join('')||empty()}${list.length>limit?btn('more','再显示 50 家','','s-more'):''}</div>`;
}
function render(){
 const scroll=root.querySelector('.s-rows')?.scrollTop||0;
 if(!byId(pick))detail=false;
 const all=records();
 const current=byId(pick);
 const list=filtered();
 const titles={queue:'今日跟进',board:'阶段看板',library:'客户库'};
 root.innerHTML=`<div class="s-shell"><div class="s-flex s-line s-head"><div class="s-flex">${detail?btn('return','← 返回'+titles[view]):`<h1>${titles[view]}</h1><small>${I('calendar-days')} ${today()}</small>`}</div><div class="s-flex">${btn('guide',I('book-open')+' 跟进手册')}${!local&&!window.trainingOnly?btn('csv','导入客户 CSV'):''}${btn('demo','模拟练习')}${btn('add',I('plus')+' 新增客户','','pri')}</div></div>
 ${detail?account(current):`<div class="s-flex s-line s-bar"><div class="s-nav">${[['queue','list-checks','我的待办'],['board','layout-dashboard','阶段看板'],['library','users-round','客户库']].map(([k,i,t])=>btn('view',I(i)+t,k,view===k?'active':'')).join('')}</div>
 <div class="s-flex s-search"><input id="s-search" type="search" value="${E(query)}" aria-label="搜索客户" placeholder="搜索客户、联系人、型号">${sel('segment','全部客户类型',types.map(k=>[k,routes[k][0]]),segment)}${sel('owner','全部负责人',[...new Set(all.map(c=>c.owner||'未分配'))],owner)}${sel('grade','全部级别',['A','B','C','D'],grade)}${view!=='queue'?sel('stage','全部阶段',[...Object.entries(labels),['orders','已下单']],stage):''}</div></div>
 ${view==='queue'?queue(list):view==='board'?board(list):library(list)}`}
 <div class="s-flex s-footer"><small>${E(status)} · 共 ${all.length} 家${view!=='queue'?' · 当前筛选 '+list.length+' 家':''}</small>${local?btn('sync','刷新主表','','s-link'):''}${btn('backup','导出跟进备份','','s-link')}</div></div>`;
 const rows=root.querySelector('.s-rows');if(rows)rows.scrollTop=scroll;
}

const dialog=document.createElement('dialog');
dialog.id='salesModal';dialog.className='s-shell';document.body.append(dialog);
function modal(title,html){
 dialog.innerHTML=`<div class="s-flex s-line"><h2>${E(title)}</h2>${btn('dismiss','关闭 ×')}</div>${html}`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function guide(id){
 modal('跟进手册 · '+steps.length+' 个操作步骤',`<p>每步都可以预习。只有在客户任务中保存结果才会推进阶段。工作日按周一至周五计算，客户约定时间优先。</p>${stages.map((t,i)=>`<details ${flow[id]?.stage==='s'+(i+1)||(!id&&!i)?'open':''}><summary>${i+1}　${t}</summary>${steps.filter(s=>s.stage==='s'+(i+1)).map(s=>`<details id="lesson-${s.id}" ${s.id===id?'open':''}><summary>${s.title}　<small>P${s.pages}</small></summary><ol>${s.actions.map(x=>`<li>${E(x)}</li>`).join('')}</ol><p>记录　${s.fields.map(f=>f.label).join('、')}</p>${s.mail?`<pre>${E(mail(s,{name:'[company]'},{f:{ctype:'dist'},people:[]}))}</pre>`:''}${s.results.map(r=>`<p>${r.label} → ${s.id==='profile'&&r.to==='route_dist'?'进入所选客户类型的专属步骤':flow[r.to]?.title||labels[r.to]} ${r.days?(/^(d3|d7|d14)$/.test(r.to)?'（首封后第 '+r.days+' 个工作日）':'（建议 '+r.days+' 个工作日后）'):''}</p>`).join('')}</details>`).join('')}</details>`).join('')}<p>任一步可暂停或记录拒绝。退订后停止开发。报价、发信、收款和放单均需人工核实与执行。</p>`);
 if(id)dialog.querySelector('#lesson-'+id)?.scrollIntoView({block:'start'});
}
function newDraft(c,d){
 const {base:skip,...item}=c;
 const p=d.people.find(p=>p.primary)||d.people[0]||{};
 return {...item,owner:d.owner.trim(),sender:d.sender,category:d.category,f:{...d.f},people:structuredClone(d.people),firstSent:d.f.firstSent,ctype:d.f.ctype,products:d.f.model||c.products,contact:p.name||'',role:p.role||'',phone:p.phone||'',email:p.email||'',created:c.created||new Date().toISOString(),log:[...(c.log||[])]};
}
function validate(s,d,r,c){
 const f=d.f,n=numbers(f),fail=(message,key)=>{toast(message);root.querySelector(`[data-field="${key}"],[data-d="${key}"]`)?.focus();return false};
 if(!r)return fail('请先选择本次结果');
 if(!d.owner.trim())return fail('请填写负责人','owner');
 // An exception must be recordable even when the normal success evidence is unavailable.
 const exceptions={first:['people'],testing:['spec'],po:['cost','spec'],handoff:['change'],pack:['change'],spec:['sample'],qty:['sample'],cost:['qty'],quote:['cost'],freight:['change'],docs:['change'],balance:['docs'],arrival:['claim'],resolve:['claim'],apply:['refer']};
 if(!flow[r.to]||r.to===s.id||exceptions[s.id]?.includes(r.to)){
 if(!d.note.trim())return fail('请在备注中记录原因或进展','note');
 }else{
 for(const a of s.fields)if(a.required&&!(s.id==='d7'&&r.to!=='d14')&&!String(f[a.key]??'').trim())return fail('请填写'+a.label,a.key);
 if(s.id==='web'&&(!/^https?:\/\/.+/i.test(f.page.trim())||!url(f.page.trim())||f.seen>today()||f.vertical==='待核实'))return fail('请核对产品网址、日期及品类','page');
 if(s.id==='type'&&f.ctype==='other')return fail('请先核实客户类型，或选择需核实主体','ctype');
 if(s.id==='profile'&&[f.low,f.high,f.freq].some(Boolean)&&!n.annual)return fail('请补齐有效区间、频次、依据及可信度，或清空估算数值','low');
 if(s.id==='first'&&f.firstSent>today())return fail('发送日期不能晚于今天','firstSent');
 if(s.id==='qty'&&(!n.suggested||![f.want,f.moq,f.multiple,f.qty].every(v=>Number.isInteger(+v)&&+v>0)||+f.qty<+f.moq||+f.qty%+f.multiple))return fail('复核起订量和倍数，确认数量必须满足工厂规则','qty');
 if(s.id==='cost'&&(!n.total||!n.floor||+f.price<=0||Math.abs(+f.price*100-Math.round(+f.price*100))>1e-7))return fail('请确认数量、成本、汇率及两位小数以内的美元报价','price');
 if(s.id==='cost'&&n.gross<+f.margin-1e-7&&!d.note.trim())return fail('低于目标毛利，请在备注说明例外授权依据','note');
 if(s.id==='quote'&&(!n.total||!f.model||!f.drawing||!f.approval||f.valid<today()||f.quote===c.sentVersion))return fail('请核实规格、核价、有效期和新报价版本','quote');
 if(s.id==='discount'&&n.after==null)return fail('请复核折扣和原报价','discount');
 if(s.id==='stock'&&n.reorder==null)return fail('请核对占用不超过现货，目标周数应覆盖前置和缓冲','cover');
 }
 if(flow[r.to]&&(!d.date||!d.next?.trim()))return fail('请确认下一步和跟进日期','date');
 return true;
}
function commit(c,d,s,a){
 const item=newDraft(c,d);
 if(a==='save'){
 item.nextDate=item.nextDate||today();item.next=item.next||s.title;
 item.pending={note:d.note,out:d.out,next:d.next,date:d.date,step:s.id};
 }else{
 const r=s.results[d.out];if(!validate(s,d,r,c))return;
 delete item.pending;
 const target=flow[r.to];if(s.id==='type'&&target?.id==='official')item.inferred=false;
 const facts=Object.fromEntries(s.fields.map(f=>[f.key,f.key==='ctype'?names[types.indexOf(d.f.ctype)]:d.f[f.key]]).filter(v=>v[1]));
 item.log.push({d:today(),stage:s.stage,step:s.id,who:item.owner,t:s.title+' · '+r.label,note:[d.note,target?d.date+'　'+d.next:''].filter(Boolean).join('\n'),facts});
 if(s.id==='quote'&&r.to==='review')item.sentVersion=d.f.quote;
 if(r.to==='cost'&&s.id!=='cost'){item.f.approval='';item.f.sentProof=''}
 if(r.to==='quote'&&item.sentVersion){item.f.quote='';item.f.sentProof=''}
 if(r.to==='first'&&s.id!=='first')item.f.firstSent='';
 if(r.to==='sample'&&s.id!=='sample')item.f.tracking='';
 if(s.id==='stock'&&r.to==='spec')item.products='';
 item.step=target?.id||s.id;item.stage=target?.stage||r.to;item.next=target?d.next:'';item.nextDate=target?d.date:'';
 item.reason=target?'':r.label;
 if(s.id==='stock'&&r.to==='spec'){
 for(const x of steps.filter(x=>['s3','s4','s5','s6','s7','s8'].includes(x.stage)))for(const f of x.fields)delete item.f[f.key];
 }
 }
 if(a==='another'){
 const list=filtered().filter(t=>subsets[filter][1](t));const i=list.findIndex(t=>t.id===c.id);
 pick=(list[i+1]||list.find(t=>t.id!==c.id))?.id||'';
 }else if(a!=='save'&&(closed(item)||(filter==='focus'?item.nextDate>today():!subsets[filter][1](item))||filter==='new'||(owner&&owner!==item.owner))){detail=true}
 if(a==='save'&&(filter==='new'||(owner&&owner!==item.owner)))detail=true;
 delete drafts[c.id];preview='';
 if(!persist(item)){drafts[c.id]=d;pick=c.id;return}
 toast(a==='save'?'进度已保存，仍在当前步骤':'已记录结果 · '+(item.next||item.reason));
 window.scrollTo(0,0);
}
function reset(v='queue'){segment=query=grade=stage=owner=pick=preview='';view=v;detail=false;limit=50;filter='all'}
function show(id){pick=id;preview='';detail=true;location.hash='pipeline';render();window.scrollTo(0,0)}
function events(e){
 const b=e.target.closest('[data-do]');if(!b)return;
 const a=b.dataset.do,k=b.dataset.key;
 const c=byId(pick),d=c&&draft(c),s=c&&routeStep(getStep(c),d);
 if(a==='dismiss'){dialog.close();return}
 if(a==='classify'){
 modal('按本次业务选择客户类型',`<p>建议类型根据主表的经营描述推断。核实后点击确认，保留已完成的记录。</p>${types.map(key=>btn('pickType',E(routes[key][0]+' · '+routes[key][1]),key,key===d.f.ctype?'chosen':'')).join('')}`);return
 }
 if(a==='pickType'){
 d.f.ctype=k;const item=newDraft(c,d);item.inferred=false;
 if(item.step?.startsWith('route_')){item.step='route_'+k;item.next=flow[item.step].title;d.out=null}
 if(item.step==='profile'&&d.out===0)d.next=routes[k][1];
 item.pending={step:item.step||s.id,out:d.out,note:d.note,next:d.next,date:d.date};
 item.log.push({d:today(),who:d.owner,t:'客户类型 · '+routes[k][0]});segment='';detail=true;
 if(persist(item)){delete drafts[c.id];dialog.close()}return
 }
 if(a==='guide'){guide(k);return}
 if(a==='backup'){
 const url=URL.createObjectURL(new Blob([JSON.stringify(getCustomers(),null,2)],{type:'application/json'}));
 const el=document.createElement('a');el.href=url;el.download='四海跟进记录-'+today()+'.json';el.click();setTimeout(()=>URL.revokeObjectURL(url),3000);return;
 }
 if(a==='sync'){sync();return}
 if(a==='csv'){
 modal('导入客户主表','<p>选择 prospects_master.csv。文件只在本浏览器读取，不上传。新文件替换上次导入的线索池，已保存的跟进按域名保留。</p><input type="file" accept=".csv" id="uploadProspects">');
 dialog.querySelector('input').onchange=e=>{const file=e.target.files[0];if(file){dialog.close();browserTable(file)}};return
 }
 if(a==='add'){openC(null);return}
 if(a==='demo'){
 const id='practice';delete drafts[id];
 const item={id,name:'A Parts · 模拟练习',country:'波兰',stage:'s1',ctype:'dist',checks:{},owner:'练习',log:[],demo:true,nextDate:today(),f:{page:'https://aparts.example/belts',seen:today(),fact:'Lawn mower belt · 4L104 · aramid',vertical:'割草机皮带专业渠道'}};
 pick=id;detail=true;preview='';persist(item);return;
 }
 if(a==='open'||a==='detail'){previousScroll=window.scrollY;show(k||pick);return}
 if(a==='return'){if(c?.demo)pick='';if(filter==='focus'&&!filtered().some(todaysWork))filter='all';detail=false;preview='';render();window.scrollTo(0,previousScroll);return}
 if(a==='view'){view=k;stage='';filter=k==='queue'?'focus':'all';limit=50;preview=''}
 if(a==='clear')reset();
 if(a==='choose'){pick=k;preview=''}
 if(a==='subset'){filter=k;limit=50;preview=''}
 if(a==='more')limit+=50;
 if(a==='peek'||a==='stage'||a==='backstep'){
 preview=a==='stage'?first(k).id:a==='backstep'?'':k;window.scrollTo(0,0)
 }
 if(a==='amend'){
 const step=flow[k];
 modal('补录 · '+step.title,`<p>保存后会留下修订记录，不改变当前任务。已发出的报价和订单变更需重新评审。</p><div class="s-grid">${inputs(step,d.f).replaceAll('data-field','data-amend')}</div><label>修订依据<input id="s-why"></label>${btn('amendSave','保存补录',k,'pri')}`);return
 }
 if(a==='amendSave'){
 const why=dialog.querySelector('#s-why').value.trim();if(!why){dialog.querySelector('#s-why').focus();return}
 const item=newDraft(c,d),facts={};
 dialog.querySelectorAll('[data-amend]').forEach(el=>{const key=el.dataset.amend;item.f[key]=el.value;facts[fields[key].label]=el.value});
 item.ctype=item.f.ctype;if(k==='type'){item.inferred=false;if(item.step?.startsWith('route_')){item.step='route_'+item.ctype;item.next=flow[item.step].title;d.out=null}}item.products=item.f.model;item.firstSent=item.f.firstSent;
 item.log.push({d:today(),who:d.owner,t:'补录 · '+flow[k].title,note:why,facts});
 item.pending={note:d.note,out:d.out,next:d.next,date:d.date,step:s.id};
 delete drafts[pick];if(persist(item)){dialog.close();toast('已保存补录')}else drafts[pick]=d;return
 }
 if(a==='people'){modal('联系人与转介绍',peopleBlock(c,d)+btn('donePeople','返回任务','','pri'));return}
 if(a==='donePeople'){dialog.close();render();return}
 if(a==='profile'){
 modal(c.name,`<p>${E(c.country)} · ${E(d.owner||'未分配')}　${link(c.web,'官网')}</p>${evidence(c)}<h3>联系人与转介绍</h3>${d.people.map(p=>`<p>${E([p.name,p.role,p.kind,p.phone,p.email,p.social,p.power,p.source,p.intro].filter(Boolean).join(' · '))} ${link(p.linkedin,'LinkedIn')}</p>`).join('')}${btn('people','管理联系人')}<h3>已录入资料</h3><div class="s-grid">${Object.values(fields).map(f=>inputs({fields:[f]},d.f,true)).join('')}</div><p>年采购量　${E(numbers(d.f).annual||'未知')}</p>${getCustomers()[c.id]&&!c.dnc?btn('legacy','编辑基础档案与原阶段清单'):''}${c.demo?btn('practice','跳至指定练习步骤'):''}`);return;
 }
 if(a==='practice'){modal('选择练习步骤','<p>跳转时会载入 4L104 教学参数，数字仅供演练。练习不进入客户库，刷新页面后清空。</p>'+steps.map(x=>btn('jump',labels[x.stage]+' · '+x.title,x.id)).join(''));return}
 if(a==='jump'&&c.demo){if(k.startsWith('route_'))d.f.ctype=k.slice(6);
 const item=newDraft(c,d);
 item.f={model:'4L104',size:'104 in OC',material:'Wrapped belt',drawing:'D01 V02',test:'Trial fit',want:'120',moq:'50',multiple:'50',qty:'150',packing:'25 pcs/carton',destination:'Ningbo',cost:'10',margin:'25',fx:'7',price:'1.91',approval:'模拟审批',quote:'Q-001 V02',terms:'FCA [named place], Incoterms 2020',lead:'30 days after deposit and specification approval',pay:'T/T 30/70 [confirm charges]',valid:addWork(today(),10),onhand:'90',reserved:'30',transit:'60',weekly:'30',weeks:'4',buffer:'1',cover:'8',via:'Alex · 演练',hook:'your 4L104 mower belt range',...item.f};
 if(!item.f.model)item.f.model='4L104';
 if(!item.f.firstSent)item.f.firstSent=today();
 item.dnc=false;item.reason='';item.sentVersion='';
 item.stage=flow[k].stage;item.step=k;item.next=flow[k].title;delete item.pending;delete drafts[pick];preview='';dialog.close();persist(item);return}
 if(a==='legacy'){dialog.close();delete drafts[pick];openC(pick);return}
 if(['person','primary','remove'].includes(a)){
 if(a==='person')d.people.push({primary:!d.people.length});
 if(a==='primary')d.people.forEach((p,i)=>p.primary=i===+k);
 if(a==='remove')d.people.splice(+k,1);
 if(dialog.open){dialog.querySelector('.s-contacts').outerHTML=peopleBlock(c,d);return}
 }
 if(a==='result'){
 const r=s.results[k];d.out=+k;d.date=planned(c,s,r,d);d.next=flow[r.to]?.title||'';
 }
 if(a==='suggest'){
 const r=base(c);
 if(s.id==='web'){
 d.f.page||=r.source_urls?.match(/https?:\/\/[^ |，；\n]+/)?.[0]||'';
 d.f.fact||=r.lg_scope;
 }else{
 const raw=r.public_contact||'';
 d.f.inbox||=raw.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i)?.[0]||'';
 d.f.office||=raw.match(/\+?\d[\d ()-]{6,}\d/)?.[0]||'';
 }
 render();toast('已填入候选内容，尚未确认');return;
 }
 if(a==='copy'){
 const txt=mail(s,c,d);
 if(!navigator.clipboard){toast('请选中文本手动复制');return}
 navigator.clipboard.writeText(txt).then(()=>toast('英文草稿已复制，请核对后使用'),()=>toast('请选中文本手动复制'));return;
 }
 if(a==='stop'){
 modal('暂停或停止联系',`<label>原因或客户原话<textarea id="stopWhy"></textarea></label><div class="s-flex">${btn('freeze','暂时搁置','hold')}${btn('freeze','不匹配 / 流失','lost')}${btn('freeze','明确退订，停止联系','dnc','dan')}</div>`);return
 }
 if(a==='freeze'||a==='resume'){
 const why=a==='freeze'?dialog.querySelector('#stopWhy').value.trim():'恢复跟进';
 if(!why){dialog.querySelector('#stopWhy').focus();return}
 if(c.dnc)return;
 const item=newDraft(c,d);
 delete item.pending;
 if(a==='freeze'){item.step=s.id;item.stage=k==='hold'?'hold':'lost';item.reason=why;item.dnc=k==='dnc';item.next=item.nextDate='';dialog.close();detail=true}
 else{const target=flow[c.step]||flow.web;item.stage=target.stage;item.next=target.title;item.nextDate=today();item.reason=''}
 item.log.push({d:today(),who:d.owner,t:labels[item.stage]+' · '+why});delete drafts[pick];preview='';persist(item);return
 }
 if(['save','advance','another'].includes(a)){commit(c,d,s,a);return}
 const y=b.getBoundingClientRect().top;
 render();
 if(['result','person','remove','primary'].includes(a)){
 const target=[...root.querySelectorAll('[data-do="'+a+'"]')].find(x=>x.dataset.key===k);
 if(target)window.scrollBy(0,target.getBoundingClientRect().top-y);
 }
 if(a==='choose'&&innerWidth<=900)root.querySelector('article')?.scrollIntoView({block:'start'});
}
function editing(e){
 const el=e.target,t=el.dataset;
 if(el.id==='s-search'){
 const pos=el.selectionStart;query=el.value;limit=50;if(query&&filter==='focus')filter='all';
 if(e.isComposing)return;
 render();const input=root.querySelector('#s-search');input.focus({preventScroll:true});input.setSelectionRange(pos,pos);return;
 }
 if(t.filter){if(t.filter==='segment')segment=el.value;if(t.filter==='owner')owner=el.value;if(t.filter==='grade')grade=el.value;if(t.filter==='stage')stage=el.value;limit=50;render();return}
 const c=byId(pick);if(!c)return;
 const d=draft(c),s=getStep(c);
 if(t.d)d[t.d]=el.value;
 if(t.person!==undefined)d.people[t.person][t.prop]=el.value;
 if(t.field){
 d.f[t.field]=el.value;if(t.field==='ctype'){render();return}
 if(t.field==='firstSent'&&d.out!==null){d.date=planned(c,s,s.results[d.out],d);const date=root.querySelector('[data-d="date"]');if(date)date.value=d.date}
 }
 const calc=root.querySelector('#s-calc');if(calc)calc.innerHTML=insight(s,d.f,c);
 const m=root.querySelector('#s-mail');if(m)m.textContent=mail(s,c,d);
}
for(const el of [root,dialog]){el.addEventListener('click',events);el.addEventListener('input',editing)}
dialog.addEventListener('close',()=>{if(detail||view==='queue')render()});
function parseTable(text){
 const lines=[];let row=[],value='',quoted=false;
 text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')+'\n';
 for(let i=0;i<text.length;i++){
 const ch=text[i];
 if(ch==='"'){if(quoted&&text[i+1]==='"'){value+='"';i++}else quoted=!quoted}
 else if(!quoted&&(ch===','||ch==='\n')){
 row.push(value.trim());value='';
 if(ch==='\n'){if(row.some(Boolean))lines.push(row);row=[]}
 }else value+=ch;
 }
 const keys=lines.shift()||[];
 if(quoted||!lines.length||!['company','domain','type'].every(k=>keys.includes(k)))throw Error('请选择 UTF-8 编码的客户主表 CSV');
 return lines.map((row,i)=>{
 const data=Object.fromEntries(keys.map((k,j)=>[k,row[j]||'']));
 if(!data.company||!data.domain||row.length!==keys.length)throw Error('请核对第 '+(i+2)+' 行的公司、域名和列数');
 return data;
 });
}
async function browserTable(file){
 try{
 const rows=file?parseTable(await file.text()):null;
 const saved=await new Promise((resolve,reject)=>{
 const req=indexedDB.open('sihai-prospects',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('csv');
 req.onerror=()=>reject(req.error);
 req.onsuccess=()=>{
 const db=req.result,tx=db.transaction('csv',rows?'readwrite':'readonly'),store=tx.objectStore('csv');
 const op=rows?store.put(rows,'master'):store.get('master');
 tx.oncomplete=()=>{db.close();resolve(rows||op.result)};
 tx.onabort=()=>reject(tx.error);
 };
 });
 if(saved){loadRows(saved);status='本机主表 '+saved.length+' 条 · 仅保存在当前浏览器';if(file){reset();toast('已导入客户主表，保留原有跟进')}render();refreshHome()}
 }catch(e){toast('主表无法载入 · '+e.message)}
}
if(!local&&!window.trainingOnly)browserTable();


if(local){
 sync();
 let syncedDay=today();
 document.addEventListener('visibilitychange',()=>{
   if(!document.hidden&&today()!==syncedDay&&!dialog.open){syncedDay=today();sync()}
 });
}
return {render,show,records,go(orders,board){reset(orders?'library':board?'board':'queue');if(orders)stage='orders';render()},forget(id){delete drafts[id]}};
};
