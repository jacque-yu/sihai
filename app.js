{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const b=(z,e)=>`<span class="zh">${z}</span><span class="en">${e}</span>`;
const B=(z,e)=>`<div class="blk">${b(z,e)}</div>`;
const bp=p=>Array.isArray(p)?b(p[0],p[1]):esc(p);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addWork=(s,n)=>{const d=pd(s);while(n>0){d.setDate(d.getDate()+1);if(d.getDay()%6)n--}return fd(d)};
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',2400)};
const img=(k,cls='')=>`<img class="${cls}" src="img/${k}.webp" alt="" loading="lazy" data-zoom="img/${k}.webp">`;
const SH=window.SH;

/* ---------- language ---------- */
let L='zh';try{L=localStorage.getItem('sh-lang')||'zh'}catch(e){}
const setL=l=>{L=l;
 const filter=document.getElementById('pf');
 if(filter)filter.placeholder=l==='en'?'Search customers, contacts, models':'搜索客户、联系人、型号';
 document.documentElement.className='l-'+l;document.querySelectorAll('#nav a').forEach(a=>a.title=a.querySelector(l==='en'?'.en':'.zh').textContent);document.documentElement.lang=l==='en'?'en':'zh';document.querySelectorAll('.lang button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.l===l));try{localStorage.setItem('sh-lang',l)}catch(e){}};
document.querySelectorAll('.lang button').forEach(x=>x.onclick=()=>setL(x.dataset.l));

/* ---------- nav ---------- */
const localized=(z,e)=>L==='en'?e:L==='zh'?z:z+' / '+e;
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const TABS = [
 ['home','工作总览','Overview','layout-dashboard'],
 ['pipeline','客户跟进','Pipeline','users-round'],
 ['lookup','OEM 查询','OEM lookup','scan-search'],
 ['tools','计算工具','Calculators','calculator'],
 ['comp','竞品分析','Competitors','chart-no-axes-column'],
 ['learn','学习路径','Learning path','graduation-cap'],
 ['products','产品知识','Products','boxes'],
 ['playbook','业务流程手册','Playbook','book-open'],
 ['exam','综合考试','Final exam','clipboard-check'],
 ['files','资料库','File library','folder-open'],
 ['glossary','术语表','Glossary','languages']
];
const groups = {0:['工作空间','Workspace'],5:['学习中心','Learning'],9:['资源','Resources']};
const phone = matchMedia('(max-width: 850px)');
const drawer = open => {
 document.body.classList.toggle('drawer',open);
 $('#toggle').setAttribute('aria-expanded',phone.matches ? open : !document.body.classList.contains('compact'));
 $('#rail').inert = phone.matches && !open;
};
$('#nav').innerHTML=TABS.map(([id,z,e,i],j)=>
 `${groups[j]?`<div class="group">${b(...groups[j])}</div>`:''}<a href="#${id}" data-t="${id}" aria-label="${z} / ${e}">${icon(i)}<span>${b(z,e)}</span></a>`).join('');
const navIcon=()=>$('#toggle').innerHTML=icon(phone.matches?'menu':'panel-left');
navIcon();phone.addEventListener('change',navIcon);
$('#toggle').onclick=()=>{
 if(phone.matches){drawer(!document.body.classList.contains('drawer'));$('#nav .on')?.focus()}
 else {document.body.classList.toggle('compact');drawer(false)}
};
phone.addEventListener('change',()=>drawer(false));
$('#shade').onclick=()=>drawer(false);
$('#rail').addEventListener('click',e=>{if(e.target.closest('a'))drawer(false)});
drawer(false);setL(L);
$('#finder').innerHTML=icon('search')+b('搜索功能、客户、课程','Search workspace')+'<kbd>'+(navigator.platform.includes('Mac')?'⌘':'Ctrl')+' K</kbd>';
const night = matchMedia('(prefers-color-scheme: dark)');
const isDark = ()=> (document.documentElement.dataset.theme || (night.matches?'dark':'light'))==='dark';
const themeIcon = ()=>$('#theme').innerHTML=icon(isDark()?'sun':'moon');
$('#theme').onclick=()=>{
 const mode=isDark()?'light':'dark';
 document.documentElement.dataset.theme=mode;
 try{localStorage.setItem('sh-theme',mode)}catch{}
 themeIcon();
};
night.addEventListener('change',themeIcon);
themeIcon();
const route=()=>{
 const [h,z,e]=TABS.find(t=>t[0]===location.hash.slice(1))||TABS[0];
 document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('on',s.id===h));
 document.querySelectorAll('#nav a').forEach(a=>{
   a.classList.toggle('on',a.dataset.t===h);
   if(a.dataset.t===h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 $('.crumb').innerHTML=`<a href="#home">${b('业务看板','Sales desk')}</a>${icon('chevron-right')}<strong>${b(z,e)}</strong>`;
 if(h==='lookup')loadX();
 if(h==='home')renderHome();
 window.scrollTo(0,0);
};
addEventListener('hashchange',route);

/* Search only the local data already available to the desk. */
const picker=$('#searchBox'), query=$('#query');
$('#dismiss').innerHTML=icon('x');
$('#dismiss').onclick=()=>picker.close();
const searchDesk=()=>{
 const term=query.value.trim().toLowerCase();
 const hits=[];
 const matches=(...fields)=>fields.join(' ').toLowerCase().includes(term);
 for(const [id,z,e,i] of TABS){
   if(matches(z,e,id))hits.push(`<a href="#${id}">${icon(i)}${b(z,e)}</a>`);
 }
 if(term){
   for(const c of Object.values(customers)){
     if(matches(c.name,c.country,c.contact,c.products))hits.push(`<button data-open="${esc(c.id)}">${icon('users-round')}${esc(c.name)}</button>`);
   }
   for(const [id,z,e] of allTasks){
     if(matches(z,e))hits.push(SH.LESSONS[id] ? `<button data-lesson="${id}">${icon('book-open')}${b(z,e)}</button>` : `<a href="#${id==='l16x'?'exam':'learn'}">${icon('graduation-cap')}${b(z,e)}</a>`);
   }
   if(/[0-9a-z]/i.test(term))hits.push(`<button id="findOEM">${icon('scan-search')}${b('在 OEM 表中查询','Search OEM table')} “${esc(query.value.trim())}”</button>`);
 }
 $('#results').innerHTML=hits.join('')||`<p>${b('无匹配结果，请换个关键词','No results. Try another keyword.')}</p>`;
};
$('#finder').onclick=()=>{
 query.value='';query.placeholder=L==='en'?'Find pages, customers, lessons or OEM numbers':'搜索功能、客户、课程或 OEM 号';
 searchDesk();picker.showModal();query.focus();$('#results').scrollTop=0;
};
query.oninput=searchDesk;
picker.addEventListener('click',e=>{
 if(e.target===picker){
   const rect=picker.getBoundingClientRect();
   if(e.clientY<rect.top||e.clientY>rect.bottom||e.clientX<rect.left||e.clientX>rect.right)picker.close();
 }
 if(!e.target.closest('#results a,#results button'))return;
 picker.close();
 if(e.target.closest('#findOEM')){
   for(const id of ['xb','xt','xl','xp'])$('#'+id).value='';
   $('#xq').value=query.value.trim();location.hash='lookup';doX();window.scrollTo(0,0);
 }
});
picker.onkeydown=e=>{
 const options=[...picker.querySelectorAll('#results a,#results button')];
 if(e.key==='Enter'&&e.target===query&&!e.isComposing){e.preventDefault();options[0]?.click()}
 if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault();
   (options[options.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)]||query).focus();
 }
};
addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('drawer')){drawer(false);$('#toggle').focus()}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!$('#ovl').classList.contains('on')){
   e.preventDefault();if(!picker.open)$('#finder').click();
 }
});
/* ---------- overlay + lightbox ---------- */
const openOv=html=>{$('#panel').innerHTML=html;$('#ovl').classList.add('on');$('#panel').focus();$('#panel').scrollTop=0;$('#ovl').scrollTop=0};
const closeOv=()=>{$('#ovl').classList.remove('on');$('#panel').replaceChildren()};
new MutationObserver(()=>{
 const shown=$('#ovl').classList.contains('on');
 for(const el of document.querySelectorAll('main, header, #rail'))el.inert=shown||(el.id==='rail'&&phone.matches&&!document.body.classList.contains('drawer'));
}).observe($('#ovl'),{attributes:true,attributeFilter:['class']});
$('#ovl').addEventListener('click',e=>{if(e.target.id==='ovl'||e.target.closest('[data-close]'))closeOv()});
const lb=$('#lb');
document.addEventListener('click',e=>{const z=e.target.closest('[data-zoom]');if(z){lb.querySelector('img').src=z.dataset.zoom;lb.classList.add('on')}});
lb.addEventListener('click',()=>lb.classList.remove('on'));
addEventListener('keydown',e=>{if(e.key==='Escape'){if(lb.classList.contains('on'))lb.classList.remove('on');else closeOv()}});

/* ---------- copy file name ---------- */
const fileBtn=k=>{const f=SH.FILES[k];if(!f)return'';return`<div class="file"><div><b>${b(f[1],f[2])}</b><div class="muted">四海皮带/${esc(f[0])}</div></div><button data-cp="${esc(f[0].split('/').pop())}">${b('复制文件名','Copy file name')}</button>${f[3]?`<a class="btn" href="#files" data-pages="${f[3]}">${b('看原页','View pages')}</a>`:''}</div>`};
document.addEventListener('click',async e=>{const c=e.target.closest('[data-cp]');if(c){try{await navigator.clipboard.writeText(c.dataset.cp);toast('已复制文件名，按 ⌘+空格 粘贴即可打开 · Copied: paste into Spotlight')}catch(x){toast('复制被拦截，请手动选择文件名 · Copy blocked')}}
 const p=e.target.closest('[data-pages]');if(p){closeOv();pageFilter=p.dataset.pages.split('-')[0];renderFiles()}});

/* ---------- SVG drawings ---------- */
const COL={cover:'#9a6b45',rub:'#2d2f2b',cord:'#e9e4d6',fib:'#6f7a68',side:'#55594f'};
const cords=(x0,x1,y,n)=>{let s='';for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/(n-1);s+=`<circle cx="${x}" cy="${y}" r="4.5" fill="${COL.cord}" stroke="#8b8678"/>`}return s};
const BELTSVG={
 wrap:`<svg viewBox="0 0 140 110"><polygon points="22,16 118,16 94,96 46,96" fill="${COL.rub}" stroke="${COL.cover}" stroke-width="7" stroke-linejoin="round"/>${cords(36,104,34,7)}</svg>`,
 raw:`<svg viewBox="0 0 140 110"><polygon points="22,16 118,16 94,96 46,96" fill="${COL.side}"/><line x1="22" y1="16" x2="118" y2="16" stroke="${COL.cover}" stroke-width="6"/><line x1="46" y1="96" x2="94" y2="96" stroke="${COL.cover}" stroke-width="6"/>${cords(36,104,34,7)}<text x="4" y="62" font-size="9" fill="currentColor">胶</text><text x="126" y="62" font-size="9" fill="currentColor">胶</text></svg>`,
 cog:`<svg viewBox="0 0 140 110"><rect x="8" y="22" width="124" height="34" fill="${COL.side}"/><line x1="8" y1="22" x2="132" y2="22" stroke="${COL.cover}" stroke-width="5"/>${[...Array(9)].map((_,i)=>`<rect x="${12+i*14}" y="56" width="8" height="22" fill="${COL.side}"/>`).join('')}<line x1="8" y1="36" x2="132" y2="36" stroke="${COL.cord}" stroke-width="3" stroke-dasharray="4 3"/><text x="8" y="98" font-size="10" fill="currentColor">侧视 side view</text></svg>`,
 band:`<svg viewBox="0 0 140 110"><rect x="8" y="12" width="124" height="12" fill="${COL.cover}"/><polygon points="10,24 68,24 54,92 24,92" fill="${COL.rub}" stroke="${COL.cover}" stroke-width="5"/><polygon points="72,24 130,24 116,92 86,92" fill="${COL.rub}" stroke="${COL.cover}" stroke-width="5"/>${cords(20,58,38,4)}${cords(82,120,38,4)}</svg>`,
 hex:`<svg viewBox="0 0 140 110"><polygon points="44,8 96,8 126,55 96,102 44,102 14,55" fill="${COL.rub}" stroke="${COL.cover}" stroke-width="7" stroke-linejoin="round"/>${cords(34,106,55,7)}</svg>`,
 rib:`<svg viewBox="0 0 140 110"><rect x="8" y="20" width="124" height="26" fill="${COL.rub}"/>${cords(16,124,32,10)}<polygon points="${[...Array(8)].map((_,i)=>`${8+i*15.5},46 ${15.75+i*15.5},74 ${23.5+i*15.5},46`).join(' ')}" fill="${COL.rub}"/><text x="8" y="96" font-size="10" fill="currentColor">截面 section</text></svg>`,
 tim:`<svg viewBox="0 0 140 110"><rect x="8" y="22" width="124" height="22" fill="${COL.rub}"/><line x1="8" y1="33" x2="132" y2="33" stroke="${COL.cord}" stroke-width="3" stroke-dasharray="5 2"/>${[...Array(8)].map((_,i)=>`<rect x="${12+i*15.5}" y="44" width="9" height="16" rx="2" fill="${COL.rub}"/>`).join('')}<text x="8" y="90" font-size="10" fill="currentColor">侧视 side view</text></svg>`,
};
const layerSVG=()=>`<svg viewBox="0 -70 320 380" class="layers" id="lyr">
 <g class="ly ly2" data-ly="2"><polygon points="40,54 280,54 218,244 102,244" fill="${COL.rub}"/></g>
 <g class="ly ly3" data-ly="3"><polygon points="78,160 242,160 214,236 106,236" fill="transparent"/>${[...Array(22)].map((_,i)=>{const x=95+(i%11)*13,y=172+Math.floor(i/11)*28+(i%3)*5;return`<line x1="${x}" y1="${y}" x2="${x+9}" y2="${y+2}" stroke="#c9d7b8" stroke-width="3" stroke-linecap="round"/>`}).join('')}</g>
 <g class="ly ly1" data-ly="1"><rect x="40" y="62" width="240" height="26" fill="transparent"/>${cords(52,268,75,11).replace(/r="4.5"/g,'r="9"')}</g>
 <g class="ly ly0" data-ly="0"><polygon points="30,40 290,40 222,250 98,250" fill="none" stroke="${COL.cover}" stroke-width="14" stroke-linejoin="round"/></g>
 ${SH.LAYERS.map((l,i)=>`<g class="lbl lbl${i}"><circle cx="304" cy="${[40,75,140,200][i]}" r="10" fill="var(--acc)"/><text x="304" y="${[44,79,144,204][i]}" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">${i+1}</text></g>`).join('')}
</svg>`;
const layerBlock=()=>`<div class="g2 layerbox"><div>${layerSVG()}<div class="row"><button id="lyx" class="pri">${b('拆开 / 合上','Explode / collapse')}</button><span class="muted">${b('点任意一层看说明','Tap a layer')}</span></div></div>
<div><ol class="lylist">${SH.LAYERS.map((l,i)=>`<li data-ly="${i}"><b>${b(l[0],l[1])}</b>${B(l[2],l[3])}</li>`).join('')}</ol>
<div class="soft">${B('记忆：<b>衣服、骨头、肉、筋</b> —— 包布是衣服，线绳是骨头，氯丁胶是肉，纤维是筋。','Memory: <b>jacket, bones, flesh, sinew</b>.')}</div>${img('wrap-structure','ph')}</div></div>`;
const bindLayers=root=>{const s=root.querySelector('#lyr');if(!s)return;root.querySelector('#lyx').onclick=()=>s.classList.toggle('exp');
 root.querySelectorAll('[data-ly]').forEach(g=>g.addEventListener('click',()=>{const i=g.dataset.ly;s.classList.add('exp');root.querySelectorAll('.ly,.lylist li').forEach(x=>x.classList.toggle('sel',x.dataset.ly===i))}))};
const lenSVG=()=>`<svg viewBox="0 0 420 200" class="lenfig"><rect x="20" y="20" width="380" height="160" rx="80" fill="none" stroke="#e8641c" stroke-width="4"/><rect x="36" y="36" width="348" height="128" rx="64" fill="none" stroke="#7fb046" stroke-width="4" stroke-dasharray="8 5"/><rect x="52" y="52" width="316" height="96" rx="48" fill="none" stroke="#3b6fb0" stroke-width="4"/>
<text x="210" y="14" text-anchor="middle" font-size="13" fill="#e8641c" font-weight="700">外周 Outside（最长）</text><text x="210" y="100" text-anchor="middle" font-size="13" fill="#7fb046" font-weight="700">节线 Pitch（线绳中心）</text><text x="210" y="124" text-anchor="middle" font-size="13" fill="#3b6fb0" font-weight="700">内周 Inside（最短）</text></svg>`;
const deckSVG=()=>`<svg viewBox="0 0 820 590" class="deck" id="deckSvg">
<text x="20" y="24" font-size="16" font-weight="700" fill="currentColor">① 俯视：刀盘皮带怎么绕 · Top view: belt routing</text>
<g data-part="deck"><rect x="80" y="112" width="660" height="230" rx="115" fill="var(--g2)" stroke="var(--line)" stroke-width="3"/><text x="110" y="330" font-size="13" fill="var(--mut)">刀盘 Deck</text></g>
<g data-part="belt"><path d="M376,72 L284,158 L168,240 A42,42 0 0 0 210,282 L410,304 L610,282 A42,42 0 0 0 652,240 L536,158 L444,72 A34,34 0 0 0 376,72 Z" fill="none" stroke="#9a6b45" stroke-width="10" stroke-linejoin="round"/></g>
<g data-part="pto"><circle cx="410" cy="72" r="30" fill="#2d2f2b"/><circle cx="410" cy="72" r="12" fill="#888"/><text x="452" y="52" font-size="13" fill="currentColor">PTO + 发动机轮</text></g>
<g data-part="idler"><circle cx="300" cy="165" r="20" fill="#555"/><circle cx="520" cy="165" r="20" fill="#555"/><text x="236" y="196" font-size="13" fill="currentColor">惰轮 Idler</text></g>
<g data-part="spul">${[[210,240],[410,262],[610,240]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="38" fill="#3a3d36"/><circle cx="${x}" cy="${y}" r="10" fill="#aaa"/>`).join('')}<text x="372" y="226" font-size="13" fill="#fff">主轴轮</text></g>
<g data-part="drive"><rect x="640" y="30" width="160" height="62" rx="10" fill="var(--card)" stroke="var(--line)"/><circle cx="672" cy="61" r="14" fill="#555"/><circle cx="768" cy="61" r="20" fill="#555"/><path d="M672,47 L768,41 M672,75 L768,81" stroke="#55594f" stroke-width="6"/><text x="648" y="108" font-size="12" fill="currentColor">行走皮带 → 变速箱</text></g>
<text x="20" y="384" font-size="16" font-weight="700" fill="currentColor">② 爆炸图：一个刀轴 · Exploded: one spindle</text>
<line x1="410" y1="398" x2="410" y2="580" stroke="var(--mut)" stroke-dasharray="5 5"/>
<g data-part="spul"><ellipse cx="410" cy="414" rx="72" ry="14" fill="#3a3d36"/><text x="500" y="418" font-size="13" fill="currentColor">主轴皮带轮 Spindle pulley</text></g>
<g data-part="spin"><ellipse cx="410" cy="462" rx="56" ry="10" fill="#9aa093"/><rect x="384" y="440" width="52" height="54" rx="6" fill="#c3c7bd" stroke="#888"/><text x="500" y="468" font-size="13" fill="currentColor">主轴总成 Spindle</text></g>
<g data-part="deck"><rect x="240" y="508" width="340" height="8" fill="var(--line)"/><text x="590" y="516" font-size="13" fill="var(--mut)">刀盘板 Deck</text></g>
<g data-part="blade"><rect x="220" y="532" width="380" height="14" rx="7" fill="#1e211c"/><text x="610" y="544" font-size="13" fill="currentColor">刀片 Blade</text></g>
<g data-part="bolt"><rect x="402" y="550" width="16" height="22" fill="#777"/><rect x="394" y="572" width="32" height="10" fill="#555"/><text x="440" y="580" font-size="13" fill="currentColor">螺栓 Bolt</text></g>
</svg>`;
const partCard=k=>{const p=SH.PARTS[k];return`<div class="partcard">${img(p[2],'ph')}<div><h3 style="margin-top:0">${b(p[0],p[1])}</h3>${B(p[3],p[4])}</div></div>`};
const bindDeck=root=>{const s=root.querySelector('#deckSvg');if(!s)return;const out=root.querySelector('#partOut');s.querySelectorAll('[data-part]').forEach(g=>g.addEventListener('click',()=>{s.querySelectorAll('[data-part]').forEach(x=>x.classList.toggle('sel',x.dataset.part===g.dataset.part));out.innerHTML=partCard(g.dataset.part)}));out.innerHTML=partCard('belt')};
const deckBlock=()=>`<div class="card" style="max-width:900px">${deckSVG()}</div><p class="muted">${b('点图上任意零件，看照片和作用','Tap any part for its photo and role')}</p><div id="partOut" style="max-width:900px"></div>`;

/* ---------- data: stages ---------- */
const STAGES=[
 {k:'s1',z:'1 找客户·调研',e:'1 Prospect research',items:[['web','找到目标品类产品页（保存链接+日期）','Product page found (link + date saved)'],['type','判断类型：经销商 / 品牌零售 / 主机厂','Type judged: distributor / brand-retail / OEM'],['entry','找到官方联系入口（邮箱/供应商申请页）','Official contact entry found'],['who','找到负责采购的人（Owner / Buyer / Category）','Person who sources belts identified']]},
 {k:'s2',z:'2 建立联系',e:'2 First contact',items:[['m1','首封邮件已发（一条事实+一项资料+一个小请求）','First email sent (1 fact + 1 deliverable + 1 small ask)'],['f3','第3个工作日跟进：确认是否找对人','Day-3 follow-up: right person?'],['f7','第7个工作日跟进：附一页型号对照表','Day-7 follow-up: one-page comparison'],['f14','第14个工作日：确认时机后暂停','Day-14: ask timing, then pause'],['call','电话/视频接触（可选）','Phone / video contact (optional)']]},
 {k:'s3',z:'3 需求确认',e:'3 Needs confirmed',items:[['oem','型号 / OEM号 / 品牌及来源','Part no. / OEM / brand and source'],['len','长度口径：外周 / 内周 / 节线长','Length reference: outside / inside / pitch'],['dwg','图纸或规格认可（版本号）','Drawing or spec approved (revision)'],['qty','数量、MOQ、倍数','Quantity, MOQ, multiples'],['pack','包装、纸套、标签、箱量','Packing, sleeve, labels, carton qty'],['dest','目的地、发货/到货日期','Destination, ship / arrival date'],['appr','试单需要谁批准（技术/商务/准入）','Who approves a trial order']]},
 {k:'s4',z:'4 报价',e:'4 Quotation',items:[['cost','成本与毛利核算（按毛利率，不是加价率）','Cost & margin checked (margin, not markup)'],['qv','报价单编号+版本号','Quote number + version'],['inc','贸易术语+准确地点（FOB/FCA/EXW…）','Incoterm + exact place'],['pay','付款条件（如30%订金/70%发货前）','Payment terms (e.g. 30/70)'],['val','报价有效期、交期起算条件','Validity, lead-time start condition'],['smp','样品（如需要）','Samples (if needed)']]},
 {k:'s5',z:'5 成交下单',e:'5 PO & order',items:[['po','收到客户PO','Customer PO received'],['diff','PO与报价/图纸逐项核对，差异已关闭','PO vs quote/drawing checked, gaps closed'],['oc','发出订单确认','Order confirmation sent'],['dep','订金到账（财务确认）','Deposit received (finance confirmed)']]},
 {k:'s6',z:'6 生产与交付',e:'6 Production & shipping',items:[['hand','交接技术/生产（引用文件版本）','Handover to tech/production (with versions)'],['lbl','包装、箱唛、标签稿客户书面批准','Packing, marks, labels approved in writing'],['prog','生产节点：计划vs实际，按时更新客户','Milestones: plan vs actual, customer updated'],['qc','检验与验货照片/视频','Inspection records + photos/video'],['docs','发票CI、装箱单PL、运输单据互相对得上','CI, PL and B/L consistent'],['ship','订舱 / 提货 / 实际发运','Booking / pickup / shipped']]},
 {k:'s7',z:'7 收款',e:'7 Payment',items:[['bal','尾款到账并对账','Balance received & reconciled'],['rel','单据放行','Documents released']]},
 {k:'s8',z:'8 售后与复购',e:'8 After-sales & reorder',items:[['arr','到货确认：箱数、外观、短少、破损','Arrival check: cartons, damage, shortage'],['use','约定日期确认使用反馈','Usage feedback on agreed date'],['cmp','客诉（如有）：定位→证据→原因→方案→验证关闭','Complaint: locate → evidence → cause → fix → verify'],['next','记录下次补货评估日期','Next replenishment review date set'],['arch','PO、报价、图纸、质检、单证归档','PO, quote, drawing, QC, docs archived']]},
];
const OFF=[{k:'hold',z:'暂停/无回复',e:'Paused / no reply'},{k:'lost',z:'流失/拒绝',e:'Lost / declined'}];
const ALLST=[...STAGES,...OFF];
const stName=k=>{const s=ALLST.find(x=>x.k===k)||STAGES[0];return b(s.z,s.e)};
const CTYPES=[['dist','经销商/批发商','Distributor / wholesaler'],['brand','品牌/零售渠道','Brand / retail'],['oem','主机厂/配套厂','OEM / equipment maker'],['other','其他/待确认','Other / unconfirmed']];

/* ---------- storage ---------- */
let customers={},progress={},compNotes={},db=null;
try{customers=JSON.parse(localStorage.getItem('sh-cust')||'{}');progress=JSON.parse(localStorage.getItem('sh-prog')||'{}');compNotes=JSON.parse(localStorage.getItem('sh-comp')||'{}')}catch(e){}
const cacheLocal=()=>{try{localStorage.setItem('sh-cust',JSON.stringify(customers));localStorage.setItem('sh-prog',JSON.stringify(progress));localStorage.setItem('sh-comp',JSON.stringify(compNotes))}catch(e){}};
const saveCust=async c=>{c.updated=new Date().toISOString();customers[c.id]=c;cacheLocal();if(db){try{await db.doc('customers/'+c.id).set(c)}catch(e){toast('保存失败 Save failed')}}renderAll()};
const delCust=async id=>{delete customers[id];cacheLocal();if(db){try{await db.doc('customers/'+id).delete()}catch(e){}}renderAll()};
let progT;const saveProg=()=>{cacheLocal();clearTimeout(progT);progT=setTimeout(async()=>{if(db){try{await db.doc('meta/progress').set({done:progress})}catch(e){}}},400)};
let compT;const saveComp=()=>{cacheLocal();clearTimeout(compT);compT=setTimeout(async()=>{if(db){try{await db.doc('meta/comp').set({notes:compNotes})}catch(e){}}},800)};
let storeOK=null;const storeMsg=()=>storeOK?b('数据已云端保存，换设备打开也在','Saved to the cloud: same data on any device'):storeOK===false?b('数据保存在本浏览器（换电脑或清缓存会丢失）','Saved in this browser only (lost on another device or if cache is cleared)'):b('正在连接存储…','Connecting storage…');
const setStore=v=>{storeOK=v;
 $('#storage').innerHTML=`<details><summary>${icon(v?'cloud-check':'database')}<span>${v?b('云端存储','Cloud storage'):b('本地存储','Local storage')}</span>${icon('circle-help')}</summary>${storeMsg()}</details>`;
 document.querySelectorAll('.storeMsg').forEach(el=>el.innerHTML=storeMsg())};
(async()=>{try{const d=await window.claude?.use?.('db');if(!d){setStore(false);return}db=d;
 const tm=setTimeout(()=>setStore(false),10000);
 db.collection('customers').onSnapshot(s=>{clearTimeout(tm);if(s.metadata?.fromCache&&!s.docs.length)return;const n={};s.docs.forEach(x=>n[x.id]=x.data());customers=n;cacheLocal();setStore(true);renderAll()},()=>{clearTimeout(tm);db=null;setStore(false)});
 db.doc('meta/progress').onSnapshot(s=>{if(s.exists){progress={...(s.data().done||{})};cacheLocal();renderLearn();renderHome();renderExamHead()}},()=>{});
 db.doc('meta/comp').onSnapshot(s=>{if(s.exists){compNotes={...(s.data().notes||{})};cacheLocal();if(!document.activeElement?.dataset?.cn)renderComp()}},()=>{});
}catch(e){setStore(false)}})();

/* ---------- learning path ---------- */
const LEARN=[
 {z:'第1周 · 第1–2天：认识公司和产品全景',e:'Week 1 · Day 1–2: Company and product map',t:[
  ['l1','读《浙江四海割草机皮带及配件手册》全部6页','Read the 6-page Sihai manual'],
  ['l2','看产品思维导图：传动带 + 割草机配件两大块','Study the product map: belts + mower accessories'],
  ['l3','记住业务重点：主线=包布带，核心=标准带，增长=配件','Know the priorities: wrapped, standard, accessories'],
  ['l4','拆解包布带四层结构（可交互）','Take apart the 4-layer wrapped belt (interactive)'],
  ['l5','记住包布带型号规格：3L/4L/5L/HA/HB/AA/BB','Learn the wrapped sections']]},
 {z:'第1周 · 第3–5天：学会识别割草机皮带',e:'Week 1 · Day 3–5: Identify mower belts',t:[
  ['l6','OEM号 → 型号 + 长度的识别方法','OEM number → section + length'],
  ['l7','看懂对照表：OEM / SIZE / TYPE','Read the cross reference'],
  ['l8','用「OEM查询」练习查号','Practise in OEM lookup'],
  ['l9','分清外周 / 内周 / 节线长','Outside / inside / pitch length'],
  ['l10','独立完成一次识别练习','Do one identification on your own']]},
 {z:'第2周：其他产品线、配件和证书',e:'Week 2: Other lines, accessories and certificates',t:[
  ['l11','切边带 vs 包布带：AX/BX、A-R/B-R','Raw edge vs wrapped'],
  ['l12','多楔带 PH/PJ/PK/PL/PM','Ribbed belts PH–PM'],
  ['l13','配件全家福 + 刀盘爆炸图','Accessories + exploded deck'],
  ['l14','4本GANCO配件目录各是什么','The 4 GANCO accessory books'],
  ['l15','起订量（模具表）','MOQs (mould table)'],
  ['l16','证书：各能证明什么','Certificates: what each proves'],
  ['l16x','★ 第2周末综合考试：全对 = Ready to sell','★ Week-2 final exam: all correct = ready to sell']]},
 {z:'第3周：外贸全流程（培训PPT 88页 + 录音）',e:'Week 3: Export flow (88-slide deck + recording)',t:[
  ['l17','第2章 客户筛选与联系人（第5–14页）','Ch.2 Screening customers (slides 5–14)'],
  ['l18','第3章 邮件、电话与跟进 Day3/7/14（第15–27页）','Ch.3 Email, calls, follow-ups (15–27)'],
  ['l19','第4章 需求确认与报价：4L104案例（第28–42页）','Ch.4 Needs & quote (28–42)'],
  ['l20','第5章 订单评审与生产（第44–52页）','Ch.5 Order review & production (44–52)'],
  ['l21','第6章 包装、标签、木托 ISPM15（第53–64页）','Ch.6 Packing, labels, pallets (53–64)'],
  ['l22','第7章 贸易术语、运输、单证（第65–75页）','Ch.7 Incoterms, freight, documents (65–75)'],
  ['l23','第8章 售后、复购与闭环（第76–88页）','Ch.8 After-sales & reorders (76–88)'],
  ['l24','录音Q&A：换供应商约15%价差、试单约20%、多为FOB/EXW','Q&A takeaways'],
  ['l25','用「计算工具」把4L104案例自己算一遍','Recompute the 4L104 case']]},
 {z:'第4周起：开始实战',e:'Week 4 on: Start doing it',t:[
  ['l26','在「客户跟进」建30家目标客户','Add 30 target accounts'],
  ['l27','每家发首封邮件，跟进日自动排好','Send first emails; follow-ups auto-scheduled'],
  ['l28','每天早上看总览，晚上更新下一步','Daily: Today list, then update next steps'],
  ['l29','每周复盘：3个停滞机会 + 3个在执行订单','Weekly review'],
  ['l30','第一个询盘：按需求确认清单问完再报价','First enquiry: finish the checklist before quoting']]},
];
const allTasks=LEARN.flatMap(w=>w.t);
const renderLearn=()=>{
 const n=allTasks.filter(t=>progress[t[0]]).length;
 $('#learn').innerHTML=`<h1>${b('新人学习路径','Learning path for a new rep')}</h1>
 ${B('第1–2周每一项都能点开：有图解、要点、原资料和小测验，测验全对自动打勾。第2周末是综合考试。','Every week 1–2 item opens a lesson with visuals, key points, source files and a quiz; all correct ticks it. Week 2 ends with the final exam.')}
 <div class="row" style="margin:14px 0"><div style="flex:1"><div class="bar"><i style="width:${n/allTasks.length*100}%"></i></div></div><b>${n} / ${allTasks.length}</b></div>
 ${LEARN.map(w=>`<div class="week"><h3>${b(w.z,w.e)}</h3>${w.t.map(t=>{const has=SH.LESSONS[t[0]]||t[0]==='l16x';return`<div class="task ${progress[t[0]]?'done':''}"><input type="checkbox" aria-label="done" data-p="${t[0]}" ${progress[t[0]]?'checked':''}>${has?`<button class="tlink" data-lesson="${t[0]}">${b(t[1],t[2])}<span class="go">${b('开始学 →','Open →')}</span></button>`:`<div>${b(t[1],t[2])}</div>`}</div>`}).join('')}</div>`).join('')}`;
};
document.addEventListener('change',e=>{const p=e.target.dataset?.p;if(p){progress[p]=e.target.checked;if(!e.target.checked)delete progress[p];saveProg();renderLearn();renderHome()}});

/* ---------- lessons ---------- */
const optTxt=o=>Array.isArray(o)?b(o[0],o[1]):esc(o);
const quizHTML=(qs,name)=>qs.map((x,i)=>`<fieldset class="q" data-q="${i}" data-a="${x.a}"><legend>${i+1}. ${b(x.z,x.e)}</legend>${x.o.map((o,j)=>`<label class="opt"><input type="radio" name="${name}${i}" value="${j}"> ${optTxt(o)}</label>`).join('')}<div class="fb"></div><div class="xp" hidden>${x.xz?B(x.xz,x.xe):''}</div></fieldset>`).join('');
const gradeQuiz=(root,qs)=>{let ok=0;root.querySelectorAll('fieldset.q').forEach((f,i)=>{const v=f.querySelector('input:checked');const r=v&&+v.value===qs[i].a;if(r)ok++;f.classList.toggle('right',!!r);f.classList.toggle('wrong',!r);f.querySelector('.fb').innerHTML=r?b('✓ 正确','✓ Correct'):b('✗ 正确答案：','✗ Answer: ')+optTxt(qs[i].o[qs[i].a]);f.querySelector('.xp').hidden=false});return ok};
const openLesson=id=>{if(id==='l16x'){location.hash='exam';return}
 const Ls=SH.LESSONS[id],t=allTasks.find(x=>x[0]===id);
 const extra=[Ls.layers?layerBlock():'',Ls.lenfig?`<div class="card">${lenSVG()}</div>`:'',Ls.belts?`<div class="bgrid">${Ls.belts.map(k=>beltCard(SH.BELTS.find(x=>x.k===k))).join('')}</div>`:'',Ls.map?`<p><a href="#products" data-close>${b('→ 去产品知识页，点可点击的产品地图','→ Open the clickable product map')}</a></p>`:'',Ls.explode?`<p><a href="#products" data-close data-jump="deckSec">${b('→ 打开刀盘爆炸图','→ Open the exploded deck view')}</a></p>`:'',Ls.lookup?`<p><a href="#lookup" data-close>${b('→ 打开OEM查询练习','→ Open OEM lookup')}</a></p>`:''].join('');
 openOv(`<div class="row"><h2 style="margin:0;flex:1">${b(t[1],t[2])}</h2><button data-close>${b('关闭','Close')}</button></div>
 <div class="soft" style="margin:12px 0"><b>${b('学习目标：','Goal: ')}</b>${bp(Ls.goal)}</div>
 <h3>${b('要点','Key points')}</h3><ul class="pts">${Ls.pts.map(p=>`<li>${B(p[0],p[1])}</li>`).join('')}</ul>
 ${extra}
 ${Ls.img&&!Ls.layers?`<div class="imgs">${Ls.img.map(k=>img(k,'ph')).join('')}</div>`:''}
 ${Ls.files?`<h3>${b('原资料（在你电脑的“四海皮带”文件夹里）','Source files (in your 四海皮带 folder)')}</h3>${Ls.files.map(fileBtn).join('')}`:''}
 ${Ls.page?`<div class="imgs">${pageImgs(Ls.page).slice(0,3).map(p=>`<img src="pages/${p}.webp" alt="" loading="lazy" data-zoom="pages/${p}.webp" class="pg">`).join('')}</div>`:''}
 <h3>${b('小测验','Quick quiz')}</h3><form id="lq">${quizHTML(Ls.quiz,'lq')}<div class="row"><button class="pri" type="submit">${b('交卷','Check')}</button><span id="lqr"></span></div></form>`);
 bindLayers($('#panel'));
 $('#lq').onsubmit=e=>{e.preventDefault();const ok=gradeQuiz($('#lq'),Ls.quiz);if(ok===Ls.quiz.length){progress[id]=true;saveProg();renderLearn();renderHome();$('#lqr').innerHTML=`<b class="okc">${b('全对！已打勾 ✓','All correct, ticked ✓')}</b>`}else $('#lqr').innerHTML=b(`对了 ${ok}/${Ls.quiz.length}，再看看要点`,`${ok}/${Ls.quiz.length} right, review and retry`)};
};
document.addEventListener('click',e=>{const l=e.target.closest('[data-lesson]');if(l)openLesson(l.dataset.lesson);const j=e.target.closest('[data-jump]');if(j)setTimeout(()=>document.getElementById(j.dataset.jump)?.scrollIntoView(),80)});

/* ---------- products ---------- */
const WR=[['3L','9.7','5.6','40°','318–3900','3/8″'],['4L','12.7','7.9','40°','432–11000','1/2″'],['5L','16.7','9.7','40°','508–21000','5/8″'],['HA','13','8','40°','420–3000',''],['HB','17','11','40°','580–6000',''],['AA','13','10','40°','1500–4750',''],['BB','17','13','40°','1800–5800','']];
const RE=[['AX',b('齿形切边','Cogged'),'13','8','600–3500'],['BX',b('齿形切边','Cogged'),'17','11','600–4500'],['A-R',b('切边无齿','Plain'),'13','8','500–4000'],['B-R',b('切边无齿','Plain'),'17','11','650–5000']];
const RIB=[['PH','1.60','≈2.5',b('家电、医疗器械、机床、小型输送','Appliances, medical, machine tools')],['PJ','2.34','≈3.3',b('小型压缩机、搅拌机、白电、小工具','Small compressors, mixers, white goods')],['PK','3.56','≈4.6',b('风机、空调、混凝土锯、洗衣设备','Fans, A/C, concrete saws, washers')],['PL','4.70','≈7.5',b('压缩机（>30kW）、工业洗衣机','Compressors >30 kW, industrial washers')],['PM','9.40','≈13.0',b('造纸、农机、甘蔗机械','Paper, farm, sugar cane')]];
const MOQ=[['Z','50'],['A','40'],['B','30'],['XPZ / ZX / 3VX','50'],['XPA','40'],['XPB / 5VX','30'],['XPC','20'],['AV10 / ZX','50'],['AV13 / AX','40'],['AV15','35'],['AV17 / BX','30'],['AV22 / CX','20'],['PK','150 ribs'],['PL','110 ribs'],['PJ','230 ribs'],['PH','400 ribs']];
const CERTS=[['ISO 9001:2015',b('质量管理体系。客户问工厂质量体系时发。','Quality management system.')],['浙江制造',b('区域品质认证（包布经典三角带B系列）。','Zhejiang Made quality mark (wrapped classical B).')],['CE-RoHS / EU RoHS',b('橡胶带有害物质测试报告，欧洲客户常要。','RoHS test reports for EU buyers.')],['EU REACH',b('欧盟化学物质测试报告。','EU chemical test report.')],['RMA IP-20-2007',b('美国经典三角带 A/B/C/D 尺寸标准（标准文件）。','US standard, classical A–D.')],['RMA IP-23 2009',b('美国轻型带 2L/3L/4L/5L 标准 —— 割草机皮带的型号体系。','US standard for 2L–5L, the mower belt system.')]];
const beltCard=x=>`<div class="bcard ${x.star?'star':''}"><div class="bsvg">${BELTSVG[x.svg]}</div><h3>${b(x.z,x.e)}</h3><p class="hook">“${b(x.hook[0],x.hook[1])}”</p>${B('<b>长相：</b>'+x.look[0],'<b>Looks:</b> '+x.look[1])}${B('<b>为什么用：</b>'+x.why[0],'<b>Why:</b> '+x.why[1])}<p><span class="pill">${esc(x.sihai)}</span></p>${x.img?img(x.img,'ph sm'):''}</div>`;
let mapPath=[0,0];
const nodeAt=p=>{let n={kids:SH.MAP},out=[];for(const i of p){n=n.kids?.[i];if(!n)break;out.push(n)}return out};
const renderMap=()=>{const nodes=nodeAt(mapPath);const cur=nodes[nodes.length-1];
 const col=(list,depth)=>`<div class="mcol">${list.map((n,i)=>`<button class="mnode ${mapPath[depth]===i?'on':''} ${n.k==='wrap'?'hot':''}" data-m="${depth}:${i}">${b(n.z,n.e)}${n.kids?' ›':''}</button>`).join('')}</div>`;
 let cols=col(SH.MAP,0);nodes.forEach((n,d)=>{if(n.kids)cols+=col(n.kids,d+1)});
 const belt=cur?.belt&&SH.BELTS.find(x=>x.k===cur.belt);
 $('#mapBox').innerHTML=`<div class="mcols">${cols}</div><div class="mdetail">${cur?`<h3 style="margin-top:0">${b(cur.z,cur.e)}</h3>${cur.d?B(cur.d[0],cur.d[1]):''}<div class="row" style="align-items:flex-start">${cur.img?img(cur.img,'ph md'):''}${belt?`<div class="bsvg" style="width:150px">${BELTSVG[belt.svg]}</div>`:''}</div>${belt?`<p class="hook">“${b(belt.hook[0],belt.hook[1])}”</p>`:''}${cur.k==='deck'?`<p><a href="#products" data-jump="deckSec">${b('→ 看刀盘爆炸图','→ See exploded deck')}</a></p>`:''}`:''}</div>`};
document.addEventListener('click',e=>{const m=e.target.closest('[data-m]');if(m){const[d,i]=m.dataset.m.split(':').map(Number);mapPath=[...mapPath.slice(0,d),i];renderMap()}});
const renderProducts=()=>{$('#products').innerHTML=`
<h1>${b('产品知识','Product knowledge')}</h1>
${B('从上到下：先看产品地图建立全局，再看7种皮带怎么区分，然后拆开包布带、拆开刀盘，最后是规格表和配件图库。所有规格来自四海/GANCO目录和模具表，报价前以工厂确认为准。','Top to bottom: product map, how the 7 belt types differ, the wrapped belt taken apart, the deck taken apart, then specs and the accessory gallery. Specs are from the Sihai/GANCO catalogues and mould table; confirm with the factory before quoting.')}
<div class="scroll jump">${[['mapSec','产品地图','Product map'],['beltSec','7种皮带对比','7 belt types'],['wrapSec','包布带拆解','Wrapped belt'],['deckSec','刀盘爆炸图','Exploded deck'],['specSec','规格表','Specs'],['accSec','配件图库','Accessories'],['certSec','证书','Certificates']].map(x=>`<a href="#products" data-jump="${x[0]}">${b(x[1],x[2])}</a>`).join('')}</div>
<h2 id="mapSec">${b('① 可点击的产品地图','① Clickable product map')}</h2>${B('一级 → 二级 → 三级，点一下就展开，右边显示图片和说明。橙色是主线。','Tap to drill down; photos and notes appear on the right. Orange = main line.')}
<div class="mapwrap" id="mapBox"></div>
<h2 id="beltSec">${b('② 7种皮带，一眼分清','② Seven belt types at a glance')}</h2>
${B('先看截面图，再记那一句话。分辨顺序：<b>有没有包布 → 有没有齿 → 是不是连在一起/双面 → 是不是扁平多楔 → 是不是带齿啮合</b>。','Look at the section, then remember the one-liner. Ask in order: <b>covered? cogs? joined / double? flat with ribs? toothed?</b>')}
<div class="bgrid">${SH.BELTS.map(beltCard).join('')}</div>
<div class="scroll"><table class="stack cmp"><thead><tr><th>${b('类型','Type')}</th><th>${b('外面有布？','Fabric cover?')}</th><th>${b('底部','Underside')}</th><th>${b('能离合打滑？','Clutch slip?')}</th><th>${b('四海型号','Sihai sections')}</th></tr></thead><tbody>
${[['包布带','Wrapped','✓✓','V','✓✓','3L 4L 5L'],['切边无齿','Raw plain',b('仅上下','top/bottom'),'V','△','A-R B-R'],['齿形切边','Raw cogged',b('仅顶','top'),b('齿','cogs'),'△','AX BX'],['联组带','Banded','✓','V×n','✓','HA HB'],['双面带','Double V','✓','V+V','✓','AA BB'],['多楔带','Poly V','—',b('多小楔','ribs'),'—','PH–PM'],['同步带','Timing','—',b('齿','teeth'),b('不打滑','no slip'),'3M–14M']].map(r=>`<tr><td><b>${b(r[0],r[1])}</b></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td></tr>`).join('')}</tbody></table></div>
<p class="note">${b('“为什么用”一栏是通用的皮带工程常识，帮助理解；具体选型以客户图纸和工厂建议为准。','The “why” notes are general belt engineering to aid memory; actual selection follows the drawing and factory advice.')}</p>
<h2 id="wrapSec">${b('③ 拆开一根包布带','③ Take a wrapped belt apart')}</h2>${layerBlock()}
<h3>${b('卖点','Selling points')}</h3><div class="grid">${[['自研氯丁胶配方，抗疲劳','In-house CR compound, fatigue-resistant'],['芳纶线绳，拉伸小，适应频繁启停和离合','Aramid cord: low stretch, handles clutching'],['专有帆布+特殊包布，接头强化，减少开裂','Proprietary cover, reinforced joint'],['轻薄、弯曲性能好，适配多轮系','Thin and flexible for multi-pulley drives'],['批次间长度高度一致','Consistent length batch to batch'],['快速打样、短交期，对标进口品牌直接替换','Fast samples, short lead, OEM drop-in']].map(x=>`<div class="soft">${B(x[0],x[1])}</div>`).join('')}</div>
<h3>${b('6种颜色 · 5类应用','6 colours · 5 applications')}</h3>${img('colors','ph wide')}
<div class="apps">${[['app-ztr','零转向割草机','Zero-turn'],['app-riding','骑乘式','Riding / tractor'],['app-walk','手推式','Walk-behind'],['app-rc','遥控割草机','RC mower'],['app-snow','吹雪机','Snow blower']].map(a=>`<figure>${img(a[0])}<figcaption>${b(a[1],a[2])}</figcaption></figure>`).join('')}</div>
<h2 id="deckSec">${b('④ 割草机刀盘爆炸图','④ Exploded mower deck')}</h2>${B('皮带、带轮、惰轮、主轴、刀片怎么配合 —— 点任意零件。','How belt, pulleys, idlers, spindles and blades fit together: tap any part.')}${deckBlock()}
<h2 id="specSec">${b('⑤ 规格表','⑤ Specifications')}</h2>
<h3>${b('包布三角带（干布带）','Wrapped V-belt')}</h3>
<div class="scroll"><table class="stack"><thead><tr><th>${b('型号','Section')}</th><th>${b('英寸顶宽','Inch width')}</th><th>${b('顶宽 mm','Top width mm')}</th><th>${b('厚度 mm','Thick. mm')}</th><th>${b('角度','Angle')}</th><th>${b('长度 mm','Length mm')}</th></tr></thead><tbody>${WR.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[5]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</tbody></table></div>
<div class="sizes">${WR.slice(0,3).map(r=>`<div><div class="sz" style="width:${parseFloat(r[1])*7}px;height:${parseFloat(r[2])*7}px"></div><b>${r[0]}</b> ${r[5]}</div>`).join('')}<span class="muted">${b('按比例的截面大小','Sections to scale')}</span></div>
<p class="note">${b('手册文字另写“全规格350–6000mm”，具体长度以工厂确认为准。','The manual text also says 350–6000 mm overall; confirm with the factory.')}</p>
<h3>${b('切边带','Raw edge belts')}</h3><div class="g2"><div class="scroll"><table class="stack"><thead><tr><th>${b('型号','Section')}</th><th>${b('类型','Type')}</th><th>${b('顶宽','Width')}</th><th>${b('厚度','Thick.')}</th><th>${b('长度 mm','Length mm')}</th></tr></thead><tbody>${RE.map(r=>`<tr>${r.map((c,i)=>`<td>${i?c:'<b>'+c+'</b>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="imgs">${img('cogged','ph')}${img('rawedge','ph')}</div></div>
<h3>${b('多楔带','Ribbed belts')}</h3><div class="g2"><div class="scroll"><table class="stack"><thead><tr><th>${b('型号','Profile')}</th><th>${b('楔距 mm','Pitch mm')}</th><th>${b('高度','Height')}</th><th>${b('应用','Use')}</th></tr></thead><tbody>${RIB.map(r=>`<tr>${r.map((c,i)=>`<td>${i?c:'<b>'+c+'</b>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div>${img('ribbed','ph')}</div></div>
<h3>${b('起订量 MOQ（条）','MOQ (pcs)')}</h3><div class="moq">${MOQ.map(r=>`<div><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}</div>
<p class="note">${b('来自《模具表》2026-04。规律：型号越粗，起订量越小。','From the 2026-04 mould table. Bigger section, smaller MOQ.')}</p>
<h2 id="accSec">${b('⑥ 配件图库（GANCO）','⑥ Accessory gallery (GANCO)')}</h2>
<div class="g2"><div>${img('deck','ph')}${B('刀盘套件：刀片 + 主轴 + 皮带 + 惰轮 + 皮带轮。','Deck kit: blades, spindles, belt, idlers, pulleys.')}</div><div>${img('blade-process','ph')}${B('刀片：40MnB硼钢；磨刃 → 热处理 → 急冷 → 粉末喷涂；HRC 48–52，CNC磨刃25–30°，动平衡。','Blades: 40MnB; sharpen → heat treat → quench → powder coat; HRC 48–52.')}${img('blade-holes','ph')}</div></div>
<div class="gal">${SH.ACC.map(a=>`<figure>${img(a[0])}<figcaption>${b(a[1],a[2])}</figcaption></figure>`).join('')}</div>
<h3>${b('四海皮带适配的主机品牌','OEM brands Sihai belts fit')}</h3>${img('brands','ph wide')}
<h2 id="certSec">${b('⑦ 证书与标准','⑦ Certificates and standards')}</h2><div class="grid">${CERTS.map(c=>`<div class="card"><h3 style="margin-top:0">${c[0]}</h3>${c[1]}</div>`).join('')}</div>
${fileBtn('cert')}`;
 renderMap();bindLayers($('#products'));bindDeck($('#products'));};
document.addEventListener('click',e=>{const j=e.target.closest('.jump [data-jump]');if(j){e.preventDefault();document.getElementById(j.dataset.jump)?.scrollIntoView({behavior:'smooth'})}});

/* ---------- OEM lookup ---------- */
const TYPES={'1':['包布','Wrapped / covered'],'2':['切边','Raw edge'],'3':['齿形','Cogged'],'4':['双面/六角','Double V (hex)'],'5':['联组','Banded'],'6':['多楔','Multi-ribbed'],'–':['未标注','Not specified'],'':['未标注','Not specified']};
let X=null,xLoading=false;
const norm=s=>String(s).toUpperCase().replace(/[^A-Z0-9]/g,'');
const loadX=async()=>{if(X||xLoading)return;xLoading=true;const st=$('#xstat');
 try{const r=await fetch('xref.json');const rd=r.body.getReader();let n=0,parts=[];for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;if(st)st.textContent=Math.round(n/1024)+' KB…'}
 X=JSON.parse(new TextDecoder().decode(await new Blob(parts).arrayBuffer()));X.forEach(e=>{e.k=norm(e.o+' '+e.x)});
 const bs=[...new Set(X.map(e=>e.b))].sort();$('#xb').innerHTML=`<option value="">全部品牌 All brands</option>`+bs.map(x=>`<option>${esc(x)}</option>`).join('');
 if(st)st.textContent='';doX()}catch(e){xLoading=false;if(st)st.textContent='加载失败 Load failed'}};
const frac=s=>{s=String(s).trim().replace(/[″"”]/g,'');let m=s.match(/^(\d+)[- ](\d+)\/(\d+)$/);if(m)return +m[1]+m[2]/m[3];m=s.match(/^(\d+)\/(\d+)$/);if(m)return m[1]/m[2];return parseFloat(s)};
const idConv=()=>{const w=frac($('#iw').value),l=frac($('#il').value);const sec={0.375:'3L',0.5:'4L',0.625:'5L'}[w]||(w?'?':'');$('#iout').textContent=(sec?sec+' · ':'')+(l?l+' in = '+(l*25.4).toFixed(1)+' mm':'')};
const doX=(page=0)=>{if(!X)return;const q=norm($('#xq').value),br=$('#xb').value,t=$('#xt').value,p=$('#xp').value,l=parseFloat($('#xl').value);
 let r=X.filter(e=>(!q||e.k.includes(q)||norm(e.d).includes(q))&&(!br||e.b===br)&&(!t||e.t===t||(t==='–'&&!e.t))&&(!p||e.p===p)&&(!l||(e.in&&Math.abs(e.in-l)<=0.5)));
 const size=25,tot=r.length;
 if(!Number.isInteger(page))page=0;
 const start=page*size;
 r=r.slice(start,start+size);
 const pager=tot>size?`<div class="pager">
  <button data-page="${page-1}" ${page===0?'disabled':''}>${b('上一页','Prev')}</button>
  <span>${page+1} / ${Math.ceil(tot/size)}</span>
  <button data-page="${page+1}" ${start+size>=tot?'disabled':''}>${b('下一页','Next')}</button>
 </div>`:'';
 $('#xres').innerHTML=`<div class="resultHead"><span class="muted">${b(`共 ${tot} 条`,`${tot} results`)}</span>${pager}</div>`+(r.length?`<div class="scroll"><table class="stack res"><thead><tr><th>OEM</th><th>${b('品牌','Brand')}</th><th>${b('尺寸 / 型号','Size / section')}</th><th>${b('类型','Type')}</th><th>${b('说明','Detail')}</th><th>${b('互换号','Also replaces')}</th></tr></thead><tbody>${r.map(e=>{const ty=TYPES[e.t]||TYPES[''];return`<tr><td>${esc(e.o)}</td><td>${esc(e.b)}</td><td>${e.in?`${e.p?'<b>'+esc(e.p)+'</b> · ':''}${e.in}″ = ${(e.in*25.4).toFixed(1)} mm`:'—'}</td><td>${esc(e.t||'–')} ${b(ty[0],ty[1])}</td><td>${esc(e.d)}</td><td class="muted">${esc(e.x)}</td></tr>`}).join('')}</tbody></table></div>${pager}`:`<div class="soft">${b('没有匹配的记录。请检查编号或清空筛选条件。','No matches. Check the number or clear the filters.')}</div>`);};
$('#lookup').addEventListener('click',e=>{
 const button=e.target.closest('[data-page]');
 if(button){doX(Number(button.dataset.page));$('#xres').scrollIntoView()}
});
const renderLookup=()=>{$('#lookup').innerHTML=`<h1>${b('OEM号查询','OEM cross-reference lookup')}</h1>
${B('数据来自《SIHAI Mower Belt Cross Reference》（2,361行）。输入任意OEM号、Oregon/Stens号或尺寸。结果只是线索：最终要和客户确认机型、长度口径和图纸。','From the SIHAI Mower Belt Cross Reference (2,361 rows). Type any OEM, Oregon or Stens number, or a size. Results are leads only.')}
<div class="card" style="margin-top:14px"><div class="f2">
<label>${b('OEM号 / 关键词','OEM no. / keyword')}<input id="xq" placeholder="754-04060 / 532144959"></label>
<label>${b('品牌','Brand')}<select id="xb"><option value="">…</option></select></label>
<label>${b('类型','Type')}<select id="xt"><option value="">全部 All</option>${Object.entries(TYPES).slice(0,7).map(([k,v])=>`<option value="${k}">${k} · ${v[0]} ${v[1]}</option>`).join('')}</select></label>
<label>${b('型号 + 长度(英寸)','Section + length (in)')}<div class="row" style="flex-wrap:nowrap"><select id="xp" style="width:6em"><option value="">—</option><option>3L</option><option>4L</option><option>5L</option></select><input id="xl" inputmode="decimal" placeholder="92.5"></div></label>
</div><div class="row"><div class="muted" id="xstat"></div><button id="resetLookup">${b('清空筛选','Clear filters')}</button></div></div>
<div id="xres" style="margin-top:12px"></div>
<h2>${b('不在表里？手动识别','Not listed? Identify it by hand')}</h2>
<div class="g2"><div class="card"><ol class="blk">
<li>${b('Google搜OEM号，优先点品牌官网，查顶宽和长度','Google the OEM no.; prefer the official site')}</li>
<li>${b('官网没有，就去亚马逊权威卖家（如GANCO）','Else an authoritative Amazon seller such as GANCO')}</li>
<li>${b('3/8″=3L，1/2″=4L，5/8″=5L','3/8″ = 3L, 1/2″ = 4L, 5/8″ = 5L')}</li>
<li>${b('一定问客户：外周、内周还是节线长？','Always ask: outside, inside or pitch length?')}</li></ol>${lenSVG()}</div>
<div class="card"><h3 style="margin-top:0">${b('快速换算','Quick convert')}</h3><div class="f2">
<label>${b('顶宽(英寸，可写分数)','Top width (in)')}<input id="iw" value="1/2"></label>
<label>${b('长度(英寸)','Length (in)')}<input id="il" value="98.25" inputmode="decimal"></label></div>
<div id="iout" class="big" style="font-size:26px"></div>${fileBtn('xref')}${fileBtn('id')}</div></div>`;
 ['xq','xl'].forEach(i=>$('#'+i).addEventListener('input',doX));['xb','xt','xp'].forEach(i=>$('#'+i).addEventListener('change',doX));['iw','il'].forEach(i=>$('#'+i).addEventListener('input',idConv));idConv()};

/* ---------- competitors ---------- */
const compCard=c=>`<div class="card ${c.star?'starc':''}"><h3 style="margin-top:0">${esc(c.n)}${c.star?` <span class="pill o">${b('美国重点','US focus')}</span>`:''}</h3>${B(c.z,c.e)}
${c.src.length?`<p class="note">${b('来源：','Sources: ')}${c.src.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · ')}</p>`:''}
<label>${b('我的笔记（价格、客户反馈、优劣势）','My notes (price, feedback, strengths)')}<textarea rows="3" data-cn="${c.k}">${esc(compNotes[c.k]||'')}</textarea></label></div>`;
const renderComp=()=>{$('#comp').innerHTML=`<h1>${b('竞品','Competitors')}</h1>
${B('美国割草机皮带市场：主要对手是 <b>PIX</b>（量最大）、<b>Timken / Carlisle</b>。国内同行：三力士、三维、百花、华方园。每张卡下面可以写自己的笔记，会自动保存。','US mower belts: main rivals are <b>PIX</b> (biggest) and <b>Timken / Carlisle</b>. Chinese peers: Sanlux, Sanwei, Baihua, Huafangyuan. Notes under each card save automatically.')}
<h2>${b('美国市场','US market')}</h2><div class="g2">${SH.COMP_US.map(compCard).join('')}</div>
<div class="soft" style="margin-top:14px"><h3 style="margin-top:0">${b('怎么从PIX/Carlisle手里抢客户','How to win against PIX / Carlisle')}</h3><ul>
<li>${b('价格：客户一般要约15%价差才考虑换（培训Q&A），先算清能不能给到。','Price: buyers usually need ~15% (training Q&A).')}</li>
<li>${b('试单：先争取约20%的量，证明质量稳定再加量。','Trial: aim for ~20% of volume first.')}</li>
<li>${b('对比单：用「OEM查询」把客户在用的PIX/Carlisle型号对到四海型号，做一页两型号对比表（首封邮件就用它）。','Comparison sheet: map their current part numbers to ours.')}</li>
<li>${b('服务：每批验货照片/视频、快速打样、批次长度一致 —— 很多工厂不提供。','Service: batch photos, fast samples, consistent length.')}</li></ul></div>
<h2>${b('国内同行','Chinese peers')}</h2><div class="grid">${SH.COMP_CN.map(compCard).join('')}</div>
<h2>${b('进口皮带品牌速记（来自你的笔记）','Imported belt brands (from your notes)')}</h2>
<div class="scroll"><table class="stack"><thead><tr><th>${b('品牌','Brand')}</th><th>${b('国家','Country')}</th><th>${b('标签','Tag')}</th></tr></thead><tbody>${SH.IMPORT.map(r=>`<tr${/Timken|PIX/.test(r[0])?' class="hl"':''}><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div>
<p class="note storeMsg">${storeMsg()}</p>`};
document.addEventListener('input',e=>{const k=e.target.dataset?.cn;if(k){compNotes[k]=e.target.value;saveComp()}});

/* ---------- files ---------- */
const PAGES={man:[1,2,3,4,5,6].map(i=>'man-'+i),gan:[1,2,3,4,5,6].map(i=>'gan-'+i),rib:['rib-3']};
const pageImgs=k=>{if(PAGES[k])return PAGES[k];const m=k.match(/^(man|gan|rib)-(\d)$/);if(m){const all=PAGES[m[1]];const i=all.indexOf(k);return[...all.slice(i),...all.slice(0,i)]}return[]};
let pageFilter='';
const renderFiles=()=>{$('#files').innerHTML=`<h1>${b('资料库','File library')}</h1>
<div class="soft">${B('<b>为什么不能直接点开本地文件：</b>这个看板是网页，浏览器出于安全不允许网页打开你电脑上的文件。最快的办法：点「复制文件名」→ 按 <b>⌘ + 空格</b>（聚焦搜索）→ 粘贴 → 回车，就会用默认软件打开。目录的关键页已经做成图片放在下面，可以直接看。','<b>Why files don’t open directly:</b> browsers block web pages from opening files on your computer. Fastest way: Copy file name → <b>⌘ + Space</b> (Spotlight) → paste → Enter. Key catalogue pages are shown below as images.')}</div>
<h2>${b('全部资料','All files')}</h2>${Object.keys(SH.FILES).map(fileBtn).join('')}
<h2 id="pagesSec">${b('目录原页','Catalogue pages')}</h2>
<div class="row">${[['','全部','All'],['man','四海手册','Sihai manual'],['gan','GANCO图册','GANCO catalogue'],['rib','多楔带','Ribbed']].map(f=>`<button data-pf="${f[0]}" aria-pressed="${pageFilter===f[0]}">${b(f[1],f[2])}</button>`).join('')}</div>
<div class="pages">${(pageFilter?PAGES[pageFilter]:Object.values(PAGES).flat()).map(p=>`<img src="pages/${p}.webp" alt="" loading="lazy" data-zoom="pages/${p}.webp">`).join('')}</div>`};
document.addEventListener('click',e=>{const f=e.target.closest('[data-pf]');if(f){pageFilter=f.dataset.pf;renderFiles();document.getElementById('pagesSec')?.scrollIntoView()}});

/* ---------- exam ---------- */
/* ---------- exam: 20 random from the bank ---------- */
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let exCat='all',exSet=[],exSeen=new Set();
const mastered=()=>progress.mastered||(progress.mastered={});
const mCount=c=>SH.BANK.filter(q=>(c==='all'||q.c===c)&&mastered()[q.id]).length;
const drawExam=()=>{const pool=SH.BANK.filter(q=>exCat==='all'||q.c===exCat);const m=mastered();
 const pick=[...shuf(pool.filter(q=>!m[q.id])),...shuf(pool.filter(q=>m[q.id]))].slice(0,20);
 exSet=pick.map(q=>({q,ord:shuf(q.o.map((_,i)=>i))}));exSeen=new Set()};
const renderExamHead=()=>{const h=$('#examHead');if(!h)return;const n=mCount('all'),T=SH.BANK.length;
 h.innerHTML=(progress.l16x?`<div class="ready">${b('★ READY TO SELL —— 题库全部掌握','★ READY TO SELL: whole bank mastered')}</div>`:'')+
 `<div class="mbar"><div style="width:${n/T*100}%"></div></div>${B(`已掌握 <b>${n}/${T}</b> 题（自己答对、没看答案才算掌握）`,`Mastered <b>${n}/${T}</b> (correct without peeking)`)}
 <div class="chips">${[['all',['全部','All']],...Object.entries(SH.CATS)].map(([k,v])=>{const t=SH.BANK.filter(q=>k==='all'||q.c===k).length;return`<button class="chip ${exCat===k?'on':''}" data-excat="${k}">${b(v[0],v[1])} <small>${mCount(k)}/${t}</small></button>`}).join('')}</div>`};
const renderExam=()=>{if(!exSet.length)drawExam();
 $('#exam').innerHTML=`<h1>${b('综合考试 · 题库','Final exam · question bank')}</h1>
${B(`题库共 ${SH.BANK.length} 题，覆盖产品结构、识别对照、配件、证书、竞品、开发客户、报价、订单包装、贸易术语、运输单证、售后复购。每次随机抽20题，<b>没掌握的题优先抽</b>。每题右边的「💡」可以看答案和知识点（看过的这题本次不计入掌握）。全部掌握 = Ready to sell。`,`${SH.BANK.length} questions across every topic. Each round draws 20 at random, unmastered first. The 💡 button beside each question shows the answer and the knowledge point (a peeked question doesn't count this round). Master all = ready to sell.`)}
<div id="examHead"></div>
<form id="ex">${exSet.map((x,i)=>{const q=x.q,cat=SH.CATS[q.c];return`<fieldset class="q" data-i="${i}"><div class="qh"><legend>${i+1}. ${b(q.qz,q.qe)} <span class="tag">${b(cat[0],cat[1])}</span>${mastered()[q.id]?'<span class="tag ok">✓</span>':''}</legend><button type="button" class="peek" data-peek="${i}" title="看答案和知识点 / Show answer">💡<span>${b('答案','Answer')}</span></button></div>${x.ord.map(j=>`<label class="opt"><input type="radio" name="ex${i}" value="${j}"> ${optTxt(q.o[j])}</label>`).join('')}<div class="fb"></div><div class="xp" hidden><div><b>${b('答案：','Answer: ')}</b>${optTxt(q.o[0])}</div><div><b>${b('知识点：','Key point: ')}</b>${b(q.kz,q.ke)}</div></div></fieldset>`}).join('')}
<div class="row"><button class="pri" type="submit">${b('交卷','Submit')}</button><button type="button" id="exr">${b('↻ Reset 换20题','↻ Reset: new 20')}</button><b id="exs"></b></div></form>`;
 renderExamHead();
 $('#ex').onsubmit=e=>{e.preventDefault();let ok=0,newM=0;const m=mastered();
  $('#ex').querySelectorAll('fieldset.q').forEach(f=>{const i=+f.dataset.i,q=exSet[i].q,v=f.querySelector('input:checked'),r=!!v&&+v.value===0;
   if(r)ok++;f.classList.toggle('right',r);f.classList.toggle('wrong',!r);
   f.querySelector('.fb').innerHTML=r?b('✓ 正确','✓ Correct'):b('✗ 正确答案：','✗ Answer: ')+optTxt(q.o[0]);f.querySelector('.xp').hidden=false;
   if(r&&!exSeen.has(i)){if(!m[q.id])newM++;m[q.id]=1}else if(!r)delete m[q.id]});
  progress.examBest=Math.max(ok,progress.examBest||0);if(mCount('all')===SH.BANK.length)progress.l16x=true;saveProg();renderLearn();renderHome();renderExamHead();
  $('#exs').innerHTML=b(`得分 ${ok}/${exSet.length}，新掌握 ${newM} 题`,`Score ${ok}/${exSet.length}, ${newM} newly mastered`)+(ok===exSet.length?' 🎉':'');$('#exs').scrollIntoView({block:'center'})};
 $('#exr').onclick=()=>{drawExam();renderExam();$('#exam').scrollIntoView()}};
document.addEventListener('click',e=>{const p=e.target.closest('[data-peek]');if(p){const i=+p.dataset.peek,f=p.closest('fieldset'),x=f.querySelector('.xp');x.hidden=!x.hidden;if(!x.hidden)exSeen.add(i);p.classList.toggle('on',!x.hidden)}
 const c=e.target.closest('[data-excat]');if(c){exCat=c.dataset.excat;drawExam();renderExam()}});


/* ---------- pipeline ---------- */
let pView='board',pFilter='',orderedOnly=false;
const nextOf=c=>c.nextDate||'';
const isLate=c=>c.nextDate&&c.nextDate<today()&&c.stage!=='lost';
const renderPipe=()=>{const cs=Object.values(customers).filter(c=>!orderedOnly||STAGES.findIndex(s=>s.k===c.stage)>=4).filter(c=>!pFilter||[c.name,c.country,c.contact,c.products].join(' ').toLowerCase().includes(pFilter.trim().toLowerCase()));
 const card=c=>`<button class="cc" data-open="${esc(c.id)}"><b>${esc(c.name)}</b><span class="muted">${esc(c.country||'')}${c.contact?' · '+esc(c.contact):''}</span><br>${c.next?esc(c.next):''} ${c.nextDate?`<span class="${isLate(c)?'late':''}">${esc(c.nextDate)}</span>`:''}</button>`;
 const blank=!Object.keys(customers).length;
 $('#pipeline').innerHTML=`<div class="cap pipelineTop"><h1>${b('客户跟进','Customer pipeline')}</h1>
 <button class="pri" id="addC">${icon('plus')}${b('新建客户','Add customer')}</button></div>
 <div class="row controls">
 <div class="switch"><button id="vB" aria-pressed="${pView==='board'}">${b('看板','Board')}</button><button id="vT" aria-pressed="${pView==='table'}">${b('列表','List')}</button></div>
 <button id="orders" aria-pressed="${orderedOnly}">${b('仅看已下单','Ordered only')}</button>
 <input type="search" id="pf" aria-label="搜索客户 / Search customers" placeholder="${L==='en'?'Search customers, contacts, models':'搜索客户、联系人、型号'}" value="${esc(pFilter)}">
 </div>
 ${blank?`<div class="surface blank">${emptyArt}
  <h2>${b('添加第一位客户','Add your first customer')}</h2>
  <p>${b('记录下一步和截止日期，工作总览会自动提醒你跟进。','Set a next step and due date for reminders on your overview.')}</p>
  <div class="row"><button class="pri" id="firstCustomer">${b('新建客户','Add customer')}</button>
  <button id="demo">${b('载入教学示例','Load example')}</button></div></div>`:
 !cs.length?`<div class="surface blank">${b('暂无匹配的客户','No matching customers')}<button id="clearCustomers">${b('清空筛选','Clear filters')}</button></div>`:
 pView==='board'?`<div class="board" tabindex="0">${ALLST.filter((s,i)=>!orderedOnly||(i>=4&&i<STAGES.length)).map(s=>{const l=cs.filter(c=>(c.stage||'s1')===s.k).sort((a,b)=>(nextOf(a)||'9').localeCompare(nextOf(b)||'9'));return`<div class="col"><h4>${b(s.z,s.e)} · ${l.length}</h4>${l.map(card).join('')}</div>`}).join('')}</div>`:
 `<div class="scroll"><table class="stack"><thead><tr><th>${b('公司','Company')}</th><th>${b('国家','Country')}</th><th>${b('类型','Type')}</th><th>${b('阶段','Stage')}</th><th>${b('下一步','Next step')}</th><th>${b('日期','Due')}</th></tr></thead><tbody>${cs.sort((a,b)=>(nextOf(a)||'9').localeCompare(nextOf(b)||'9')).map(c=>{const t=CTYPES.find(x=>x[0]===c.ctype);return`<tr><td><a href="#pipeline" data-open="${esc(c.id)}"><b>${esc(c.name)}</b></a></td><td>${esc(c.country)}</td><td>${t?b(t[1],t[2]):''}</td><td>${stName(c.stage)}</td><td>${esc(c.next)}</td><td class="${isLate(c)?'late':''}">${esc(c.nextDate)}</td></tr>`}).join('')}</tbody></table></div>`}`;
 $('#pipeline').insertAdjacentHTML('beforeend',`<p class="note storeMsg">${storeMsg()}</p>`);
 if($('#firstCustomer'))$('#firstCustomer').onclick=()=>openC(null);
 if($('#clearCustomers'))$('#clearCustomers').onclick=()=>{orderedOnly=false;pFilter='';renderPipe()};
 $('#orders').onclick=()=>{orderedOnly=!orderedOnly;renderPipe()};
 $('#addC').onclick=()=>openC(null);$('#vB').onclick=()=>{pView='board';renderPipe()};$('#vT').onclick=()=>{pView='table';renderPipe()};
 const filter=$('#pf');
 filter.oninput=e=>{
   clearTimeout(renderPipe.t);
   if(e.isComposing)return;
   pFilter=filter.value;
   renderPipe.t=setTimeout(()=>{
     if(!filter.isConnected)return;
     const focused=document.activeElement===filter,caret=filter.selectionStart;
     renderPipe();
     if(focused){$('#pf').focus({preventScroll:true});$('#pf').setSelectionRange(caret,caret)}
   },180);
 };
 const d=$('#demo');if(d)d.onclick=()=>saveCust({id:'c'+Date.now(),name:'A Parts（教学示例 / training example）',country:'Poland',ctype:'dist',web:'aparts.example',contact:'Alex',role:'Buyer',email:'alex@aparts.example',source:'Google: "mower belts" distributor Poland',products:'4L104 × 120 pcs',stage:'s3',checks:{s1:{web:1,type:1,entry:1,who:1},s2:{m1:1,f3:1},s3:{oem:1}},next:'确认长度口径和图纸版本 Confirm length reference & drawing rev.',nextDate:today(),value:'286.5',log:[{d:today(),t:'客户询价 4L104，120条，尽快交货 Enquiry: 4L104, 120 pcs, ASAP'}],created:new Date().toISOString()});
};
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o){e.preventDefault();openC(o.dataset.open)}});
let cur=null,tab='s1';
const openC=id=>{cur=id?structuredClone(customers[id]):{id:'c'+Date.now(),name:'',country:'',ctype:'dist',stage:'s1',checks:{},log:[],created:new Date().toISOString()};tab=cur.stage&&cur.stage.startsWith('s')?cur.stage:'s1';drawC();$('#ovl').classList.add('on');$('#ovl').scrollTop=0;$('#cn')?.focus({preventScroll:true})};
const F=(k,z,e,type='text')=>`<label>${b(z,e)}<input data-f="${k}" ${k==='name'?'id="cn"':''} type="${type}" value="${esc(cur[k]||'')}"></label>`;
const drawC=()=>{const draft=$('#lg')?.value||'';const c=cur;const st=STAGES.find(s=>s.k===tab);const ch=c.checks[tab]||{};
 const fu=c.firstSent?[3,7,14].map(n=>`<span class="pill">Day ${n}: ${addWork(c.firstSent,n)}</span>`).join(''):'';
 $('#panel').innerHTML=`<div class="row"><h2 style="margin:0;flex:1">${c.name?esc(c.name):b('新客户','New account')}</h2><button data-close>${b('关闭','Close')}</button></div>
 <div class="f2" style="margin-top:12px">${F('name','公司名','Company')}${F('country','国家/地区','Country')}
 <label>${b('客户类型','Account type')}<select data-f="ctype">${CTYPES.map(t=>`<option value="${t[0]}" ${c.ctype===t[0]?'selected':''}>${localized(t[1],t[2])}</option>`).join('')}</select></label>
 <label>${b('当前阶段','Current stage')}<select data-f="stage">${ALLST.map(s=>`<option value="${s.k}" ${c.stage===s.k?'selected':''}>${localized(s.z,s.e)}</option>`).join('')}</select></label>
 ${F('web','网站','Website')}${F('source','来源（怎么找到的）','Source')}${F('contact','联系人','Contact')}${F('role','职位/职责','Role')}${F('email','邮箱','Email','email')}${F('phone','电话','Phone','tel')}
 ${F('products','关注型号/OEM','Parts / OEM of interest')}${F('value','预计金额 USD','Est. value USD','number')}</div>
 <div class="soft"><div class="f2">${F('next','下一步做什么','Next step')}${F('nextDate','截止日期','Due date','date')}${F('firstSent','首封邮件日期','First email date','date')}</div>
 ${fu?`<div>${b('自动跟进节奏（工作日）：','Follow-up cadence (workdays): ')}${fu}</div>`:`<p class="note">${b('填首封邮件日期后自动算出第3/7/14个工作日的跟进日。','Enter the first email date to get Day 3/7/14 dates.')}</p>`}</div>
 <h3>${b('阶段清单','Stage checklist')}</h3><div class="steps">${STAGES.map(s=>{const n=s.items.filter(i=>(c.checks[s.k]||{})[i[0]]).length;return`<button data-tab="${s.k}" class="${s.k===tab?'on':''}">${b(s.z,s.e)} ${n}/${s.items.length}</button>`}).join('')}</div>
 ${st.items.map(i=>`<label class="task ${ch[i[0]]?'done':''}"><input type="checkbox" data-ck="${i[0]}" ${ch[i[0]]?'checked':''}><div>${b(i[1],i[2])}</div></label>`).join('')}
 <p class="note"><a href="#playbook" id="toPB">${b('这一步怎么做？看业务流程手册 →','How to do this step: playbook →')}</a></p>
 <h3>${b('跟进记录','Activity log')}</h3><div class="row"><input id="lg" placeholder="${L==='en'?'What happened / customer’s words':'发生了什么 / 客户原话'}" style="flex:1"><button id="lga">${b('添加','Add')}</button></div>
 ${(c.log||[]).slice().reverse().map(l=>`<div class="log"><span class="muted">${esc(l.d)}</span> ${esc(l.t)}</div>`).join('')}
 <div class="row" style="margin-top:18px" data-actions><button class="pri" id="cs">${b('保存','Save')}</button><span style="flex:1"></span>${customers[c.id]?`<button class="dan" id="cd">${b('删除','Delete')}</button>`:''}</div>`;
 $('#panel').querySelectorAll('[data-f]').forEach(i=>i.addEventListener('input',()=>{cur[i.dataset.f]=i.value;if(i.dataset.f==='firstSent'&&i.value&&!cur.nextDate){cur.nextDate=addWork(i.value,3);cur.next=cur.next||'第3个工作日跟进 Day-3 follow-up';drawC()}}));
 $('#panel').querySelector('[data-f="stage"]').onchange=e=>{
   cur.stage=e.target.value;
   if(STAGES.some(s=>s.k===cur.stage)){tab=cur.stage;drawC()}
 };
 $('#panel').querySelectorAll('[data-tab]').forEach(x=>x.onclick=()=>{tab=x.dataset.tab;drawC()});
 $('#panel').querySelectorAll('[data-ck]').forEach(x=>x.onchange=()=>{cur.checks[tab]=cur.checks[tab]||{};if(x.checked)cur.checks[tab][x.dataset.ck]=1;else delete cur.checks[tab][x.dataset.ck];drawC()});
 $('#lg').value=draft;
 $('#lga').onclick=()=>{const v=$('#lg').value.trim();if(!v)return;cur.log=[...(cur.log||[]),{d:today(),t:v}];$('#lg').value='';drawC()};
 $('#toPB').onclick=()=>{closeOv();setTimeout(()=>document.getElementById('pb-'+tab)?.setAttribute('open',''),50)};
 $('#cs').onclick=()=>{if(!cur.name.trim()){$('#cn').focus();toast('请填写公司名 Company name required');return}saveCust(cur);closeOv();toast('已保存 Saved')};
 const cd=$('#cd');if(cd)cd.onclick=()=>{if(cd.dataset.sure){delCust(cur.id);closeOv()}else{cd.dataset.sure=1;cd.innerHTML=b('再点一次确认删除','Click again to delete')}};
};

/* ---------- home ---------- */
const drawing=driveDrawing();
let horizon='due';
const emptyArt=`<svg viewBox="0 0 120 84" width="108" height="76" aria-hidden="true" fill="none">
 <ellipse cx="60" cy="72" rx="45" ry="5" fill="#6292fd" opacity=".11"/>
 <path d="M15 28h10M20 23v10M94 12h7M97.5 8.5v7M12 56h8M16 52v8" stroke="#9bbaff" stroke-width="2" stroke-linecap="round"/>
 <g transform="rotate(-7 56 42)"><rect x="30" y="14" width="56" height="52" rx="9" fill="#d7e5ff" stroke="#96b8ff" stroke-width="1.5"/>
 <rect x="30" y="25" width="56" height="41" rx="7" fill="#f4f8ff"/><path d="M44 9v10M72 9v10" stroke="#5489f9" stroke-width="5" stroke-linecap="round"/>
 <path d="M41 36h34M41 45h34M41 54h18" stroke="#bdd3ff" stroke-width="5" stroke-dasharray="6 6"/></g>
 <circle cx="81" cy="57" r="16" fill="#3977f5" stroke="#e8f1ff" stroke-width="3"/><path d="m74 57 5 5 9 -10" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
const renderHome=()=>{
 const cs=Object.values(customers), day=today(), end=addWork(day,5);
 const n=allTasks.filter(t=>progress[t[0]]).length;
 const scheduled=cs.filter(c=>c.nextDate&&c.stage!=='lost').sort((a,b)=>a.nextDate.localeCompare(b.nextDate));
 const due=scheduled.filter(c=>c.nextDate<=day);
 const soon=scheduled.filter(c=>c.nextDate>day&&c.nextDate<=end);
 const idx=c=>STAGES.findIndex(s=>s.k===c.stage);
 const reached=STAGES.map((s,i)=>cs.filter(c=>idx(c)>=i).length);
 const next=allTasks.find(t=>!progress[t[0]]);
 const week=LEARN.find(w=>w.t.includes(next));
 const percent=Math.round(n/allTasks.length*100);
 const date=locale=>new Date().toLocaleDateString(locale,{year:'numeric',month:'long',day:'numeric',weekday:'long'});
 const metric=(to,i,z,e,val,suffix='')=>`<a class="metric surface" href="#${to}">
    <span class="badge">${icon(i)}</span><div><span>${b(z,e)}</span><strong>${val}<small>${suffix}</small></strong></div>${icon('arrow-up-right')}</a>`;
 const title=(i,z,e,to,az,ae)=>`<div class="cap"><h2>${icon(i)}${b(z,e)}</h2>${to?`<a href="#${to}">${b(az,ae)}${icon('chevron-right')}</a>`:''}</div>`;
 const active=horizon==='due'?due:soon;
 const lesson=next&&(SH.LESSONS[next[0]]||next[0]==='l16x');
 const period=([id,z,e,count])=>`<button data-range="${id}" aria-pressed="${horizon===id}">${b(z,e)} <em>${count}</em></button>`;
 $('#home').innerHTML=`
 <div class="banner">
  ${drawing}
  <div class="date">${icon('calendar-days')}${b(date('zh-CN'),date('en-US'))}</div>
  <h1>${due.length?b(`有 ${due.length} 位客户待跟进`,`${due.length} follow-up${due.length===1?'':'s'} due`):b('今天没有到期任务','No follow-ups due today')}</h1>
  <div class="actions"><button id="quickAdd">${icon('plus')}${b('新建客户','Add customer')}</button><a href="#lookup">${icon('scan-search')}${b('OEM 查询','OEM lookup')}</a></div>
 </div>
 <div class="metrics">
  ${metric('pipeline','users-round','客户总数','Customers',cs.length)}
  ${metric('pipeline','package-check','已下单客户','Ordered',reached[4])}
  ${metric('learn','graduation-cap','学习进度','Learning',percent,'%')}
  ${metric('exam','clipboard-check','已掌握题目','Mastered',mCount('all'),' / '+SH.BANK.length)}
 </div>
 <div class="panels">
  <div class="surface block follow">
   ${title('list-checks','跟进待办','Follow-ups','pipeline','全部客户','All customers')}
   <div class="periods">${[['due','到期及逾期','Due & overdue',due.length],['soon','未来 5 个工作日','Next 5 workdays',soon.length]].map(period).join('')}</div>
   ${active.length?`<div class="dueList">${active.map(c=>`<button data-open="${esc(c.id)}"><div><b>${esc(c.name)}</b><small>${c.next?esc(c.next):stName(c.stage)}</small></div><time class="${isLate(c)?'late':''}">${isLate(c)?b('逾期 ','Late '):''}${esc(c.nextDate)}</time>${icon('chevron-right')}</button>`).join('')}</div>`:
   `<div class="empty">${emptyArt}<b>${horizon==='due'?b('暂无到期任务','You’re all caught up'):b('未来 5 个工作日暂无安排','Nothing scheduled for the next 5 workdays')}</b><span>${b('给客户设置下次跟进日期，任务就会出现在这里','Set a customer’s next date to see reminders here.')}</span></div>`}
  </div>
  <div class="surface block learning">
   ${title('book-open','学习路径','Learning path','learn','全部任务','All tasks')}
   <div class="progressLabel"><span>${b(`已完成 ${n} / ${allTasks.length} 项`,`${n} of ${allTasks.length} tasks done`)}</span><b>${percent}%</b></div>
   <div class="bar"><i style="width:${percent}%"></i></div>
   ${next?`<div class="lesson">
    <small>${icon('book-marked')}${b(week.z.split('：')[0],week.e.split(':')[0])}</small>
    <h3>${b(next[1],next[2])}</h3>
    <button class="goLearn" ${lesson?`data-lesson="${next[0]}"`:''}>${n?b('继续学习','Continue'):b('开始学习','Start learning')}${icon('arrow-right')}</button>
   </div>`:`<div class="lesson">${b('全部任务已完成','All tasks completed')} <a href="#exam">${b('复习题库','Review questions')}</a></div>`}
  </div>
  <div class="surface block conversion">
   ${title('funnel','转化漏斗','Sales funnel','pipeline','查看看板','Pipeline')}
   <div class="funnel">${STAGES.map((s,i)=>`<span>${b(s.z.slice(2),s.e.slice(2))}</span><div class="bar"><i style="width:${100*reached[i]/Math.max(1,cs.length)}%"></i></div><b>${reached[i]}</b>`).join('')}</div>
   <div class="note">${b('按当前阶段累计','Cumulative by current stage')} · ${b('暂停','Paused')} ${cs.filter(c=>c.stage==='hold').length} · ${b('流失','Lost')} ${cs.filter(c=>c.stage==='lost').length}</div>
  </div>
  <div class="surface block rhythm">
   ${title('clock-3','工作节奏','Work rhythm')}
   ${[
    ['sunrise','每天早上','Morning','查看到期承诺、客户回复和生产异常，尽早发出确认请求。','Check commitments, replies and production issues. Send requests early.'],
    ['sunset','每天下班前','Evening','更新联系人、确认事项、文件版本、负责人和下次跟进日期。','Update contacts, decisions, files, owners and follow-up dates.'],
    ['calendar-range','每周复盘','Weekly','检查 3 个停滞机会和 3 个执行中订单，跟进逾期款、客诉和复购计划。','Review 3 stalled deals and 3 live orders, overdue payments, complaints and reorders.']
   ].map(([i,z,e,desc,en])=>`<div class="routine">${icon(i)}<div><b>${b(z,e)}</b><div>${b(desc,en)}</div></div></div>`).join('')}
  </div>
 </div>`;
 $('#quickAdd').onclick=()=>openC(null);
 $('#home').querySelectorAll('a[href="#pipeline"]').forEach(link=>link.onclick=()=>{
    orderedOnly=link.matches('.metric:nth-child(2)');
    pFilter='';pView=orderedOnly?'table':'board';renderPipe();
 });
 document.querySelectorAll('[data-range]').forEach(el=>el.onclick=()=>{
   horizon=el.dataset.range;renderHome();
   $(`[data-range="${horizon}"]`).focus({preventScroll:true});
 });
};
/* ---------- playbook (unchanged content) ---------- */
const MAILS={
 first:`Subject: Mower belts: part-number review\n\nHi Alex,\n\nI saw mower belts in A Parts' online range.\nI'm Zachary from Sihai.\n\nIf your team reviews alternative belt suppliers, I can prepare a short comparison against two of your current part numbers.\n\nWould you like to review a two-item comparison sheet?\n\nBest regards, Zachary`,
 info:`To: info@...\nSubject: Supplier enquiry: mower belts\n\nHello,\nI'm Zachary from Sihai. I'm contacting your team about possible mower-belt supply.\nCould you direct this enquiry to the colleague responsible for sourcing this category?\nThank you, Zachary`,
 f3:`Re: Mower belts: part-number review\n\nHi Alex,\nA quick check on my mower-belt note: do you handle sourcing for this category, or would another colleague be better placed?\nThank you,\nZachary`,
 f7:`Re: Mower belts: part-number review\n\nHi Alex,\nAttached is a one-page sheet for two belt references in your online range. It shows the available specifications and the dimensions we still need to confirm.\nWould a review by your purchasing team be useful?\nBest regards,\nZachary`,
 f14:`Re: Mower belts: part-number review\n\nHi Alex,\nIt looks as though this may not be a current priority. I'll pause this enquiry.\nIf there is a better month or contact for belt sourcing, please let me know.\nBest regards,\nZachary`,
 pack:`Subject: Packing and warehouse requirements — Order A-001\n\nHi Alex,\nPlease share your warehouse receiving instructions and confirm:\nCartons: maximum gross weight and dimensions; whether mixed SKUs are allowed.\nPallets: size, material, maximum loaded height/weight and top-cap requirements.\nLabels and delivery: carton/pallet label templates, booking and unloading equipment.\nWe will send the packing plan and label proofs for approval before shipment.\nBest regards, Zachary`,
 delay:`Subject: Order A-001: schedule update\n\nHi Alex,\nMaterial delays have moved the expected ready-for-dispatch date from Friday to Monday.\nOption 1: full order ready on Monday. Option 2: an earlier partial shipment, subject to quantity and freight confirmation.\nI'll confirm the options by 3 pm China time tomorrow.`,
 qc:`Subject: Order A-001: quality concern\n\nHi Alex,\nI'm sorry to hear about the problem. Please keep the affected items and their packaging available for review.\nPlease send batch details, affected quantity, photos and operating conditions. We'll review production and inspection records.\nI'll update you on the initial findings by Thursday, even if the investigation is still in progress.`};
const mail=(k,z,e)=>`<details><summary>${b(z,e)}</summary><div class="mail">${esc(MAILS[k])}</div><button data-copy="${k}" style="margin-top:8px">${b('复制','Copy')}</button></details>`;
document.addEventListener('click',async e=>{const c=e.target.closest('[data-copy]');if(c){try{await navigator.clipboard.writeText(MAILS[c.dataset.copy]);toast('已复制 Copied')}catch(x){toast('复制失败，请手动选择 Copy blocked')}}});
const tbl=(h,rows)=>`<div class="scroll"><table class="stack"><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const PB=[
 ['s1','找客户与调研','Find and research accounts',()=>`${B('先识别经营方式，再决定首封邮件谈什么：','Identify the business model first:')}
 ${tbl([b('类型','Type'),b('先谈','Lead with'),b('先问','First question')],[[b('经销商/批发商','Distributor'),b('常销型号、补货、毛利、供货稳定','Fast movers, restocking, margin'),'Which part numbers often run short?'],[b('品牌/零售','Brand / retail'),b('选品、包装、标签、退换货','Range, packaging, labels'),'Which category team reviews new items?'],[b('主机厂/配套','OEM'),b('图纸、工况、测试、准入','Drawings, testing, approval'),'Who handles technical approval and supplier onboarding?']])}
 ${B('Google：<code>"mower belts" distributor Poland</code>（产品+渠道+国家）。打开官网判断：有没有目标品类？采购方式合适吗？有没有官方联系入口？','Google: <code>"mower belts" distributor Poland</code>. On the site check category, buying model, contact entry.')}
 ${B('找人：<code>公司名 + Buyer / Purchasing / Sourcing</code>。小经销商找老板，大公司找品类采购。','Finding people: <code>company + Buyer / Purchasing / Sourcing</code>.')}
 ${B('把“查到的事实”和“待确认”分开写：网站有皮带不代表在找新供应商。','Keep facts and unknowns apart.')}`],
 ['s2','建立联系与跟进','First contact and follow-ups',()=>`${B('首封信公式：<b>一条已核实的客户信息 + 一项具体交付物 + 一个容易回答的小请求</b>。','Formula: <b>one verified fact + one deliverable + one easy ask</b>.')}
 ${mail('first','首封邮件','First email')}${mail('info','公共邮箱 info@ 请求转介','Shared inbox referral')}${mail('f3','第3个工作日','Day 3')}${mail('f7','第7个工作日','Day 7')}${mail('f14','第14个工作日','Day 14')}
 ${tbl([b('客户说','They say'),b('你做','You do'),b('可以接','Say')],[['Not my department.',b('问负责部门','Ask which team'),'Which team handles belt sourcing?'],['We have forwarded it.',b('确认收件团队','Confirm team'),'May I know which team you forwarded it to?'],['Please send your catalogue.',b('发短资料，再问常用型号','Short sheet + ask top parts'),'Which two part numbers do you use most?'],['Not interested. Please stop.',b('记录并停止','Log and stop'),"Understood. I'll close the enquiry."]])}`],
 ['s3','需求确认','Confirm the requirement',()=>`${B('“4L104，120条，尽快”还不能报价。先把模糊要求变成可核对的字段：','“4L104, 120 pcs, ASAP” is not quotable yet:')}
 ${tbl([b('字段','Field'),b('问法','How to ask')],[[b('长度口径+图纸版本','Length reference + drawing'),'Does this dimension refer to the outside, inside or pitch length? Could you confirm the approved drawing revision?'],[b('用途','Application'),'What application and performance criteria should we use?'],[b('包装','Packing'),'Is the carton quantity acceptable for your warehouse?'],[b('交期','Timing'),'Do you need shipment or arrival by that date?'],[b('试单审批','Trial approval'),'What needs to be completed before you can place a trial order?']])}
 <div class="card">${lenSVG()}</div>${B('OEM号只是索引，不能只凭外观说“完全替代”。MOQ和倍数是两件事。','An OEM no. is an index. MOQ and multiples differ.')}`],
 ['s4','报价与谈判','Quote and negotiate',()=>`${B('<b>毛利率 ≠ 加价率。</b>成本¥10，毛利率25%：10 ÷ (1−25%) = ¥13.34。','<b>Margin ≠ markup.</b> Cost ¥10 at 25% margin = ¥13.34.')}
 ${B('客户说贵：先把规格、数量、包装、贸易术语、付款条件放在一起比；每次让步都换一个条件。','“Too expensive”: compare like for like; trade every concession.')}
 <div class="mail">Could we compare the same specification, quantity, packing, delivery term and payment terms?\nIf we agree on [condition], I can review the price and send a revised offer.</div>
 ${B('经验：换供应商约需15%价差，先给约20%的量试用。对手是PIX/Carlisle时，见「竞品」页。','~15% gap, ~20% trial. See Competitors for PIX/Carlisle.')}`],
 ['s5','成交与订单评审','Close and review the order',()=>`${B('三份确认：规格与数量、商业条件、客户采购流程（准入+PO）。PO和报价不一致时暂停并请客户确认。','Three confirmations; pause on any PO/quote gap.')}<div class="mail">Please confirm 150 pcs and drawing D01 V02, or send a revised PO reflecting the agreed terms.</div>`],
 ['s6','生产、包装与发运','Production, packing and shipping',()=>`${B('交期拆三个检查点：开工前、生产中、发货前。延误时写事实、影响、方案、下次更新时间。','Three checkpoints; for delays: facts, impact, options, next update.')}${mail('delay','延误通知','Delay notice')}${mail('pack','索取仓库收货要求','Warehouse rules')}
 ${B('贵的货基本都要打托；实木托盘要符合ISPM15（HT=热处理）。CI、PL、提单必须互相对得上。每批验货照片/视频是我们的优势。','Pallets for higher-value goods; ISPM15 for solid wood; CI/PL/B/L must match; batch photos are our edge.')}
 ${tbl([b('术语','Term'),b('卖方做到哪','Seller’s job ends'),b('注意','Watch')],[['<b>EXW</b>',b('工厂交货','At factory'),b('常用','Common')],['<b>FCA</b>',b('装上买方车辆，报出口','Loaded on buyer’s truck'),b('写准确地址','Exact address')],['<b>FOB</b>',b('装运港装上船','On board at port'),b('最常用；仅海运','Most common; sea')],['<b>CIF</b>',b('另付运费保险到目的港','+ freight & insurance'),b('风险仍在装船时转移','Risk still at loading')],['<b>DAP</b>',b('运到指定地','To named place'),b('买方清关','Buyer clears import')],['<b>DDP</b>',b('含进口税','Duties paid'),b('很少用','Rare')]])}`],
 ['s7','收款','Payment',()=>B('案例：30%订金 USD85.95 + 70%尾款发货前 USD200.55。有账期的记下到期日，未到账不算闭环。','Case: 30% deposit + 70% before shipment; log credit due dates.')],
 ['s8','售后与复购','After-sales and reorders',()=>`${B('客户说“整批不好”：先安抚，不推卸，不提前承诺；收集订单/批次、数量、照片视频、使用条件（安装、张紧、毛刺、运行时长）。','“Whole batch bad”: acknowledge, collect PO/batch, qty, photos, conditions.')}${mail('qc','客诉首次回复','First complaint reply')}
 ${B('关闭四步：控制影响 → 查原因 → 落实方案 → 客户确认+内部验证。复购：问清补货依据，不猜月销量。','Close in four steps. Reorders: ask how they restock.')}`],
];
/* ---------- Incoterms ---------- */
const INCO_COL=[['工厂装车','Load at factory'],['出口清关','Export clearance'],['运到港口/承运人','To port / carrier'],['装船/交承运人','On board / handover'],['主运费','Main freight'],['货运保险','Insurance'],['进口清关+关税','Import clearance + duty'],['送到门','On-carriage to door'],['目的地卸货','Unload at destination']];
// S seller, B buyer, s = seller usually does it but not obliged; risk = index of the last column before risk passes
const INCO=[
 {k:'EXW',z:'工厂交货',e:'Ex Works',mode:['任何运输方式','Any mode'],r:'SBBBBBBBB'.replace(/^S/,'B'),risk:0,place:['卖方工厂/仓库','Seller’s premises'],
  ex:'USD 1.91/pc EXW Tiantai, Zhejiang, China (Incoterms® 2020)',
  pt:['卖方义务最小：备好货、通知买方来提。连装车都不负责。','Least for the seller: goods ready for collection; not even loading.'],
  risk_t:['货在工厂交给买方处置时，风险就转给买方。','Risk passes when goods are placed at the buyer’s disposal at the factory.'],
  warn:['坑：出口报关也归买方，但外国买方通常没法在中国报关。实际中常由我们代报，这时应改用 FCA 工厂。','Pitfall: export clearance is the buyer’s, which a foreign buyer usually can’t do in China. If we clear it anyway, use FCA factory instead.']},
 {k:'FCA',z:'货交承运人',e:'Free Carrier',mode:['任何运输方式','Any mode'],r:'SSBBBBBBB',risk:1,place:['卖方工厂或指定地点（如货代仓）','Seller’s premises or a named place'],
  ex:'USD 1.91/pc FCA Sihai factory, Tiantai (Incoterms® 2020)',
  pt:['卖方装上买方安排的车，并办出口报关。培训案例用的就是 FCA 工厂。','Seller loads the buyer’s truck and clears export. The training case uses FCA factory.'],
  risk_t:['在工厂交货：装上买方的车后转移；在其他地点：交给承运人时转移。','At seller’s premises: once loaded; elsewhere: once handed to the carrier.'],
  warn:['集装箱货在码头交承运人时，FCA 往往比 FOB 更准确。','For container cargo handed over at a terminal, FCA is often more accurate than FOB.']},
 {k:'FOB',z:'船上交货',e:'Free On Board',mode:['仅海运/内河','Sea / inland waterway only'],r:'SSSSBBBBB',risk:4,place:['装运港，如宁波','Port of shipment, e.g. Ningbo'],
  ex:'USD 2.05/pc FOB Ningbo (Incoterms® 2020)',
  pt:['卖方负责把货送到装运港并装上买方指定的船，办出口报关。海运费、保险由买方。四海最常用 FOB 和 EXW。','Seller delivers on board the buyer’s vessel at the loading port and clears export. Buyer pays freight & insurance. Sihai mostly uses FOB and EXW.'],
  risk_t:['货物在装运港装上船时转移。不是到港才转！','On board at the loading port, not on arrival.'],
  warn:['FOB 后面写装运港，不是目的港。买方指定货代/船，我们要配合订舱截关时间。','Name the loading port. The buyer nominates the forwarder; we must meet its cut-off.']},
 {k:'CIF',z:'成本+保险+运费',e:'Cost, Insurance & Freight',mode:['仅海运/内河','Sea / inland waterway only'],r:'SSSSSSBBB',risk:4,place:['目的港，如洛杉矶','Destination port, e.g. Los Angeles'],
  ex:'USD 2.20/pc CIF Los Angeles (Incoterms® 2020)',
  pt:['卖方付海运费到目的港，并替买方买货运保险（最低 ICC(C) 条款，保额至少货值110%）。','Seller pays freight to the destination port and buys cargo insurance (minimum ICC (C), at least 110% of value).'],
  risk_t:['和 FOB 一样：装运港装上船时风险就转给买方。费用到目的港，风险在起运港——这是最容易搞错的地方。','Same as FOB: on board at the loading port. Costs run to destination, risk passes at origin; the classic confusion.'],
  warn:['报 CIF 前要先拿到货代的海运费和保险报价，并注意报价有效期内运费会涨。','Get freight and insurance quotes first; freight can rise during the quote validity.']},
 {k:'DAP',z:'目的地交货',e:'Delivered At Place',mode:['任何运输方式','Any mode'],r:'SSSSSsBSB',risk:8,place:['客户仓库/指定地点','Buyer’s warehouse / named place'],
  ex:'USD 2.60/pc DAP Buyer warehouse, Dallas TX 75201 (Incoterms® 2020)',
  pt:['卖方把货运到指定目的地，在车上等待卸货。进口清关、关税、卸货由买方。','Seller delivers to the named place, ready for unloading. Import clearance, duties and unloading are the buyer’s.'],
  risk_t:['货到指定地点、在运输工具上可以卸货时转移。整个运输途中风险都在卖方，所以通常卖方自己买保险。','At the named place, ready for unloading. Seller carries risk in transit, so usually insures.'],
  warn:['“到门”不等于有人卸货入库：要确认预约、卸货设备、谁卸。','“To door” isn’t unloading: confirm booking, equipment, who unloads.']},
 {k:'DDP',z:'完税后交货',e:'Delivered Duty Paid',mode:['任何运输方式','Any mode'],r:'SSSSSsSSB',risk:8,place:['客户仓库/指定地点','Buyer’s warehouse / named place'],
  ex:'USD 2.95/pc DDP Buyer warehouse, Dallas TX 75201 (Incoterms® 2020)',
  pt:['卖方义务最大：连进口清关和关税、进口增值税都由卖方负责。','Most for the seller: including import clearance, duties and import taxes.'],
  risk_t:['和 DAP 一样，到指定地点可卸货时转移。','Same as DAP: at the named place, ready for unloading.'],
  warn:['风险最大：要能在进口国清关交税，关税算错就亏。四海很少用，先确认当地是否能实际履行。','Riskiest: you must clear and pay taxes abroad; a duty error eats the margin. Sihai rarely uses it.']}];
const incoBlock=()=>`<div id="inco" class="card" style="margin:16px 0">
<h2 style="margin-top:0">${b('贸易术语 Incoterms® 2020：EXW · FCA · FOB · CIF · DAP · DDP','Incoterms® 2020: EXW · FCA · FOB · CIF · DAP · DDP')}</h2>
${B('贸易术语回答三件事：<b>谁付哪段钱、谁办哪道手续、风险在哪一刻转给买方</b>。Incoterms® 2020 共11个，最常用这6个。写法要完整：<b>术语 + 准确地点 + 版本</b>，如 <code>FOB Ningbo Incoterms® 2020</code>。','Incoterms answer three things: <b>who pays for each leg, who does each formality, and when risk passes</b>. 11 rules in 2020; these 6 are the common ones. Always write <b>term + exact place + version</b>, e.g. <code>FOB Ningbo Incoterms® 2020</code>.')}
<div class="inco-legend"><span><i class="cS"></i>${b('卖方（我们）','Seller (us)')}</span><span><i class="cs"></i>${b('通常卖方做，非强制','Seller usually, not obliged')}</span><span><i class="cB"></i>${b('买方','Buyer')}</span><span><i class="rk"></i>${b('风险在这里转给买方','Risk passes here')}</span></div>
<div class="scroll"><table class="incot"><thead><tr><th></th>${INCO_COL.map((c,i)=>`<th><small>${i+1}</small><br>${b(c[0],c[1])}</th>`).join('')}</tr></thead>
<tbody>${INCO.map(t=>`<tr><th><button class="ilink" data-inco="${t.k}">${t.k}</button><br><small>${b(t.z,t.e)}</small></th>${[...t.r].map((c,i)=>`<td class="c${c}${i+1===t.risk||(t.risk===0&&i===0)?(t.risk===0?' rkL':' rkR'):''}">${c==='B'?b('买','B'):b('卖','S')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
${B('<b>记忆口诀：</b>E 工厂门口就交（最少）→ F 交给买方的运输（FCA 承运人 / FOB 船上，主运费买方付）→ C 卖方付主运费，但风险在起运港就转了 → D 送到目的地，风险一路在卖方（DDP 连关税都包）。从上到下，卖方责任越来越大。','<b>Memory hook:</b> E = hand over at our gate → F = hand to the buyer’s transport (buyer pays main freight) → C = we pay main freight but risk passes at origin → D = we deliver, risk is ours all the way (DDP even pays duty). Top to bottom, the seller does more.')}
<div class="inco-cards">${INCO.map(t=>`<details id="inco-${t.k}"><summary><b>${t.k}</b> · ${b(t.z,t.e)} <span class="tag">${b(t.mode[0],t.mode[1])}</span></summary>
<p><b>${b('地点写：','Place: ')}</b>${b(t.place[0],t.place[1])}</p><p>${b(t.pt[0],t.pt[1])}</p><p><b>${b('风险转移：','Risk: ')}</b>${b(t.risk_t[0],t.risk_t[1])}</p><p class="warnp">⚠ ${b(t.warn[0],t.warn[1])}</p>
<div class="mail">${esc(t.ex)}</div><small>${b('（价格只是写法示例，不是实际报价）','(Prices are format examples only.)')}</small></details>`).join('')}</div>
${tbl([b('情况','Situation'),b('建议用','Suggest'),b('原因','Why')],[[b('客户有自己的中国货代，海运整柜/拼箱','Buyer has a China forwarder, sea freight'),'FOB Ningbo / FCA',b('四海最常用；我们负责到出口报关','Our usual; we handle up to export clearance')],[b('客户来工厂提货，但没法在中国报关','Buyer collects but can’t clear export in China'),'FCA factory',b('避免 EXW 的报关漏洞','Fixes the EXW export gap')],[b('小客户没货代，要我们安排运费','Small buyer, no forwarder, wants freight included'),'CIF / CFR',b('先拿货代运费和保险价','Get freight & insurance quotes first')],[b('客户要求送到仓库','Buyer wants delivery to warehouse'),'DAP',b('先确认到门服务和卸货','Confirm door service & unloading')],[b('客户要求“包税到门”','Buyer wants duty-paid to door'),'DDP',b('谨慎：先确认进口国税费和清关能力','Caution: confirm duties & clearance ability')]])}
<p><a href="#exam" data-excat="T">${b('→ 去做贸易术语专项题','→ Practise the Incoterms questions')}</a></p></div>`;
document.addEventListener('click',e=>{const t=e.target.closest('[data-inco]');if(t){const d=document.getElementById('inco-'+t.dataset.inco);if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'center'})}}});
const renderPlay=()=>{$('#playbook').innerHTML=`<h1>${b('业务流程手册','Sales playbook')}</h1>
${B('来自培训课《外贸业务全流程实战》（88页）和录音。八个阶段和「客户跟进」一一对应。邮件里的名字和订单号是教学示例，用前替换。','From the 88-slide training and recording. Stages match the Pipeline. Replace example names before use.')}
<div class="soft" style="margin:14px 0">${B('<b>闭环的判断：</b>事情有结果，结果有证据，下一步有人负责。','<b>Done means:</b> a result, evidence, and an owner for the next step.')}</div>
${incoBlock()}${PB.map(p=>`<details id="pb-${p[0]}"><summary>${b(STAGES.find(s=>s.k===p[0]).z.slice(2)+' · '+p[1],p[2])}</summary>${p[3]()}</details>`).join('')}${fileBtn('ppt')}`};

/* ---------- tools ---------- */
const TOOLS=[
 ['price','报价计算（按毛利率）','Quote price (by margin)',[['cost','成本 ¥/条','Cost ¥/pc',10],['m','目标毛利率 %','Target margin %',25],['fx','汇率 ¥/USD','FX ¥ per USD',7],['q','数量','Qty',150]],v=>{const r=Math.ceil(v.cost/(1-v.m/100)*100)/100,u=Math.ceil(r/v.fx*100)/100,real=(u*v.fx-v.cost)/(u*v.fx)*100;return[['¥/pc',r.toFixed(2)],['USD/pc',u.toFixed(2)],[L==='en'?'Total USD':'总额 USD',(u*v.q).toFixed(2)],[L==='en'?'Actual margin':'实际毛利率',real.toFixed(2)+'%'],[L==='en'?'Markup equivalent':'相当于加价率',((r-v.cost)/v.cost*100).toFixed(1)+'%']]}],
 ['disc','降价对毛利的影响','Discount impact',[['cost','成本 ¥','Cost ¥',10],['p','原售价 ¥','Price ¥',13.34],['d','降价 %','Discount %',20]],v=>{const np=v.p*(1-v.d/100);return[[L==='en'?'New price ¥':'新售价 ¥',np.toFixed(2)],[L==='en'?'Margin before':'原毛利率',((v.p-v.cost)/v.p*100).toFixed(2)+'%'],[L==='en'?'Margin after':'降价后毛利率',((np-v.cost)/np*100).toFixed(2)+'%']]}],
 ['moq','起订量与倍数','MOQ and multiples',[['need','客户需求','Requested',120],['moq','MOQ','MOQ',50],['mul','倍数','Multiple of',50]],v=>{const q=Math.max(v.moq,Math.ceil(v.need/(v.mul||1))*(v.mul||1));return[[L==='en'?'Suggested qty':'建议数量',q],[L==='en'?'Added':'补足',q-v.need]]}],
 ['pack','装箱与计费重','Packing and chargeable weight',[['q','数量','Qty',150],['pc','每箱条数','Pcs / carton',25],['w','单条净重 kg','Net kg / pc',0.28],['t','每箱包装重 kg','Tare kg / carton',1],['l','箱长 mm','Length mm',650],['wd','箱宽 mm','Width mm',370],['h','箱高 mm','Height mm',260]],v=>{const c=Math.ceil(v.q/(v.pc||1)),nw=v.q*v.w,gw=nw+c*v.t,vol=v.l*v.wd*v.h*c;return[[L==='en'?'Cartons':'箱数',c],['N.W. kg',nw.toFixed(2)],['G.W. kg',gw.toFixed(2)],['CBM',(vol/1e9).toFixed(5)],[L==='en'?'Vol. wt ÷6000':'体积重 ÷6000',(vol/6e6).toFixed(2)+' kg'],[L==='en'?'Vol. wt ÷5000':'体积重 ÷5000',(vol/5e6).toFixed(2)+' kg']]}],
 ['repl','补货建议（帮客户算）','Replenishment',[['oh','现货','On hand',90],['res','已占用','Reserved',30],['tr','在途','In transit',60],['ws','周销量','Weekly sales',30],['lt','前置周数','Lead weeks',4],['bf','缓冲周数','Buffer weeks',1],['tw','目标覆盖周数','Target weeks',8]],v=>{const pos=v.oh+v.tr-v.res,trig=v.ws*(v.lt+v.bf),tgt=v.ws*v.tw;return[[L==='en'?'Stock position':'库存位置',pos],[L==='en'?'Reorder point':'补货触发点',trig],[L==='en'?'Target':'目标库存位置',tgt],[L==='en'?'Suggested order':'初步补货',pos<=trig?Math.max(0,tgt-pos):(L==='en'?'Not yet':'暂不需要')]]}],
 ['len','英寸 ↔ 毫米','Inches ↔ mm',[['in','英寸','Inches',104]],v=>[['mm',(v.in*25.4).toFixed(1)]]],
];
const renderTools=()=>{$('#tools').innerHTML=`<h1>${b('计算工具','Calculators')}</h1>${B('默认值是培训课4L104案例（教学假设）。改数字立即出结果。','Defaults are the 4L104 training case. Results update as you type.')}
<div class="grid" style="margin-top:14px">${TOOLS.map(t=>`<div class="card" data-tool="${t[0]}"><h3 style="margin-top:0">${b(t[1],t[2])}</h3><div class="f2">${t[3].map(f=>`<label>${b(f[1],f[2])}<input type="number" step="any" data-v="${f[0]}" value="${f[3]}"></label>`).join('')}</div><table class="res"><tbody></tbody></table></div>`).join('')}</div>`;
 const calc=el=>{const t=TOOLS.find(x=>x[0]===el.dataset.tool);const v={};el.querySelectorAll('[data-v]').forEach(i=>v[i.dataset.v]=parseFloat(i.value)||0);el.querySelector('tbody').innerHTML=t[4](v).map(r=>`<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td></tr>`).join('')};
 document.querySelectorAll('[data-tool]').forEach(el=>{calc(el);el.addEventListener('input',()=>calc(el))})};

/* ---------- glossary ---------- */
const GL=[['包布三角带 / 干布带','Wrapped V-belt (covered)','外面包布，四海主线'],['切边三角带','Raw edge V-belt','侧面露胶'],['齿形带','Cogged belt','底部有齿'],['联组带','Banded V-belt','顶部连在一起'],['双面带 / 六角带','Double V / hexagonal','两面传动'],['多楔带','Poly V / ribbed belt','PH–PM'],['同步带','Timing belt','带齿啮合'],['顶宽','Top width','3L 3/8″, 4L 1/2″, 5L 5/8″'],['外周 / 内周 / 节线长','Outside / inside / pitch length','报价前必须确认'],['芳纶线绳','Aramid (Kevlar) cord',''],['聚酯线绳','Polyester cord',''],['氯丁胶','Chloroprene / Neoprene (CR)',''],['三元乙丙','EPDM',''],['离合包布','Clutching cover',''],['刀盘皮带','Deck belt',''],['行走皮带','Traction / drive belt',''],['惰轮 / 张紧轮','Idler pulley',''],['主轴总成','Spindle assembly',''],['PTO离合器','PTO clutch','Power Take-Off'],['零转向割草机','Zero-turn mower (ZTR)',''],['骑乘式割草机','Riding mower / lawn tractor',''],['手推式割草机','Walk-behind mower',''],['原厂件号','OEM part number',''],['对照表','Cross reference',''],['询盘','Enquiry / RFQ',''],['报价单','Quotation',''],['形式发票','PI (Proforma Invoice)',''],['采购订单','PO (Purchase Order)',''],['起订量','MOQ',''],['交期','Lead time',''],['订金 / 尾款','Deposit / balance',''],['商业发票','CI (Commercial Invoice)',''],['装箱单','PL (Packing List)',''],['提单','B/L (Bill of Lading)',''],['箱唛','Shipping mark',''],['拼箱 / 整箱','LCL / FCL',''],['体积重','Volumetric weight',''],['海关编码','HS code',''],['验货','Inspection / QC',''],['客诉','Complaint / claim',''],['补货','Replenishment / reorder',''],['毛利率 / 加价率','Gross margin / markup','分母不同'],['贸易术语','Incoterms','EXW FCA FOB CIF DAP DDP'],['采购员 / 品类经理','Buyer / Category manager',''],['供应商准入','Supplier onboarding','']];
const renderGloss=()=>{$('#glossary').innerHTML=`<h1>${b('中英术语表','Glossary')}</h1><input id="gq" placeholder="搜索 Search" style="max-width:320px;margin:10px 0"><div class="scroll"><table class="stack" id="gt"><thead><tr><th>中文</th><th>English</th><th>${b('说明','Note')}</th></tr></thead><tbody>${GL.map(g=>`<tr data-s="${esc((g[0]+g[1]+g[2]).toLowerCase())}"><td><b>${g[0]}</b></td><td>${g[1]}</td><td class="muted">${g[2]}</td></tr>`).join('')}</tbody></table></div>`;
 $('#gq').oninput=e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('#gt tbody tr').forEach(r=>r.style.display=r.dataset.s.includes(q)?'':'none')}};

/* ---------- boot ---------- */
document.addEventListener('click',e=>{
 if(e.target.closest('#resetLookup')){
   for(const id of ['xq','xb','xt','xl','xp'])$('#'+id).value='';
   if(!X)loadX();else doX();
   $('#xq').focus();
 }
});
const renderAll=()=>{renderHome();renderPipe()};
renderLearn();renderProducts();renderLookup();renderComp();renderPipe();renderPlay();renderTools();renderExam();renderGloss();
renderFiles();
renderHome();route();
}
