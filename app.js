
'use strict';
const langCodes=['ru','zh-Hans','en','ja','ko','vi','zh-Hant','ms','id','th','km','mn','ta'],names=['Русский','简体中文','English','日本語','한국어','Tiếng Việt','繁體中文','Bahasa Melayu','Bahasa Indonesia','ไทย','ខ្មែរ','Монгол','தமிழ்'];
const $=(sel,el=document)=>el.querySelector(sel), $$=(sel,el=document)=>[...el.querySelectorAll(sel)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lng=0, page='home', param='', slide=0, modalIndex=0, modalList=[],timer;
const navs=['about','members','institutions','topics','docs','news','foundation'];
const cards={...NEWS,...LAW,...PEOPLE,...Object.fromEntries(Object.entries(RECORDS).map(([id,r])=>[id,r.text]))};
const groups={about:['history','session','data','charter','voice','gallery'],members:['china','japan','rok','dprk','vietnam','observers'],institutions:['governance','session','taipei','voice','charter'],topics:['transport','market','tech','growth','maritime','voice','currency','foundation'],docs:['charter','taipei','opensource','anthropic','tariffs','tickets','robots'],news:Object.keys(NEWS).sort((a,b)=>NEWDATES[b].localeCompare(NEWDATES[a])),foundation:['access','parks','festival','review']};
const topic={airways:'rail',economy:'economics',wafer:'science',care:'community',chips:'science',anthropic:'science',opensource:'science',green:'eco',harvest:'community',busan:'rail',strait:'rail',saigon:'rail'};
const codes={charter:'EAU • 2033',taipei:'18.09.2035',opensource:'EAU L 04/2035',anthropic:'EAU D 09/2035',tariffs:'01/2035',tickets:'02/2035',robots:'03/2035'};
const cover={airways:'airways',about:'pal1',history:'pal1',members:'old1',institutions:'shnight',topics:'wind',docs:'tr5',news:'ag1',foundation:'uyg',access:'uyg',parks:'shanghai0',festival:'group3',review:'debate',china:'shnight',japan:'tr5',rok:'busancity',dprk:'pyongyang',vietnam:'old1',observers:'money',transport:'railasia',tech:'wafernew',voice:'debate',market:'money',maritime:'coast',growth:'ag1',currency:'ay10',data:'money',session:'taipeihall',governance:'shnight',charter:'shnight',taipei:'taipeihall',tariffs:'money',tickets:'tr5',robots:'wafernew',chips:'wafernew',wafer:'rd12',care:'streetbot',green:'wind',harvest:'ag1',busan:'busancity',strait:'trainsea',saigon:'railvn',economy:'shnight',anthropic:'cpumacro',opensource:'chipboard',gallery:'coast',shanghai34:'shnight',taipei35:'taipeihall',busan36:'busancity'};
const photos=[["ag1","pic1","harvest"],["old1","pic3","vietnam"],["tr5","pic5","japan"],["pyongyang","pic7","dprk"],["busancity","pic8","busan36"],["coast","pic9","maritime"],["wind","pic10","green"],["pal1","pic11","taipei35"],["uyg","smile1","access"],["shanghai0","smile2","parks"],["group3","smile3","festival"]];
const datesH={shanghai34:7,taipei35:9,busan36:11}, routes=['strait','busan','saigon'], draft=['tariffs','tickets','robots'];
const related={harvest:['growth','tariffs','market'],care:['festival','robots','parks'],wafer:['chips','tech','opensource'],economy:['data','market','tariffs'],green:['maritime','taipei','busan36'],chips:['tech','wafer','robots'],opensource:['anthropic','tech','robots'],anthropic:['opensource','governance','tech'],tech:['wafer','chips','opensource'],growth:['harvest','access','foundation'],market:['tariffs','economy','currency'],maritime:['green','taipei','vietnam'],voice:['tickets','governance','review'],china:['wafer','strait','parks'],japan:['care','festival','tech'],vietnam:['saigon','maritime','growth'],rok:['busan36','busan','chips'],dprk:['busan','history','transport'],observers:['members','charter','market'],access:['parks','festival','review'],parks:['care','access','review'],festival:['access','parks','review'],review:['foundation','voice','governance'],charter:['history','governance','taipei'],taipei:['taipei35','green','currency'],tariffs:['market','economy','charter'],tickets:['transport','voice','busan'],robots:['tech','care','wafer'],governance:['charter','voice','session'],shanghai34:['transport','charter','history'],taipei35:['taipei','green','tickets'],busan36:['green','maritime','busan'],transport:['tickets','voice','green']};
const t=k=>LABEL[k]?.[lng]||'', title=k=>cards[k]?.[lng][0]|| (k in datesH?HISTORY[lng][datesH[k]][1]:t(k)), intro=k=>cards[k]?.[lng][1]||(k in datesH?HISTORY[lng][datesH[k]][2]:'');
const url=(p='home',v='',l=lng)=>`#/${langCodes[l]}/${p}${v!==''?'/'+encodeURIComponent(v):''}`;
const link=(key,body=title(key),cls='',p='')=>`<a href="${url(key,p)}" class="${cls}">${body}</a>`;
const fmt=iso=>new Date(iso+'T12:00:00Z').toLocaleDateString(langCodes[lng],{day:'numeric',month:'long',year:'numeric',calendar:'gregory',timeZone:'UTC'});
const icon=(name,size=22)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${({search:'<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5 5"/>',globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.4" ry="10"/><path d="M2 12h20M4 6.4q8 2.8 16 0M4 17.6q8-2.8 16 0"/>',down:'<path d="m5 9 7 7 7-7"/>',next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',book:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h6"/>',zoom:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M4 15v5h5"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 4V3H3v12h2"/>',print:'<path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 13h12v8H6z"/>',up:'<path d="m5 15 7-7 7 7"/>'})[name]}</svg>`;
const image=(n,alt='',lazy=true)=>n==='airways'?`<img src="media/airways.png" class="im-airways" width="1086" height="1448" alt="${esc(alt)}" decoding="async" ${lazy?'loading="lazy"':''}>`:n==='asia-show'?`<img src="media/asia-show.png" class="im-asia-show" width="1672" height="941" alt="${esc(alt)}" decoding="async">`:n==='singaporehall'?`<img src="media/singaporehall.jpg" class="im-singaporehall" alt="${esc(alt)}" ${lazy?'loading="lazy"':''}>`:`<img src="media/${n}.webp" class="im-${n}" alt="${esc(alt)}" ${lazy?'loading="lazy"':''}>`;
const frame=(n,alt='',lazy=true)=>`<span class="frame">${image(n,alt,lazy)}${stamp12(n)}</span>`;
const bracket=`<svg class="bracket" viewBox="0 0 54 35" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 1v5h52M2 3l52 .5M7 6v4h47M15 10v6h31v-6M21 16v7h16v-7M23 23v11M27 23v11M5 6v3h5M10 6v3M40 6v3"/></svg>`;
function head(label,k,text){
 return `<div class="secTitle"><h2>${bracket}<span>${label}</span>${bracket}</h2>${k?link(k,`${text||title(k)}${icon('next',17)}`,'more'):''}</div>`;
}
const wrap=(html,cls='')=>`<section class="section ${cls}"><div class="wrap">${html}</div></section>`;
const navText=k=>k==='foundation'?t('fund'):t(k);

const newMembers=['singapore','malaysia','thailand','cambodia','indonesia','mongolia'];
const founding=['china','japan','rok','dprk','vietnam'], states=[...founding,...newMembers];
const chapters=['report-why','report-draftcharter','principles','report-rights','report-decision','finance','report-cases','report-projects'];
const menus={
 about:['origins','principles','history','session','data','brief'],
 members:['membership','enlargement','observers','protocol'],
 institutions:['bodies','governance','finance','session','voice'],
 topics:['growth','transport','market','currency','maritime','tech','cooperation','voice'],
 docs:['charter','protocol','taipei','opensource','tariffs','tickets','robots'],
 news:['airways','session','enlargement','economy','saigon','green','gallery'],
 foundation:['access','parks','festival','review']
};
Object.assign(groups,{about:['origins','principles','history','brief','session','data','gallery'],members:[...states,'membership','observers'],institutions:['bodies','governance','finance','session','voice'],topics:menus.topics,docs:['charter','protocol','taipei','opensource','anthropic','tariffs','tickets','robots']});
Object.assign(codes,{protocol:'EAU P 01/2033'});
Object.assign(topic,{enlargement:'members'});
Object.assign(cover,{origins:'tr5',bodies:'shnight',principles:'old1',cooperation:'cambodia',finance:'singapore',protocol:'pal1',membership:'malaysia',enlargement:'singapore',brief:'taipeihall',...Object.fromEntries(newMembers.map(k=>[k,k]))});
Object.assign(related,{singapore:['market','enlargement','finance'],malaysia:['chips','tech','enlargement'],thailand:['market','harvest','transport'],cambodia:['cooperation','vietnam','foundation'],indonesia:['maritime','green','taipei'],mongolia:['growth','cooperation','foundation'],finance:['bodies','governance','review'],principles:['voice','growth','green','foundation'],cooperation:['opensource','market','mongolia','cambodia'],bodies:['governance','finance','session','voice'],origins:['history','charter','enlargement'],enlargement:['members','membership','taipei35'],protocol:['membership','enlargement','charter'],membership:['protocol','members','observers'],governance:['bodies','charter','finance','voice'],charter:['principles','protocol','bodies','governance'],shanghai34:['enlargement','transport','charter'],observers:['membership','cooperation','enlargement'],taipei35:['taipei','enlargement','green','tickets']});
photos.push(...newMembers.map((k,i)=>[k,'country'+(i+13),k]));
Object.assign(cover,{history:'bandung',origins:'railway',tickets:'railway',cooperation:'harbour',market:'harbour',...Object.fromEntries(Object.entries(RECORDS).map(([id,r])=>[id,r.photo]))});
photos.push(...[["jianzhen","ph_jianzhen","jianzhen"],["sinan","ph_sinan","sinan"],["hakkoichiu","ph_hakkoichiu","hakkoichiu"],["bandung","ph_bandung","bandung"],["harbour","ph_harbour","rcep"],["railway","ph_railway","assembly2034"],["macau","ph_macau","macao"],["haiphong","ph_haiphong","ledger2031"],["jpdiet","ph_jpdiet","aoyama"]]);
Object.assign(related,{cooperation:['opensource','market','maritime','foundation'],origins:['history','delay2032','charter2033'],care:['festival','cooperation','voice'],japan:['hakkoichiu','jianzhen','tech'],charter:['principles','protocol','bodies','governance'],dprk:['rason2031','busan','transport'],shanghai34:['protocols2034','transport','charter'],review:['schoolpass','foundation','voice'],growth:['schoolpass','access','foundation']});
Object.assign(cover,{"history":"bandung","members":"smileasia","institutions":"shplenary","economy":"shnight","saigon":"railvn","chips":"wafernew","tickets":"railhall","shanghai34":"assembly","taipei35":"taipeihall","busan36":"busanbay","market":"banks","transport":"railasia","access":"uyg","parks":"shanghai0","festival":"group3","governance":"ballot","charter":"shmeeting","taipei":"taipeihall","tariffs":"money","robots":"robotarm","wafer":"rd12","care":"lecture","green":"greennew","busan":"trainbusan","strait":"trainsea","anthropic":"cpumacro","opensource":"aitech","harvest":"fall","enlargement":"accessiondesk","principles":"ricepeople","voice":"ballot","hearing":"busancity","bodies":"shplenary","votingrule":"ballot","membership":"debate","tech":"fabnew","bridge":"debate","review":"uyg","brief":"charter12","session":"assembly","gallery":"culture","cooperation":"fishboats","growth":"fall","maritime":"wetland","finance":"banks","china":"fuzhou","observers":"harbour","data":"banks","origins":"railway"});
photos.push(...[["ballot","img_ballot","governance"],["shplenary","img_shplenary","bodies"],["assembly","img_assembly","shanghai34"],["debate","img_debate","foundation30"],["taipeihall","img_taipeihall","taipei35"],["accessiondesk","img_accessiondesk","enlargement"],["shnight","img_shnight","economy"],["shmeeting","img_shmeeting","charter2033"],["trainsea","img_trainsea","strait"],["railasia","img_railasia","transport"],["railvn","img_railvn","saigon"],["trainbusan","img_trainbusan","busan"],["busanbay","img_busanbay","busan36"],["railhall","img_railhall","tickets"],["taistation","img_taistation","lastbus"],["sunmoon","img_sunmoon","concord"],["fuzhou","img_fuzhou","strait"],["wafernew","img_wafernew","chips"],["aitech","img_aitech","opensource"],["robotarm","img_robotarm","robots"],["ricepeople","img_ricepeople","principles"],["exchange","img_exchange","foundation"],["smileasia","img_smileasia","vietnam"],["wetland","img_wetland","tidemaps"],["fishboats","img_fishboats","mediation"],["greennew","img_greennew","green"],["cpumacro","img_cpumacro","labgap"],["optics","img_optics","lab2032"],["banks","img_banks","market"],["fall","img_fall","harvest"],["culture","img_culture","festival"],["lecture","img_lecture","care"],["money","img_money","tariffs"],["seaarch","img_seaarch","firstworks"]]);
groups.docs.splice(1,0,'votingrule');
menus.docs.splice(1,0,'votingrule');
menus.foundation.unshift('remembrance','bridge');
groups.foundation.unshift('remembrance','bridge');
groups.topics.push('hearing');
codes.votingrule='EAU R 01/2035';
Object.assign(related,{voice:['governance','votingrule','hearing','charter'],hearing:['governance','tickets','busan36','bridge'],votingrule:['governance','bodies','charter','hearing'],bridge:['remembrance','foundation30','charter2033','schoolpass','review'],charter:['principles','protocol','bodies','governance','votingrule','bridge'],bodies:['governance','voice','finance','session','votingrule']});
const statusKey=k=>founding.includes(k)?'founders':'joins';
function primaryMenu(){
 return `<div class="navbg"><nav class="wrap nav" id="nav">${link('home',t('home'),page==='home'?'chosen':'')}${navs.map(k=>`<div class="navpair ${page===k||parentOf(page)===k||k==='about'&&Object.hasOwn(RECORDS,page)?'chosen':''}">${link(k,navText(k))}<button data-fly="${k}" aria-expanded="false" aria-controls="fly-${k}" aria-label="${navText(k)} · ${t('nav')}">${icon('down',16)}</button><div id="fly-${k}" class="fly" hidden><div><strong>${navText(k)}</strong>${link(k,t('overview')+icon('next',17),'more')}</div><div class="flylinks">${menus[k].map(x=>link(x,title(x)+icon('next',15))).join('')}</div></div></div>`).join('')}</nav><div class="frieze"></div></div>`;
}
function utilityBar(){
 return `<div class="serviceBar"><div class="wrap"><div>${icon('globe',15)}${t('orgname')}<i></i><span>${t('sh')}</span></div><div>${link('atlas')}${link('session',t('histDocs'))}${link('brief',t('overview'))}${link('map')}</div></div></div>`;
}
function header(){
 const langlinks=names.map((name,i)=>`<a lang="${langCodes[i]}" href="${url(page,param,i)}" ${i===lng?'aria-current="true"':''}><small>${langCodes[i].split('-')[0].toUpperCase()}</small>${name}</a>`).join('');
 return `<a class="skip" href="#main" data-skip>${t('tohome')}</a>${utilityBar()}<div class="mast wrap">${link('home',`${image('seal','天下大同',false)}<span>${t('brand')}<small>${[1,6].includes(lng)?'EAST ASIAN UNION':'東亞聯盟'}</small></span>`,'brand')}<div class="tools">
 <div class="languages"><button data-menu="langs" aria-expanded="false" aria-controls="langs" aria-label="${t('language')} · ${names[lng]}">${icon('globe',23)}<b>${names[lng]}</b>${icon('down',15)}</button><div id="langs" hidden><div class="langHead"><strong>${t('alllangs')}</strong><button aria-label="${t('close')}" data-dismiss>${icon('close',20)}</button></div><div class="langList">${langlinks}</div></div></div>
 <form id="lookup" role="search"><input name="q" type="search" autocomplete="off" aria-label="${t('search')}" placeholder="${t('search')}" value="${page==='search'?esc(param):''}" maxlength="100"><button aria-label="${t('search')}">${icon('search',22)}</button></form>
 <button class="mobile" data-menu="lookup" aria-label="${t('search')}" aria-expanded="false">${icon('search',24)}</button><button class="mobile" data-menu="nav" aria-label="${t('nav')}" aria-expanded="false">${icon('menu',26)}</button>
 </div></div>${primaryMenu()}`;
}
function guidance(){
 const keys=['transport','governance','voice','market','tech','maritime'];
 return `<div class="guides">${keys.map(k=>link(k,`<span>${icon('next',18)}${title(k)}</span><p>${intro(k)}</p>`)).join('')}</div>`;
}
function portal(){
 return hero()+wrap(head(t('explore'),'brief',t('overview'))+`<div class="grid explore">${['history','members','institutions'].map(k=>tile(k,k==='institutions'?t('inst'):title(k),cover[k],'',false)).join('')}</div>`,'first')+
 highlight35()+wrap(head(t('latest'),'news',t('allnews'))+`<div class="grid">${['economy','saigon','chips'].map(newsCard).join('')}</div>`+`<div class="digest">${['report-media','report-rates','report-credit'].map(k=>link(k,`<small>${fmt(NEWDATES[k])}</small>${title(k)}${icon('next',18)}`)).join('')}</div>`,'pale')+
 wrap(head(t('priorities'),'topics',t('allAreas'))+`<div class="spotlight">${link('principles',frame('ricepeople',picCaption('ricepeople')), 'spotpic')}<div><small>${t('motto')}</small><h2>${link('principles')}</h2><p>${intro('principles')}</p>${link('principles',t('more')+icon('next',17),'solid')}</div></div>`+guidance(),'priorities')+
 wrap(head(t('data'),'data',t('more'))+statBlock(),'dark')+
 wrap(head(title('foundation'),'foundation',t('projects'))+'<div class="meta">'+t('afterlifeEA')+'</div>'+link('remembrance',t('tribute')+' →','more')+`<p class="sectionIntro">${intro('foundation')} ${link('bridge',title('bridge')+' →')}</p>`+projectTiles())+
 wrap(head(t('official'),'docs',t('alldocs'))+`<div class="docPair">${tile('tickets')}${docsList(['taipei','charter','votingrule','protocol','opensource','robots'])}</div>`,'pale')+
 wrap(head(t('event'),'session',t('histDocs'))+grid(Object.keys(datesH)))+
 wrap(head(t('gallery'),'gallery',t('morephotos'))+photosGrid(['thailand','culture','indonesia'].map(f=>photos.findIndex(p=>p[0]===f))),'pale');
}
function membersList(){
 let segment=['all','founders','joins'].includes(param)?param:'all',list=states.filter(k=>segment==='all'||segment===statusKey(k));
 return opening('members',intro('enlargement'))+`<div class="filters memberBar">${['all','founders','joins'].map((f,i)=>link('members',t(i===0?'allmembers':f)+' ('+[11,5,6][i]+')',segment===f?'selected':'',f)).join('')}${link('membership')}${link('observers')}</div><div class="grid memberGrid">${list.map(k=>tile(k,title(k),cover[k],t(statusKey(k)))).join('')}</div><div class="strip"><div><h2>${title('observers')}</h2><p>${intro('observers')}</p></div>${link('observers',t('more'),'solid')}</div>`;
}
function overview(){
 return opening('brief',t('mission'),t('overview')+' · 2035')+`<div class="chapters">${chapters.map((k,i)=>link(k,`<span>${String(i+1).padStart(2,'0')}</span><div><h2>${title(k)}</h2><p>${k==='membership'?intro('enlargement'):intro(k)}</p></div>${icon('next')}`)).join('')}</div>`+toplinks35(['credit','daily','moon','school'])+utility(false);
}
function budgetPanel(){
 return `<figure class="budgetChart"><figcaption>${t('budget')}</figcaption><div class="fundBar" aria-hidden="true"><span>60%</span><span>20%</span><span>10%</span><span>10%</span></div>${['regular','voluntary','own','debt'].map((k,i)=>`<div class="lineitem"><i></i><span>${t(k)}</span><b>${[1,6].includes(lng)?[60,20,10,10][i]+(lng===1?'亿美元':'億美元'):[6,2,1,1][i]+' '+t('unit')}</b></div>`).join('')}</figure>`;
}
function profile(k){
 const langs={china:[1,6],japan:[3],rok:[4],dprk:[4],vietnam:[5],singapore:[2,1,7,12],malaysia:[7],thailand:[9],cambodia:[10],indonesia:[8],mongolia:[11]};
 return `<div class="memberFacts"><div><small>${t('year')}</small><strong>${founding.includes(k)?2033:2035}</strong></div><div><small>${t('flags')}</small><strong>${t(statusKey(k))}</strong></div><div><small>${t('language')}</small><strong>${langs[k].map(l=>`<a lang="${langCodes[l]}" href="${url(k,'',l)}">${names[l]}</a>`).join(' · ')}</strong></div></div>`;
}
function toggleFly(k){
 let open=$('[data-fly][aria-expanded=true]')?.dataset.fly;
 for(const b of $$('[data-fly]')){
  let on=b.dataset.fly===k&&open!==k;
  b.setAttribute('aria-expanded',String(on));document.getElementById(b.getAttribute('aria-controls')).hidden=!on;
 }
}


function routesBox(){
 const [id,dir]=String(param).split('-');
 const key=routes.includes(id)?id:routes[0];
 const reversed=dir==='back';
 const endpoints=k=>{let q=NEWROUTES[k][lng];return [q[0],q[q.length-1]]};
 const route=[...NEWROUTES[key][lng]];
 if(reversed)route.reverse();
 const items=routes.map(k=>link('transport',endpoints(k).join(' – '),k===key?'selected':'',k)).join('');
 return `<section class="routesPanel"><h2>${t('opendate')}</h2><nav class="tabs">${items}</nav><div class="directions"><div><small>${t('fromSt')}</small><b>${route[0]}</b></div><a class="flip" title="${t('swap')}" aria-label="${t('swap')}" href="${url('transport',key+(reversed?'':'-back'))}">⇄</a><div><small>${t('toSt')}</small><b>${route[route.length-1]}</b></div></div><div class="line"><div class="meta">${t('opening')} · ${fmt(NEWDATES[key])}</div><ol>${route.map(x=>`<li>${x}</li>`).join('')}</ol></div><p>${intro(key)}</p>${link(key,t('more')+icon('next',17),'more')}</section>`;
}


function footer(){
 return `<div class="frieze"></div><div class="wrap footercols"><div>${link('home',t('brand'),'footBrand')}<p>${t('hq')} · ${t('sh')}</p><p>${t('motto')}</p></div>${[['about','brief','principles','history','members','membership','session'],['institutions','bodies','governance','finance','docs','charter','protocol'],['services','atlas','news','foundation','transport','currency','gallery','map','credits']].map(([k,...keys])=>`<div><strong>${title(k)}</strong>${keys.map(i=>link(i)).join('')}</div>`).join('')}</div><div class="base wrap"><span>${(page==='remembrance'?t('bionote'):t('siteImprint'))}${lng>=7||([3,4,5].includes(lng)&&(page==='history'||Object.hasOwn(RECORDS,page)||['voice','votingrule','foundation','bridge','hearing','governance','remembrance','origins','accord','review',...fundPrograms].includes(page)))?' · '+t('auto'):''}</span><button data-top>${t('top')} ${icon('up',19)}</button></div>`;
}
function parentOf(k){
 if(k.startsWith('report-'))return 'atlas';if(k==='atlas')return 'topics';if(navs.includes(k)||k==='home')return '';
 if(k in datesH)return 'session';if(Object.hasOwn(RECORDS,k))return 'history';
 for(const p of ['members','docs','news','foundation','institutions','topics','about'])if(groups[p].includes(k))return p;
 return '';
}
function crumbs(k){
 const p=parentOf(k);
 return `<nav class="crumb wrap">${link('home')}${icon('next',14)}${p?link(p)+icon('next',14):''}<span>${title(k)||t('search')}</span></nav>`;
}
function hero(){
 let copy=[['place','assembly','taipei'],['fund','fundhead','foundation'],['rail','railhead','transport']][slide];
 return `<section class="hero s${slide}" aria-label="${t('outlook')}" aria-roledescription="carousel">
 <div class="heroInner"><div class="art">${slide===0?image('crane','',false):image(slide===1?'debate':'express12',picCaption(slide===1?'debate':'express12'),false)+stamp12(slide===1?'debate':'express12')}</div>
 <div class="message" aria-live="polite"><div class="kicker">${t(copy[0])} <i></i> ${slide===1?'2030':'2035'}</div><h1>${t(copy[1]).replace('\n','<br>')}</h1>${link(copy[2],title(copy[2]),'solid')}</div>
 <div class="controls"><button data-slide="${(slide+2)%3}" aria-label="${t('prev')}">${icon('prev',23)}</button>${[0,1,2].map((b)=>`<button data-slide="${b}" aria-label="${t(['assembly','fund','rail'][b])}" aria-pressed="${slide===b}"><i></i></button>`).join('')}<button data-slide="${(slide+1)%3}" aria-label="${t('next')}">${icon('next',23)}</button></div></div></section>`;
}
function tile(k,txt=title(k),pic=cover[k],sub='',lazy=true){return link(k,frame(pic,picCaption(pic),lazy)+`<span class="tiletext">${sub?`<small>${sub}</small>`:''}<strong>${txt}</strong>${icon('next',19)}</span>`,'tile')}
const grid=(keys,showDate=false)=>`<div class="grid">${keys.map(k=>tile(k,title(k),cover[k],showDate&&NEWDATES[k]?fmt(NEWDATES[k]):k in datesH?HISTORY[lng][datesH[k]][0]:'')).join('')}</div>`;
const stack=keys=>`<div class="stack">${keys.map(k=>link(k,`<span>${title(k)}</span>${icon('next',18)}`)).join('')}</div>`;
const newsCard=k=>link(k,frame(cover[k],picCaption(cover[k]))+`<div class="newsbody"><div class="meta">${t(topic[k])} <i></i> ${fmt(NEWDATES[k])}</div><h3>${title(k)}</h3><p>${intro(k)}</p><strong class="more">${t('readtime')} ${icon('next',17)}</strong></div>`,'articleCard');
function docsList(keys){return `<div class="doclist">${keys.map(k=>link(k,`${icon('book',24)}<strong>${title(k)}</strong><span>${codes[k]}</span>${icon('next',18)}`)).join('')}</div>`}
const statBlock=()=>`<div class="stats">${['members','economy','chips','transport'].map((k,i)=>link(k,`<strong>${['11','≈ 50%','80%','3'][i]}</strong><span>${t('stats'+(i+1))}</span>`)).join('')}</div>`;
function home(){return portal()}
const isDoc=k=>groups.docs.includes(k);
const utility=doc=>`<div class="actions"><button data-share>${icon('copy',17)}${t('share')}</button><button data-print>${icon('print',18)}${t('print')}</button>${doc?`<button data-download>${icon('book',16)}${t('download')}</button>`:''}</div>`;
const opening=(key,desc='',top='')=>`<div class="opener">${top?`<div class="meta">${top}</div>`:''}<h1>${title(key)}</h1>${desc?`<p class="lead">${desc}</p>`:''}</div>`;
function navgroup(k) {
 let lead={about:t('mission'),members:t('mission'),institutions:intro('governance'),topics:LAW.charter[lng][6],session:''};
 let items=k==='session'?Object.keys(datesH):groups[k];
 let out=opening(k,lead[k]||'');
 if(k==='about')out+=`<div class="mark">${image('seal','天下大同')}<div><h2>${t('motto')}</h2><p>${t('brandnote')}</p></div></div>`;
 if(k==='institutions'){
  const hallIndex=photos.findIndex(([id])=>id==='shplenary');
  out+=`<section class="chamberFeature">
  <button class="hallZoom" data-photo="${hallIndex}" aria-label="${esc(picCaption('shplenary'))}">
   ${image('shplenary',picCaption('shplenary'),false)}
   <span aria-hidden="true">${icon('zoom',21)}</span>
  </button>
  <div class="chamberText"><p class="hallCaption">${picCaption('shplenary')}</p>
   <h2>${link('bodies')}</h2><p>${intro('bodies')}</p>
   ${link('bodies',t('more')+icon('next',18),'solid')}</div>
  </section>`+head(t('services'))+grid(['governance','finance','session','voice','charter','cooperation']);
 }
 if(k==='topics'||k==='about'){out+=toplinks35(k==='topics'?['daily','rates','moon','projects']:['why','draftcharter','cases']);out+=grid(items.filter(id=>id!=='atlas'&&!id.startsWith('report-')))}
 if(k==='session')out+=items.map((key,i)=>link(key,frame(cover[key],picCaption(cover[key]))+`<div><div class="meta">${HISTORY[lng][datesH[key]][0]} · ${i===2?t('future'):t('current')}</div><h2>${title(key)}</h2><p>${intro(key)}</p><span class="more">${t(i===2?'future':'current')}${icon('next',18)}</span></div>`,'meeting')).join('');
 return out;
}

const chronology=Object.keys(RECORDS);
const eras={modern:['2028–2036','histNow','shnight'],roots:['753–2022','histRoots','pal1'],talks:['2028–2032','histTalks','fuzhou'],treaty:['2033–2034','histTreaty','shmeeting'],union:['2035–2036','histUnion','taipeihall']};
const trails={
 peace:['histPeace','aoyama','hakkoichiu','rason2031','singapore32','charter2033','throughtrain'],
 formation:['histA','delay2032','singapore32','gdp2032','charter2033','airways2033','protocols2034','sixseats'],
 railways:['histB','firstworks','assembly2034','lastbus','throughtrain','twoclocks'],
 voices:['histC','foundation30','tidemaps','mediation','schoolpass','busanagenda'],
 trade:['histFinance','rcep','ledger2031','yuanstudy','commonbase'],
 heritage:['histLegacy','jianzhen','sinan','macao','snowlibrary'],
 science:['science','labgap','lab2032','openmodels','wafercount','claudecase']
};
const eraOf=k=>RECORDS[k].era;
const dateOf=k=>RECORDS[k].date;
const yearOf=k=>String(+dateOf(k).slice(0,4));
const eventDate=k=>dateOf(k).length===4?yearOf(k):fmt(dateOf(k));
const histTracks={
 about:['charter2033','sixseats'],origins:['concord','aoyama','delay2032','charter2033'],principles:['bandung','schoolpass','mediation'],china:['concord','gdp2032','macao'],japan:['jianzhen','aoyama','hakkoichiu'],dprk:['rason2031','throughtrain'],rok:['sinan','throughtrain','busanagenda'],vietnam:['ledger2031','mediation','twoclocks'],singapore:['rcep','sixseats'],thailand:['aseanplus','sixseats'],malaysia:['aseanplus','wafercount'],cambodia:['sixseats','mediation'],mongolia:['sixseats','snowlibrary'],indonesia:['bandung','sixseats'],observers:['protocols2034','sixseats'],
 bodies:['delay2032','charter2033'],membership:['protocols2034','sixseats'],governance:['gdp2032','charter2033','sixseats'],finance:['gdp2032','schoolpass'],transport:['lastbus','throughtrain','twoclocks'],strait:['firstworks','lastbus'],busan:['rason2031','throughtrain'],saigon:['twoclocks'],charter:['delay2032','charter2033'],protocol:['protocols2034','sixseats'],enlargement:['protocols2034','sixseats'],shanghai34:['assembly2034','protocols2034'],taipei35:['tidemaps','yuanstudy'],busan36:['busanagenda'],taipei:['tidemaps','yuanstudy','busanagenda'],voice:['assembly2034','schoolpass','busanagenda'],cooperation:['mediation','schoolpass','snowlibrary','ledger2031'],maritime:['tidemaps','mediation'],green:['tidemaps','mediation'],care:['schoolpass'],tariffs:['rcep','commonbase'],tickets:['assembly2034','lastbus','busanagenda'],robots:['lab2032','openmodels'],tech:['labgap','lab2032','openmodels'],wafer:['lab2032','wafercount'],chips:['labgap','wafercount'],opensource:['openmodels','claudecase'],anthropic:['openmodels','claudecase'],growth:['schoolpass','snowlibrary'],market:['rcep','ledger2031','yuanstudy'],economy:['gdp2032','commonbase'],access:['foundation30','schoolpass'],parks:['foundation30'],festival:['macao','snowlibrary'],review:['foundation30','schoolpass'],foundation:['foundation30','schoolpass'],currency:['yuanstudy']
};
histTracks.transport.unshift('airways2033');
histTracks.bridge=['foundation30','charter2033','schoolpass'];
histTracks.votingrule=['sixseats','charter2033'];
function archiveMenu(k){
 const links=histTracks[k];
 if(!links?.length||k==='cooperation')return '';
 return `<section class="linkBack"><h3>${t('histRead')}</h3>${links.map(id=>link(id,`<small>${eventDate(id)}</small><span>${title(id)}</span>`)).join('')}</section>`;
}
const knownYears12=Object.fromEntries(Object.entries({"terminal12": "2018", "rd12": "2023", "debate": "2015", "concord12": "2013", "railhall": "2026", "port31": "2016", "seaarch": "2019", "ceramic34": "2016", "charter12": "2023", "taipeihall": "2021", "singaporehall": "2025", "greennew": "2026", "railasia": "2023", "money": "2013", "shnight": "2024", "railvn": "2012", "trainbusan": "2014", "streetbot": "2023"}));
Object.assign(knownYears12,{"wire35":"2018","finance35":"2012","fx35":"2022","settle35":"2007","plant35":"2025","code35":"2017","rock35":"1972","compute35":"2011","airways":"2035","jianzhen":"2016","sinan":"1976","hakkoichiu":"2010","bandung":"1955","harbour":"2016","railway":"2010","macau":"2007","haiphong":"2024","jpdiet":"2025","ballot":"2024","assembly":"2026","debate":"2015","taipeihall":"2021","accessiondesk":"2035","shnight":"2024","shmeeting":"2014","trainsea":"2035","railasia":"2023","railvn":"2012","trainbusan":"2014","taipeicity":"2026","railhall":"2026","taistation":"2019","sunmoon":"2016","fuzhou":"2017","greennew":"2026","fall":"2026","culture":"2023","lecture":"2023","money":"2013","seaarch":"2019","singaporehall":"2025","luna":"2035","streetbot":"2023","galbot":"2025","ceramic34":"2016","port31":"2016","concord12":"2013","charter12":"2023","rd12":"2023","terminal12":"2018","saigon12":"2023","express12":"2018","ag1":2026,"uyg":2009});
knownYears12.kansai35=2013;
function stamp12(n){
 if(!n||!CRED.some(r=>r[0]===n))return '';
 return `<small class="stamp12">${t(scene12(n)?'render12':'records12')}</small>`;
}
const scene12=f=>CRED.find(row=>row[0]===f)?.[1]==='OpenAI';
const picCaption=f=>{
 const cap=t('img_'+f)||t('ph_'+f)||t(photos.find(p=>p[0]===f)?.[1])||(f==='ay10'?MONEY[lng][3]:'');
 if(!cap||!f||/^(ay|seal|crane|asia-show)/.test(f))return cap;
 return t(scene12(f)?'render12':'records12')+' · '+cap;
};
function periodList(key){
 if(Object.hasOwn(trails,key))return trails[key].slice(1);
 if(Object.hasOwn(eras,key))return chronology.filter(k=>key==='modern'?eraOf(k)!=='roots':eraOf(k)===key);
 if(chronology.some(k=>yearOf(k)===key))return chronology.filter(k=>yearOf(k)===key);
 return periodList('modern');
}
function history(){
 let key=Object.hasOwn(eras,param)||Object.hasOwn(trails,param)||chronology.some(k=>yearOf(k)===param)?param:'modern';
 const list=periodList(key), topicTrail=Object.hasOwn(trails,key);
 const view=Object.hasOwn(eras,key)?key:topicTrail?'':eraOf(list[0]);
 const years=[...new Set(chronology.filter(k=>view==='roots'?eraOf(k)==='roots':eraOf(k)!=='roots').map(yearOf))];
 const selected=topicTrail?t(trails[key][0]):key===view?t(eras[key][1]):key;
 const chosen12={2028:'concord',2029:'firstworks',2030:'foundation30',2031:'ledger2031',2032:'singapore32',2033:'charter2033',2034:'assembly2034',2035:'tidemaps',2036:'busanagenda',modern:'charter2033',science:'wafercount',trade:'commonbase',railways:'firstworks',voices:'foundation30',roots:'bandung',talks:'concord',treaty:'charter2033',union:'tidemaps',heritage:'macao',peace:'singapore32',formation:'charter2033'};
 const pick12=[chosen12[key],...list].find(id=>list.includes(id)&&id!=='aseanplus'&&RECORDS[id]?.photo);
 const heroPic=RECORDS[pick12]?.photo;
 const used12=new Set([heroPic]);
 const hero12=heroPic?link(pick12,frame(heroPic,picCaption(heroPic),false)+`<small>${picCaption(heroPic)}</small>`,'hist12',key):`<div class="date12">${esc(selected)}</div>`;
 const desc=view==='roots'?t('histContext'):topicTrail?t('histCases'):t('histlead');
 const selection=(x,v,cl='')=>`<a class="${cl}" ${key===x?'aria-current="page"':''} href="${url('history',x)}">${v}</a>`;
 const filters=`<nav class="eraNav" aria-label="${t('histSelect')}">${Object.entries(eras).map(([id,[dates,label]])=>selection(id,`<strong>${dates}</strong>${t(label)}`,id===view?'isOn':'')).join('')}</nav>`;
 const yearsNav=`<nav aria-label="${t('histStep')}" class="yearJump"><h3>${t('histStep')}</h3><div>${years.map(y=>selection(y,y)).join('')}</div></nav>`;
 const guide=`<nav class="topicJump" aria-label="${t('histPath')}"><h3>${t('histPath')}</h3>${Object.entries(trails).map(([id,[name]])=>selection(id,t(name))).join('')}</nav>`;
 const rows=list.map((id,i)=>{
  let f=RECORDS[id].photo;
  let date=eventDate(id);
  const thumb12=(!f||used12.has(f)||['aseanplus','snowlibrary','yuanstudy','protocols2034','claudecase','schoolpass'].includes(id))?'':frame(f,picCaption(f),i>2);
  if(thumb12)used12.add(f);
  return `<li><article class="record">${link(id,`<div class="entryMeta"><time datetime="${dateOf(id)}">${date}</time></div><div class="entryStory"><h3>${title(id)}</h3><p>${intro(id)}</p></div>${thumb12}`,'recordBody',key)}</article></li>`;
 }).join('');
 const after=key==='roots'?'talks':key==='talks'?'treaty':key==='treaty'?'union':'modern';
 return `<section class="historyTop"><div><span class="eyebrow">${t('collection')}</span><h1>${title('history')}</h1><p>${desc}</p></div>${hero12}</section>${filters}<div class="archiveColumns"><div class="eventList"><div class="listTitle"><h2>${selected}</h2><span>${t('histNum')} · ${number(list.length)}</span></div><ol>${rows}</ol>${key==='modern'?'':link('history',t(eras[after][1])+' · '+eras[after][0],'solid',after)}</div><aside class="eraSide"><div>${chronology35(key)}${yearsNav}${guide}<details class="mobileTopics"><summary>${t('histPath')}</summary>${guide}</details><p class="historyNote">${t('histApply')}</p></div></aside></div>`;
}
function archiveRecord(k){
 const rec=RECORDS[k], a=rec.text[lng],f=rec.photo, real=rec.era==='roots';
 const ctx=param&&periodList(param).includes(k)&&(Object.hasOwn(eras,param)||Object.hasOwn(trails,param)||param===yearOf(k))?param:real?'roots':'modern';
 const keys=periodList(ctx), i=keys.indexOf(k);
 const adjacent=(j,label)=>keys[j]?link(keys[j],`<small>${t(label)} · ${yearOf(keys[j])}</small><strong>${title(keys[j])}</strong>`,'seqItem',ctx):'';
 const imageInfo=picCaption(f);
 const panel=!f||ANNUAL.uniq.withoutArchivePanel.includes(k)?'':`<figure class="recordPic ${f==='ay10'?'notePic':''}">${image(f,imageInfo,false)}<figcaption>${imageInfo} ${f==='ay10'?link('currency',title('currency'),'','10'):link('credits')}</figcaption></figure>`;
 const sourceLinks=rec.sources?.length?`<section class="sourcesArchive"><h3>${t('histNotes')}</h3>${rec.sources.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(new URL(u).hostname.replace(/^www\./,''))}</a>`).join('')}</section>`:'';
 const nextSteps={
 jianzhen:['sinan'],sinan:['macao'],bandung:['aseanplus'],aseanplus:['rcep'],rcep:['ledger2031'],concord:['firstworks','lastbus'],labgap:['lab2032','wafercount'],aoyama:['hakkoichiu'],hakkoichiu:['aoyama'],firstworks:['concord','lastbus'],foundation30:['remembrance','schoolpass'],rason2031:['throughtrain'],ledger2031:['commonbase'],delay2032:['charter2033','assembly2034'],lab2032:['labgap','wafercount'],gdp2032:['charter2033','commonbase'],charter2033:['delay2032','assembly2034'],assembly2034:['protocols2034','lastbus'],protocols2034:['sixseats'],sixseats:['protocols2034','tidemaps'],macao:['sinan'],tidemaps:['mediation','busanagenda'],openmodels:['claudecase'],claudecase:['openmodels'],wafercount:['lab2032'],lastbus:['firstworks'],throughtrain:['rason2031'],twoclocks:['assembly2034'],commonbase:['gdp2032','sixseats'],busanagenda:['tidemaps','schoolpass'],schoolpass:['foundation30','busanagenda'],mediation:['tidemaps'],yuanstudy:['tidemaps'],snowlibrary:['schoolpass']};
 if(k==='charter2033') nextSteps[k]=[...(nextSteps[k]||[]),'airways2033'];
 const linked=(nextSteps[k]||[]).filter(x=>!rec.related.includes(x));
 const more=`<aside class="archiveMore"><h3>${t('story')}</h3>${stack(rec.related)}${linked.length?`<h3 class="sideLabel">${t('histRead')}</h3>${stack(linked)}`:''}${sourceLinks}<div class="recBack">${link('history',t('histToList'),'solid',ctx)}</div></aside>`;
 const block=n=>`<section><h2>${a[n]}</h2><p>${a[n+1]}</p></section>`;
 return `<article class="reading archiveReader"><div class="archiveKicker">${link('history',t('collection'),'',ctx)} <span>${eventDate(k)}</span> <span>${t(real?'histPart':'histFuture')}</span></div><h1>${a[0]}</h1><p class="lead">${a[1]}</p><div class="archiveColumns"><div class="archiveBody">${panel}${k==='singapore32'?pactSummary():''}${block(2)}${block(4)}<div class="archiveLine">${a[8]}</div>${block(6)}${readingLinks35(k)}${utility(false)}</div>${more}</div><nav class="recordSeq">${adjacent(i-1,'histPrev')}${adjacent(i+1,'histAfter')}</nav></article>`;
}




const tributeRefs=[
 ['refEA','https://www.gofundme.com/f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway'],
 ['refFamily','https://apnews.com/article/0a49da4e4cb8e9fbaf00aa63b7b6cd45'],
 ['refVillage','https://news.southcn.com/node_de9aedeec1/5405791830.shtml'],
 ['refMarch','https://apnews.com/article/16a45ae71f458404233451efbe35f29b']
];
const refAt=i=>`<a target="_blank" href="${tributeRefs[i][1]}" rel="noopener noreferrer">${t(tributeRefs[i][0])} ↗</a>`;
const floral=`<svg class="sprig" width="106" height="156" viewBox="0 0 106 156" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round">
<path d="M38 153C79 113 67 83 60 62M57 127Q28 113 19 78Q51 89 57 127ZM65 103Q97 93 98 53Q68 72 65 103ZM61 87Q34 69 9 68Q22 99 63 98M17 76Q44 83 62 97M57 125Q40 104 26 88M69 99Q85 81 95 61"/>
<g transform="translate(58 39) rotate(-14)">${Array.from({length:10},(_,i)=>`<path transform="rotate(${i*36})" d="M0-6C-10-14 -7-32 -1-34C7-36 10-18 0-6Z M0-10L0-26"/>`).join('')}<circle r="6" /></g></svg>`;

const jackyPhoto=(band=false)=>{
 const label=[1,3,6].includes(lng)?(lng===1?'梁杰才':'梁傑才'):'Jacky Liang';
 const portrait=`<img src="media/jacky.jpg" alt="${esc(label)}" width="1206" height="1386" decoding="async" fetchpriority="high">`;
 return `<figure class="jackyPhoto ${band?'jackySmall':'jackyLarge'}">${band?link('remembrance',portrait,'jackyCrop'):`<div class="jackyCrop">${portrait}</div>`}<figcaption>${band?'':`<strong>${[3,6].includes(lng)?'梁傑才':'梁杰才'}</strong>`}<a href="https://github.com/elaine-luuu/Justice-for-Jacky-Liang/blob/main/%E5%8E%9F%E5%A7%8B%E7%B4%A0%E6%9D%90%E5%8C%85/jacky-liang-memorial-portrait.jpg" target="_blank" rel="noopener noreferrer">Justice for Jacky Liang ↗</a></figcaption></figure>`;
};


function memorial(){
 const bio=PEOPLE.remembrance[lng];
 return `<article class="reading inMemory"><div class="meta">${t('bionote')}</div><h1>${bio[0]}</h1>
 <div class="columns">${jackyPhoto()}<div class="articletext"><p class="lead">${bio[1]}</p>
 ${bio.slice(2).map((p,i)=>`<section><h2>${t('mem'+(i+1))}</h2><p>${p}</p><div class="reference">${refAt([1,2,1,3][i])}</div></section>`).join('')}
 ${utility(false)}</div><aside><p>${t('nameEA')}</p><div class="reference">${refAt(0)}</div><hr><div class="meta">${t('afterlifeEA')}</div><p>${t('separateEA')}</p>${link('foundation',title('foundation')+' →','more')}</aside></div></article>`;
}
const tributeBand=()=>`<div class="memBand">${jackyPhoto(true)}<div><div class="meta">${t('bionote')}</div><h2>${link('remembrance')}</h2><p>${intro('remembrance')}</p>${link('remembrance',t('more')+' →','more')}</div>${floral}</div>`;
function foundation(){
 return opening('foundation')+tributeBand()+`<section class="chronicleTitle"><div class="meta">${t('afterlifeEA')}</div><p>${intro('foundation')}</p></section>`+
 `<section class="fundFeature">${link('bridge',frame('debate',picCaption('debate'),false))}<div><div class="meta">2030 — 2036</div><h2>${link('bridge')}</h2><p>${intro('bridge')}</p>${link('bridge',t('more')+icon('next',19),'solid')}</div></section>`+
 `<div class="columns fundcopy"><div><h2>${t('equal')}</h2>${[t('firstFund'),...PEOPLE.foundation[lng].slice(2)].map(p=>`<p>${p}</p>`).join('')}</div><aside><h3>${t('story')}</h3>${stack(['report-projects','report-school','charter','schoolpass','review','hearing'])}${archiveMenu('foundation')}</aside></div>`+
 fundPrinciples()+head(t('projects'),'review',title('review'))+projectTiles(true)+`<p class="caption">${t('caption')} ${link('credits')}</p><p class="caption">${t('separateEA')}</p>`+utility(false);
}



function routePoster(){
 return image('airways',t('img_airways'),false);
}
function routeMeta(){
 return `<div class="meta">${link('news',t('rail'),'','rail')} · <time datetime="${NEWDATES.airways}">${fmt(NEWDATES.airways)}</time></div>`;
}
function routeHeadline(){
 const k='airways';
 return link(k,`${routePoster()}<div class="airStory">
 <div class="meta">${t('rail')} · <time datetime="${NEWDATES[k]}">${fmt(NEWDATES[k])}</time></div>
 <h2>${title(k)}</h2><p>${intro(k)}</p><p>${cards[k][lng][2]}</p>
 <span class="more">${t('more')} ${icon('next',17)}</span></div>`,'airLead');
}
function routeArticle(){
 const localFolder=globalThis.location?.protocol==='file:'&&typeof MEDIA==='undefined';
 const story=cards.airways[lng];
 return `<article class="airReport">
 <div class="airBody">${opening(page,story[1],routeMeta())}
 <p>${story[3]}</p>
 <p>${story[2]} ${link('airways2033',title('airways2033'),'airOrigin','2033')}</p>
 <p>${story[6]}</p>
 <p>${story[4]}</p>
 ${utility(false)}</div>
 <figure class="airSheet"><button data-air-poster aria-label="${esc(t('view')+' · '+t('img_airways'))}">${routePoster()}</button>
 <figcaption>${story[5]}</figcaption><div class="airTools"><button data-air-poster>${icon('zoom',18)}${t('view')}</button>
 <a ${localFolder?'target="_blank" rel="noopener"':'download="East-Asia-Airways-C929-2035.png"'} data-air-file href="media/airways.png">${t(localFolder?'view':'savePoster')} · PNG</a></div></figure>
 <nav class="airRelated" aria-label="${t('story')}"><h2>${t('story')}</h2>${stack(['charter2033','assembly2034','enlargement'])}${link('news',t('allnews'),'more')}</nav>
 </article>`;
}

function library(k){
 let isNews=k==='news', filters=isNews?['all','economics','rail','science','community','eco','members']:['all','adopted','draft','archDoc'], active=filters.includes(param)?param:'all';
 let keys=groups[k].filter(id=>active==='all'||(isNews?topic[id]===active:id==='accord'?active==='archDoc':active!=='archDoc'&&draft.includes(id)===(active==='draft')));
  const featured=isNews?(active==='economics'?['loan','basket','invoice','archive']:['media','daily','moon','archive']):['draftcharter','rights','school'];
 const leadNews=isNews&&keys.includes('airways')?routeHeadline():'';
 if(leadNews) keys=keys.filter(id=>id!=='airways');
 const shortcuts=isNews?'<nav class="newsExtra" aria-label="'+t('story')+'">'+
 [link('atlas'),...featured.filter(id=>!keys.includes(key35(id))).map(id=>link(key35(id)))].join('')+'</nav>':toplinks35(featured);
 return opening(k)+(isNews?'':shortcuts)+`<nav class="filters" aria-label="${t('filter')}">${filters.map(f=>link(k,t(f),active===f?'selected':'',f)).join('')}</nav>`+(isNews?leadNews+`<div class="grid newsGrid">${keys.map(newsCard).join('')}</div>`+shortcuts:`<div class="docshelf">${keys.map(id=>link(id,`${icon('book',32)}<div><small>${codes[id]} · ${id==='accord'?t('archDoc'):draft.includes(id)?t('under'):t('adopted')}</small><h2>${title(id)}</h2><p>${intro(id)}</p></div>${icon('next',24)}`)).join('')}</div>`);
}
function photosGrid(list=photos.map((a,i)=>i)){
 return `<div class="grid photos">${list.map(i=>`<button class="photo" data-photo="${i}">${frame(photos[i][0],picCaption(photos[i][0]))}<span>${picCaption(photos[i][0])}${icon('zoom',18)}</span></button>`).join('')}</div>`;
}
function gallery(){
 const indices=photos.map((_,i)=>i),order=['shplenary','accessiondesk','trainsea','luna'];
 const time=i=>order.indexOf(photos[i][0]);
 const year=i=>+(knownYears12[photos[i][0]]||0);
 return opening('gallery',t('photohelp'))+head(t('records12'))+photosGrid(indices.filter(i=>!scene12(photos[i][0])).sort((a,b)=>year(b)-year(a)))+head(t('render12'))+photosGrid(indices.filter(i=>scene12(photos[i][0])).sort((a,b)=>time(a)-time(b)))+`<p class="caption">${link('credits')}</p>`}
const notes=[1,5,10,20,50,100,500];
function currency(){
 const n=notes.includes(Number(param))?Number(param):10;
 return opening('currency',MONEY[lng][1],t('specimen')+' · 2035')+`<div class="money"><div><nav class="tabs" aria-label="${t('currency')}">${notes.map(v=>link('currency',v,v===n?'selected':'',v)).join('')}</nav><h2>${n} · ${MONEY[lng][notes.indexOf(n)+2]}</h2><p>${t('specimen')} · 2035</p>${stack(['report-cash','report-digital','report-wallet','yuanstudy','taipei','market'])}</div>
 <button data-money="${n}" class="banknote" aria-label="${t('view')}">${image('ay'+n,MONEY[lng][notes.indexOf(n)+2],false)}${icon('zoom')}</button></div>`+calculator35()+toplinks35(['basket','rates','invoice']);
}
const creditText=(id,name)=>name==='OpenAI'?(id==='shplenary'?t('archView')+' · ':'')+t('artIllustration')+' · OpenAI':name;
function showView(n){
 const dialog=$('#viewer');modalIndex=(n+modalList.length)%modalList.length;
 let [img,desc,source]=modalList[modalIndex];
 let info=CRED.find(([k])=>k===img);
 dialog.innerHTML=`<div class="viewtop"><span>${modalIndex+1} / ${modalList.length}</span><button data-close aria-label="${t('close')}">${icon('close',25)}</button></div><div class="show"><button data-step="-1" aria-label="${t('prev')}">${icon('prev',30)}</button>${image(img,desc,false)}<button data-step="1" aria-label="${t('next')}">${icon('next',30)}</button></div><div class="viewbottom"><div>${desc}<small>${info?creditText(img,info[1])+' · '+link('credits'):''}</small></div>${source?link(source,title(source)+icon('next',17),'more'):''}</div>`;
 if(modalList.length===1){
  dialog.querySelectorAll('[data-step]').forEach(b=>b.remove());
  dialog.querySelector('.show').classList.add('singlePhoto35');
  dialog.querySelector('.viewtop span').textContent=img==='airways'?'East Asia Airways':t('interviews35');
 }
 if(!dialog.open)dialog.showModal();
}
function credits(){
 const resized=['Кадрирование для сайта · WebP','网页适配裁切及转码 · WebP','Cropped for display · WebP','掲載用にトリミング · WebP','화면에 맞춰 자른 사진 · WebP','Cắt ảnh cho trang web · WebP','網頁適配裁切及轉碼 · WebP'][lng]||'WebP';
 return opening('credits',t('photohelp'))+`<p>${resized}</p><div class="creditlist"><div>${link("remembrance",t("view"),"creditTag")}<div><strong>${title("remembrance")}</strong><a href="https://github.com/elaine-luuu/Justice-for-Jacky-Liang/blob/main/%E5%8E%9F%E5%A7%8B%E7%B4%A0%E6%9D%90%E5%8C%85/jacky-liang-memorial-portrait.jpg" rel="noopener noreferrer" target="_blank">Justice for Jacky Liang ↗</a></div></div>${CRED.map(([im,name,url,license,addr])=>`<div>${(frame(im,picCaption(im)))}<div><strong>${picCaption(im)}</strong>${url?`<a href="${esc(url)}" target="_blank" rel="noopener">${name}</a>`:`<small class="artCredit">${creditText(im,name)}</small>`}${license?`<a href="${addr}" target="_blank" rel="noopener">${license}</a>`:''}</div></div>`).join('')}</div>`;
}
function rail(id){
 return `<section class="line"><div class="meta">${t('rail')} · ${fmt(NEWDATES[id])}</div><h2>${link(id)}</h2><ol>${NEWROUTES[id][lng].map(x=>`<li>${x}</li>`).join('')}</ol></section>`;
}
const weights=[['mainland',3,'china'],['tw',1,'china'],['hk',.5,'china'],['mo',.5,'china'],['japan',2,'japan'],['rok',1.5,'rok'],['dprk',.5,'dprk'],['vietnam',1,'vietnam'],...newMembers.map((k,i)=>[k,[1,1,1,.5,2,.5][i],k])];
const number=n=>Number(n).toLocaleString(langCodes[lng]);

const chambers={
 polit:['assemblyOrg','lawType','actPol',9,13],
 econ:['econOrg','ecoType','actEco',12,16],
 cons:['headsOrg','conType','actCon',11,11]
};
const chamber=()=>Object.hasOwn(chambers,param)?param:'polit';
const seatList=mode=>mode==='cons'?states.map(k=>[k,1,k]):mode==='econ'?weights:weights.map(([a,w,c],i)=>[a,(i===2||i===3) ? 0.5 : 1,c]);
function tally(mode,chosen){
 const rows=seatList(mode), voted=new Map(), max=new Map();
 let total=0;
 rows.forEach(([,w,c],i)=>{
   max.set(c,(max.get(c)||0)+w);
   if(chosen.has(i)){voted.set(c,(voted.get(c)||0)+w);total+=w}
 });
 const yes=states.filter(c=>(voted.get(c)||0)>max.get(c)/2);
 const count=yes.length,needed=mode==='cons'?11:8, met=total>=chambers[mode][3],many=count>=needed;
 return {total,count,needed,cn:voted.get('china')||0,cnCap:max.get('china'),inCN:yes.includes('china'),ok:met&&many,
  reason:met&&many?'passed':mode==='cons'?'needAll':met?'needState':many?'needVote':'needBoth'};
}
function votes(){
 const mode=chamber(),[name,kind,motion,minimum,cap]=chambers[mode];
 const pre=mode==='cons'?Array.from({length:10},(_,i)=>i):[0,1,4,5,6,7,8,9,10];
 const tab=Object.keys(chambers).map(m=>`<a href="${url('governance',m)}" ${mode===m?'aria-current="page" class="selected"':''}>${t(m)}</a>`).join('');
 return `<section class="booth voting"><nav class="tabs" aria-label="${t('institution')}">${tab}</nav>
 <div class="voteLayout"><div class="proposal"><div class="meta">${t(name)} · ${t(kind)}</div>
 <h2>${t(motion)}</h2><p>${t('minVotes')}　${mode==='cons'?t('needAll'):t('supportYes')+' '+minimum+' / '+cap+'　·　'+t('countrySupport')+' 8 / 11'}</p>
 <output aria-live="polite" aria-atomic="true"></output>
 <div class="result"><button data-demo>${t('demoVote')}</button><button data-reset>${t('clearVote')}</button></div></div>
 <div><h3>${t('vote')}</h3><p>${t('checkYes')} ${mode==='cons'?t('oneSeat'):t('howVote')}</p><div class="balls">
 ${seatList(mode).map(([area,w,c],i)=>`<label><input type="checkbox" value="${w}" data-seat="${i}" data-country="${c}" ${pre.includes(i)?'checked':''}><span>${title(area)}</span><b>${number(w)}</b></label>`).join('')}
 </div></div></div></section>`;
}
function recalc(){
 if(page!=='governance')return;
 const el=$('.booth output');if(!el)return;
 const mode=chamber(),[, , ,min,cap]=chambers[mode];
 const r=tally(mode,new Set($$('.balls input:checked').map(x=>+x.dataset.seat)));
 const meter=(key,x,maximum,floor)=>`<div class="meter"><div>${t(key)} <b>${number(x)} / ${maximum}</b></div><span><i style="width:${x/maximum*100}%"></i><em style="left:${floor/maximum*100}%"></em></span></div>`;
 el.className=r.ok?'pass':'fail';
 el.innerHTML=(mode==='cons'?'':meter('supportYes',r.total,cap,min))+meter('countrySupport',r.count,11,r.needed)+
 `<div class="verdict">${t(r.ok?'passed':'failed')}</div>`+(!r.ok?`<p>${t(r.reason)}</p>`:'')+
 (mode!=='cons'?`<p class="cnCount">${t('cnSummary')}　${number(r.cn)} / ${r.cnCap}<br>${t(r.inCN?'cnIn':'cnOut')}</p>`:'');
}
function powerPage(){
 return opening('governance',intro('governance'))+votes()+readingLinks35('governance')+
 `<article class="reading powerCopy"><div class="columns"><div class="articletext"><h2>${t('room')}</h2>${LAW.governance[lng].slice(2).map((p,i)=>`<h3>${t(['assemblyOrg','econOrg','countrySupport','headsOrg'][i])}</h3><p>${p}</p>`).join('')}${utility(false)}</div><aside><h3>${t('story')}</h3>${stack(['votingrule','voice','hearing','bodies','finance','charter'])}${archiveMenu('governance')}</aside></div></article>`;
}



groups.docs.splice(1,0,'accord');
menus.docs.splice(2,0,'accord');
menus.about.splice(3,0,'singapore32');
codes.accord='SG · 16.11.2032';
photos.push(['singaporehall','img_singaporehall','singapore32']);
for(const k of [...states,'observers','origins','charter','principles','membership','maritime','cooperation']){
 histTracks[k]=[...new Set([...(histTracks[k]||[]),'singapore32'])].sort((a,b)=>chronology.indexOf(a)-chronology.indexOf(b));
}
related.origins.unshift('accord');

const fundPrograms=['access','parks','festival','nightway','shorelife','grainshare'];
const fundValue=k=>t('fundVal'+fundPrograms.indexOf(k));
Object.assign(cover,{nightway:'taistation',shorelife:'wetland',grainshare:'ricepeople'});
Object.assign(cover,{care:'streetbot',taipei:'taipeihall',charter:'charter12',cooperation:'exchange',membership:'accessiondesk',brief:'charter12',origins:'railway',protocol:'accessiondesk'});
Object.assign(cover,{hearing:'terminal12',growth:'fall',harvest:'ag1',governance:'jpdiet',anthropic:'aitech',tickets:'terminal12'});
Object.assign(cover,{saigon:'saigon12',transport:'express12'});
Object.assign(cover,{"report-daily":"galbot","report-moon":"luna","report-media":"wire35","report-credit":"finance35","report-rates":"fx35","report-digital":"settle35","report-robot":"plant35","opensource":"code35","report-stone":"rock35","anthropic":"compute35"});
const destinations12={kansai35:'airways2033',"wire35":"report-media","finance35":"report-credit","fx35":"report-rates","settle35":"report-digital","plant35":"report-robot","code35":"opensource","rock35":"report-stone","compute35":"anthropic",railvn:'transport',saigon12:'saigon',express12:'transport',
 ballot:'voice',railway:'origins',fuzhou:'china',lecture:'japan',money:'commonbase',fishboats:'mediation',railhall:'delay2032',taistation:'nightway',exchange:'cooperation',group3:'festival',smileasia:'grainshare',coast:'vietnam',railasia:'transport',busancity:'rok',pal1:'china',sunmoon:'china',ag1:'harvest',shmeeting:'gdp2032',macau:'macao',haiphong:'ledger2031',jpdiet:'aoyama',wetland:'shorelife',aitech:'openmodels',wind:'green',optics:'lab2032',
 luna:'report-moon',galbot:'report-daily',streetbot:'care',concord12:'concord',charter12:'charter2033',taipeicity:'china',fabnew:'wafercount',port31:'rason2031',ceramic34:'macao',terminal12:'hearing',rd12:'wafer',fall:'growth',debate:'foundation30'
};
for(const [id,key] of Object.entries(destinations12)){
 const entry=photos.find(row=>row[0]===id);
 if(entry)entry[2]=key;
 else photos.push([id,'img_'+id,key]);
}
const programsSidebar={
 access:['schoolpass','growth','review'],parks:['voice','hearing','review'],festival:['cooperation','voice','review'],
 nightway:['remembrance','bridge','transport','review'],shorelife:['maritime','tidemaps','mediation','review'],grainshare:['harvest','opensource','tariffs','review']
};
for(const [id,arr] of Object.entries(programsSidebar))related[id]=['foundation','principles',...arr];
histTracks.nightway=['foundation30','assembly2034'];
histTracks.shorelife=['tidemaps','mediation','busanagenda'];
histTracks.grainshare=['ledger2031','lab2032','openmodels'];
for(const [k,list] of Object.entries({transport:['nightway'],maritime:['shorelife'],harvest:['grainshare'],cooperation:['festival','shorelife'],voice:['parks'],principles:['access','nightway','shorelife','grainshare'],review:fundPrograms,bridge:['nightway'],vietnam:['shorelife','grainshare'],indonesia:['shorelife'],cambodia:['grainshare'],growth:['grainshare']})){
 related[k]=[...new Set([...(related[k]||[]),...list])];
}
for(const list of [groups.foundation,menus.foundation])list.splice(list.indexOf('review'),0,...fundPrograms.slice(3));
function projectTiles(full=false){
 const keys=full?fundPrograms:fundPrograms.slice(0,3);
 return `<div class="grid portraits fundCards">${keys.map((k,i)=>link(k,frame(cover[k],picCaption(cover[k]))+`<div><small>${fundValue(k)}</small><h3>${title(k)}${icon('next',21)}</h3>${full?`<p>${intro(k)}</p>`:''}<span class="archiveTag12">${picCaption(cover[k])}</span></div>`,'portrait')).join('')}</div>`;
}
function fundPrinciples(){
 return `<section class="goalsFund"><h2>${t('fundGoals')}</h2><p>${t('fundLead')}</p>${link('principles',title('principles')+icon('next',17),'more')}</section>`;
}
function programBlock(k){
 return `<section class="purposeFund"><small>${t('fundLink')}</small>${link('principles',fundValue(k)+icon('next',20))}</section>`;
}


const pactChapters=['preamble','sea','dokdo','korea','rights','japan','deposit'];
const instrument=i=>i>=1&&i<=5?t('deed'+i):'';
const termKind=i=>t(['partiesEA','bindEA','effectEA'][i%3]);
const pactNumber=i=>String(i+1).padStart(2,'0');
function pactSummary(){
 return `<div class="pactBox"><div>${icon('book',25)}${link('accord',t('fullTerms')+' →')}</div><nav aria-label="${t('termsNav')}">${pactChapters.slice(1,-1).map((p,i)=>link('accord',t('terms'+(i+1))+icon('next',16),'',p)).join('')}</nav></div>`;
}
function pactPage(){
 const active=pactChapters.indexOf(param), a=LAW.accord[lng];
 const navItem=(p,i)=>`<a href="${url('accord',p)}"${active===i?' aria-current="page"':''}><span>${i<0?icon('book',17):pactNumber(i)}</span>${i<0?t('allTerms'):t('terms'+i)}</a>`;
 const item=(p,i)=>`<section class="pactSection"><h2><span>${pactNumber(i)}</span>${t('terms'+i)}</h2>${instrument(i)?'<p class="pactDeed">'+instrument(i)+'</p>':''}<dl>${[0,1,2].map(j=>`<dt>${termKind(j)}</dt><dd>${a[2+3*i+j]}</dd>`).join('')}</dl></section>`;
 const pager=active===-1?'':`<div class="pactNext">${link('accord',icon('prev',19)+t('allTerms'))}${active<6?link('accord',t('terms'+(active+1))+icon('next',19),'',pactChapters[active+1]):link('singapore32',title('singapore32')+icon('next',19))}</div>`;
 return `<article class="reading pactArticle"><div class="archiveKicker">${link('history',t('histPeace'),'','peace')} <span>${t('archDoc')}</span> <span>${t('histFuture')}</span></div>${opening('accord',a[1],codes.accord)}<div class="pactLayout"><nav aria-label="${t('termsNav')}"><h3>${t('termsNav')}</h3>${navItem('',-1)}${pactChapters.map(navItem).join('')}</nav><div id="pactText"><div class="pactHead">${link('singapore32',title('singapore32')+' →')}<span>${t('histFuture')}</span></div>${active<0?pactChapters.map(item).join(''):item(param,active)}${pager}${utility(true)}</div></div></article>`;
}


function points(k,i){
 if(k==='accord')return (i%3===0?[t('terms'+Math.floor(i/3)),instrument(i/3)].filter(Boolean).join('\n')+'\n':'')+termKind(i);
 let n=i+1;
 if(k==='bridge')return t('bridge'+i);
 if(fundPrograms.includes(k))return t(['fundHow','fundTest'][i]);
 if(k==='voice')return t(['citizen','direct','indirect','parliament','mandate'][i]);
 if(k==='votingrule'||k==='charter'||k==='protocol'||draft.includes(k))return [1,3,6].includes(lng)?'第'+n+t('article'):lng===4?'제'+n+'조':t('article')+' '+n;
 return '';
}
function details(k){
 let doc=isDoc(k),isMeeting=k in datesH;
 let stamp=k==='bridge'?t('afterlifeEA'):doc?`${codes[k]} · ${draft.includes(k)?t('under'):t('adopted')}`:NEWDATES[k]?t(topic[k]):isMeeting?t('assemblyArea')+' · '+HISTORY[lng][datesH[k]][0]:title(parentOf(k));
 if(NEWDATES[k])stamp+=' &nbsp; / &nbsp; '+fmt(NEWDATES[k]);
 let body=cards[k]?.[lng].slice(2)||[];
 if(isMeeting)body=k==='shanghai34'?[t('shOutcome'),t('shOutcome2'),NEWS.enlargement[lng][2]]:k==='taipei35'?[...LAW.taipei[lng].slice(2)]:[t('bsAgenda'),RECORDS.busanagenda.text[lng][5],RECORDS.busanagenda.text[lng][7]];
 
 let relatedKeys=related[k]||(routes.includes(k)?[...routes.filter(x=>x!==k),'transport','tickets']:['charter','topics','history']);
 let content=body.map((s,i)=>(points(k,i)?`<h3>${points(k,i)}</h3>`:'')+`<p>${s}</p>`).join('');
 if(fundPrograms.includes(k))content=programBlock(k)+content;
 if(k==='voice')content=link('governance',t('toPower')+' →','more')+content+stack(['hearing','votingrule']);
 if(k==='hearing'||k==='votingrule')content+=link('governance',t('vote')+' →','solid');
 if(k==='bridge')content+=link('schoolpass',title('schoolpass')+' →','solid');
 if(k==='finance')content=budgetPanel()+content;
 if(k==='principles')content+=head(t('projects'),'foundation',title('foundation'))+stack(fundPrograms);
 if(k==='cooperation')content+=head(t('histProjects'))+stack(['mediation','schoolpass','ledger2031','snowlibrary','singapore32']);
 if(k==='principles')relatedKeys=relatedKeys.filter(key=>!fundPrograms.includes(key));
 if(states.includes(k))content=profile(k)+content;
 let f=ANNUAL.uniq.fmap[k]||cover[k],photo=photos.findIndex(row=>row[0]===f);
 let imageblock=photo!==-1?`<button class="photo featurePic" data-photo="${photo}">${frame(f,picCaption(f),false)}<span>${picCaption(f)} ${icon('zoom',18)}</span></button>`:`<div class="featurePic">${frame(f,picCaption(f),false)}<p class="caption">${picCaption(f)} ${link('credits')}</p></div>`;
 if(ANNUAL.uniq.noimage.includes(k))imageblock='';
 if(k==='anthropic'||k==='opensource') content=pressImage(k)+content;
 content=readingLinks35(k)+content;
 const special=k==='governance'?votes():k==='transport'?routesBox():routes.includes(k)?rail(k):isMeeting?head(t('story'))+stack(relatedKeys):'';
 return `<article class="reading ${k==='bridge'?'bridgeArticle':''}">${opening(k,intro(k),stamp)}<div class="columns"><div class="articletext">${doc||isMeeting||k==='transport'||k==='finance'?'':imageblock}${k==='transport'?special:''}${isMeeting?'<h2>'+t(k==='busan36'?'future':'current')+'</h2>':''}${content}${k==='transport'?'':special}${utility(doc)}</div><aside>${isMeeting||doc||k==='transport'||k==='finance'?imageblock:''}${isMeeting?'':`<h3>${t('story')}</h3>${stack(relatedKeys)}`}${doc?link('docs',t('alldocs'),'solid'):''}${archiveMenu(k)}</aside></div></article>`;
}

// Annual review — the archive and the 2035 programme have separate identifiers.
const sections35={
 robot35:['daily','day','accessibility','robot','people'],
 money35:['media','credit','loan','bond'],
 currency:['rates','basket','digital','wallet','invoice','cash'],
 moon35:['moon','network','stone'],
 brief:['why','draftcharter','rights','decision','cases','projects','school'],
 more35:['archive','busan','notes']
};
const key35=k=>'report-'+k;
const section35=k=>Object.keys(sections35).find(s=>sections35[s].includes(k));
const atlasItems=Object.values(sections35).flat();
const date35={media:'2035-12-31',credit:'2035-12-21',moon:'2035-12-22',daily:'2035-12-19',rates:'2035-12-28',robot:'2035-12-01',digital:'2035-12-28',stone:'2035-12-22'};
const category35={media:'economics',credit:'economics',moon:'science',daily:'community',rates:'economics',robot:'science',digital:'economics',stone:'science'};
const bridge35={
 finance:['media','credit','loan','bond','network'],economy:['media','credit','rates','invoice'],market:['rates','digital','invoice'],tech:['daily','people','moon','archive'],robots:['daily','robot','people'],
 care:['people','day'],wafer:['people','stone'],chips:['robot','people'],harvest:['robot','accessibility'],cooperation:['cases','network','projects'],taipei:['digital','cash','busan'],busan36:['busan','projects','school'],busanagenda:['busan','projects'],taipei35:['cash','basket','digital'],charter:['draftcharter','why'],protocol:['rights'],membership:['rights'],principles:['why','projects'],governance:['decision'],bodies:['decision','rights'],hearing:['projects','day'],origins:['why'],growth:['projects','accessibility'],tickets:['projects','decision'],voice:['projects','school'],votingrule:['decision'],saigon:['projects'],schoolpass:['projects','school'],openmodels:['school'],ledger2031:['invoice'],yuanstudy:['cash','digital','rates'],snowlibrary:['accessibility','stone'],charter2033:['draftcharter'],commonbase:['media','rates','credit'],bridge:['projects'],transport:['day','loan'],opensource:['school','cases'],tariffs:['invoice','cases']
};
function plain35(s){return s.replace(/\[([^\]|]+)\|([^\]]+)\]/g,'$2').replaceAll('**','')}
function ref35(s){
 return esc(s).replace(/\[([\w@/-]+)\|([^\]]+)\]/g,(_,key,txt)=>{
   if(Object.hasOwn(ANNUAL.refs,key))return `<a class="ref35" href="${esc(ANNUAL.refs[key])}" target="_blank" rel="noopener noreferrer">${txt}${icon('next',16)}</a>`;
   const [k,mode='']=key.split('/');
   return link(k[0]==='@'?key35(k.slice(1)):k,txt,'',mode)
 }).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
}
const edition35=(id,l=lng)=>ANNUAL.items[id].ed[l];
function register35(){
 for(const id of atlasItems){
   const key=key35(id);
   cards[key]=langCodes.map((_,l)=>{
     let [name,meta,body]=edition35(id,l);
     return [name,meta,...body.map(([type,s])=>plain35(type==='tbl'?s.flat().join(' '):s))];
   })
 }
 for(const [k,d] of Object.entries(date35)){NEWDATES[key35(k)]=d;topic[key35(k)]=category35[k];groups.news.push(key35(k))}
 groups.news.sort((a,b)=>NEWDATES[b].localeCompare(NEWDATES[a]));
 menus.topics.unshift('atlas',key35('daily'),key35('rates'));
 menus.news.unshift(key35('media'),key35('credit'),key35('moon'));menus.news.push(key35('archive'));
 menus.institutions.push(key35('decision'));
 menus.docs.push(key35('draftcharter'));
 groups.atlas=atlasItems.map(key35);
}
register35();
const readingLinks35=k=>bridge35[k]?`<section class="same35"><h3>${link('atlas')}</h3>${stack(bridge35[k].map(key35))}</section>`:'';
function highlight35(){
 const secondary=[['daily','60%','study12'],['rates','1 AY','calc35'],['credit','AAA','money35'],['moon','22.12','moon35']];
 return wrap(head(t('atlas'),'atlas',t('overview'))+`<div id="reports" class="spread12">
 ${asiaFeature35()}
 <div class="brief12"><time datetime="2035-12-31">${fmt('2035-12-31')}</time>
 <h2>${link('report-media',t('media12'))}</h2><p>${t('lead12')}</p>
 ${link('report-media',t('press35')+' '+icon('next',17),'solid')}</div>
 </div><nav class="stories12">${secondary.map(([id,n,k])=>link(key35(id),`<b>${n}</b><span>${t(k)}</span>${icon('next',16)}`)).join('')}</nav>`,'annual35')
}
function chronology35(k){
 let ids=(['modern','2035','union'].includes(k)?['robot','daily','credit','moon','stone','digital','rates','media']:k==='science'?['robot','moon','stone']:k==='trade'?['credit','digital','rates','media']:[]);
 if(!ids.length)return '';
 return `<section class="events35"><h3>${link('atlas')}</h3>${ids.map(id=>link(key35(id),`<time datetime="${date35[id]}">${fmt(date35[id])}</time> <span>${title(key35(id))}</span>`)).join('')}</section>`
}
function atlas35(){
 const current=Object.hasOwn(sections35,param)?param:'';
 return opening('atlas',t('mission'),fmt('2035-12-31'))+`<div class="atlasGrid"><aside><nav class="atlasMenu" aria-label="${t('atlas')}">${['',...Object.keys(sections35)].map(k=>link('atlas',t(k||'all'),current===k?'sel35':'',k)).join('')}</nav></aside>
 <div>${Object.keys(sections35).filter(k=>!current||k===current).map(k=>`<section class="atlasSection"><h2>${t(k)}</h2>${sections35[k].map(id=>link(key35(id),`<h3>${title(key35(id))}</h3><p>${intro(key35(id))}</p>`)).join('')}</section>`).join('')}</div></div>`
}
function toplinks35(ids){return `<div class="pick35">${ids.map(id=>link(key35(id))).join('')}</div>`}
function pressImage(k){
 const im=cover[k],pos=photos.findIndex(([key])=>key===im);
 const [,by,url,lic,rights]=CRED.find(row=>row[0]===im);
 return `<figure class="storyPic35 pressPic"><button type="button" data-photo="${pos}" aria-label="${esc(t('view')+' · '+picCaption(im))}">${image(im,picCaption(im),false)}<span>${icon('zoom',20)}</span></button>
 <figcaption>${picCaption(im)} · <a href="${url}" target="_blank" rel="noopener noreferrer">${esc(by)}</a> · <a href="${rights}" target="_blank" rel="noopener noreferrer">${esc(lic)}</a> · ${link('credits')}</figcaption></figure>`;
}
const fact35=(id,d=title(key35(id)))=>link(key35(id),d);
const decimal35=(n,m=6)=>new Intl.NumberFormat(langCodes[lng],{maximumFractionDigits:m}).format(n);
const rate35={'AY':1,...Object.fromEntries(ANNUAL.quotes.map(([k,n])=>[k,n*0.8]))};
const currency35=k=>k==='AY'?t('currency'):new Intl.DisplayNames([langCodes[lng]],{type:'currency'}).of(k);
function calculator35(){
 let options=v=>Object.keys(rate35).map(k=>`<option value="${k}" ${k===v?'selected':''}>${k} · ${esc(currency35(k))}</option>`).join('');
 return `<section class="converter35" data-fx><div class="heading35"><h2>${t('calc35')}</h2><time datetime="2035-12-28">${fmt('2035-12-28')}</time></div>
 <div class="fxGrid"><div><label for="amount35">${t('value35')}</label><input id="amount35" inputmode="decimal" value="100" maxlength="17" autocomplete="off"><select id="from35" aria-label="${esc(t('value35'))}">${options('AY')}</select></div>
 <button type="button" data-swap35 aria-label="${esc(t('swap35'))}" title="${esc(t('swap35'))}"><svg width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true"><path d="M3 7h17m-5-5 5 5-5 5M21 17H4l5 5m-5-5 5-5"/></svg></button>
 <div><label for="result35">${t('target35')}</label><output id="result35" aria-live="polite">${decimal35(500)}</output><select id="to35" aria-label="${esc(t('target35'))}">${options('CNY')}</select></div></div>
 <div class="mini35"><span id="quote35">1 AY = 5 CNY</span>${['USD','JPY','KRW','EUR','RUB'].map(k=>`<button type="button" data-quote35="${k}">${k}</button>`).join('')}</div><p>${t('test35')} ${fact35(page===key35('rates')?'basket':'rates')}</p></section>`
}
function recalc35(){
 if(!$('#amount35'))return;
 let v=$('#amount35').value.trim().replace(/\s/g,'').replace(/，/g,',');
 if(v.includes(',')&&v.includes('.'))v=v.lastIndexOf(',')>v.lastIndexOf('.')?v.replace(/\./g,'').replace(',','.'):v.replace(/,/g,'');
 else if((v.match(/,/g)||[]).length>1&&/^\d{1,3}(,\d{3})+$/.test(v))v=v.replace(/,/g,'');else v=v.replace(',','.');
 let from=$('#from35').value,to=$('#to35').value,r=rate35[to]/rate35[from];
 const ok=/^(?:\d+\.?\d*|\.\d+)$/.test(v)&&+v<=1e12;
 $('#amount35').setAttribute('aria-invalid',String(!ok));
 $('#result35').textContent=ok?decimal35(+v*r,Math.abs(+v*r)<.001?10:6):'—';
 $('#quote35').textContent=`1 ${from} = ${decimal35(r,9)} ${to}`;
}
function wallet35(){
 return `<section class="wallet35"><div class="heading35"><h2>${t('currency')} · AY</h2><strong>10 AY</strong></div><p>800 JPY + 20 JPY (${t('fee35')})</p>
 <button class="solid" data-check35>${t('check35')}</button><div hidden id="receipt35" aria-live="polite"><b>820 JPY = ${decimal35(8.2)} AY</b> · ${t('balance35')} ${decimal35(1.8)} AY</div><p>${t('test35')}</p></section>`
}
function data35(id){
 if(id==='media') return `<nav class="bulletinLinks35" aria-label="${t('press35')}">${[['report-credit','AA+ → AAA'],['report-rates','1 AY = '+new Intl.NumberFormat(langCodes[lng],{minimumFractionDigits:2}).format(.8)+' USD'],['economy','≈ 50%']].map(([k,v])=>link(k,`<time datetime="${NEWDATES[k]}">${fmt(NEWDATES[k])}</time><strong>${v}</strong><span>${t(k==='report-rates'?'calc35':k==='economy'?'shareLabel35':'creditLabel35')} ${icon('next',16)}</span>`)).join('')}</nav>`;
 if(id==='rates')return calculator35();
 if(id==='wallet')return wallet35();
 if(id==='daily')return `<section class="bars35"><h3>${t('sample35')} · ${decimal35(11000)}</h3>${[[60,'hum35'],[84,'week35'],[58,'own35']].map(([n,k])=>`<div><b>${n}%</b><div><span>${t(k)}</span><div class="progress35"><i style="width:${n}%"></i></div></div></div>`).join('')}</section>`;
 if(id==='credit')return `<aside class="rating35"><span>AA+</span><strong>AAA</strong><div>${fmt('2034-12-12')}</div><div>${fmt('2035-12-21')}</div></aside>`;
 if(id==='basket')return `<div class="mix35">${['CNY','JPY','KRW','VND','SGD'].map((k,i)=>`<div style="flex:${[40,25,15,10,10][i]}">${k}<b>${[40,25,15,10,10][i]}%</b></div>`).join('')}</div>`;
 if(id==='moon'){let k='luna';return `<figure class="storyPic35 ${k}">${image(k,picCaption(k),false)}<figcaption>${picCaption(k)} · ${link('credits')}</figcaption></figure>`}
 return ''
}


const pic35=(f,label=t('img_'+f))=>`<figure class="storyPic35">${image(f,label,false)}<figcaption>${label}</figcaption></figure>`;
function extern35(k,txt){
 return `<a class="external35" href="${esc(ANNUAL.refs[k])}" target="_blank" rel="noopener noreferrer">${esc(txt)}</a>`
}
function asiaFeature35(){
 return `<figure class="asiaFeature35">
 <button class="hallZoom asiaZoom35" type="button" data-asia-cover aria-label="${esc(t('view')+' · '+t('asiaCaption35'))}">${image('asia-show',t('asiaCaption35'),false)}<span aria-hidden="true">${icon('zoom',21)}</span></button>
 <figcaption><small>${t('editorial')} · Ivy Li / Robin Xing</small>
 ${link('report-archive',`<span>${t('yarchive')} · 2024–2026</span>${icon('next',16)}`,'asiaArchive35')}</figcaption></figure>`
}
function story35(id){
 const cat=section35(id),[name,lead,copy]=edition35(id);
 const compact=![0,1,2,6].includes(lng);
 let refs=ANNUAL.items[id].see, group=sections35[cat],n=group.indexOf(id);
 const body=(x,locale)=>x.map(([kind,s],idx)=>{
  if(kind==='tbl')return table35(s,id);
  if(id==='daily'&&idx==2&&locale===lng&&!compact) return `<p>${ref35(s)}</p><figure class="storyPic35 galbot35">${image('galbot',picCaption('galbot'))}<figcaption>${picCaption('galbot')} · ${link('credits')}</figcaption></figure>`;
  if(kind==='h')return `<h2>${ref35(s)}</h2>`;
  if(kind==='b')return `<div class="watch35">${ref35(s)}</div>`;
  return `<p${kind==='i'?' class="note35"':''}>${ref35(s)}</p>`;
 }).join('');
 const press=id==='archive'?`<div class="tv35"><a class="tvFrame" href="${ANNUAL.refs.yicai26}" rel="noopener noreferrer" target="_blank">${image('yicai35','邢自强 · Yicai · 15.02.2026',false)}<span>▶ &ensp; Yicai &nbsp; · &nbsp; 11:57</span></a></div>`:'';
 const originals=id==='archive'&&compact?`<div class="source35">${extern35('yicai26','Yicai · 15.02.2026')}${extern35('yicai24','Yicai · 28.11.2024')}${extern35('ms','Morgan Stanley · 20.11.2026')}</div>`:'';
 const archive=id==='notes'?`<div class="source35">${Object.entries({yicai26:"Yicai · 15.02.2026",yicai24:"Yicai · 28.11.2024",ms:"Morgan Stanley · 20.11.2026",eucred:"European Commission · EU credit strength",imf:"IMF · SDR",bis:"BIS · Project Dunbar",hk:"HKMA · HKD",mo:"AMCM · MOP",ifr:"IFR · World Robotics",cnsa:"CNSA · 月球科研站"}).map(([k,v])=>extern35(k,v)).join('')}</div>`:'';
 const shortTable=compact&&id==='rates'?table35([['ISO',t('currency'), '1 USD','1 AY','100 → AY'],...ANNUAL.quotes.map(([k,y])=>[k,currency35(k),decimal35(y),decimal35(rate35[k]),decimal35(100/rate35[k])])],id):'';
 const jump={cash:'currency',draftcharter:'charter',decision:'governance',rights:'protocol',projects:'schoolpass',school:'openmodels',busan:'busan36',digital:key35('wallet')};
 return `<article class="reader35">${opening(page,lead,link('atlas',t(cat),'',cat))}
 <div class="reportGrid35"><div class="reportText35 ${id==='day'?'diary12':''}">
 ${press}${data35(id)}${['credit','rates','digital','robot','media','stone'].includes(id)?pressImage(key35(id)):''}${body(copy,lng)}${id==='daily'&&compact?pic35('galbot',picCaption('galbot')+' · '+link('credits')):''}${originals}${shortTable}${archive}
 ${jump[id]?link(jump[id],title(jump[id]),'solid'):''}
 ${compact?`<details class="original35"><summary>${t('orig35')}</summary><div lang="ru"><h2>${edition35(id,0)[0]}</h2><p>${edition35(id,0)[1]}</p>${body(edition35(id,0)[2],0)}</div></details>`:''}
 ${utility(false)}</div>
 <aside>${id==='media'?link('home',t('focus12')+' '+icon('next',15),'more','reports'):''}<h3>${t('story')}</h3>${stack(refs)}<div class="side35">${link('atlas',t('atlas'))}${id!=='notes'?fact35('notes'):''}</div></aside></div>
 <nav class="pager35">${[group[n-1],group[n+1]].map((k,i)=>k?link(key35(k),`<small>${t(i?'next':'prev')}</small>${title(key35(k))}`):link('atlas',`<small>${t('atlas')}</small>${t(cat)}`,'',cat)).join('')}</nav></article>`
}
function table35(rows,id){
 return `<div tabindex="0" class="table35"><table class="table-${id}"><thead><tr>${rows[0].map(v=>`<th scope="col">${ref35(v)}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(row=>`<tr>${row.map((s,i)=>i?`<td>${ref35(s)}</td>`:`<th scope="row">${id==='cash'?link('currency',s,'',Number(s)):ref35(s)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`
}


const indexed=[...new Set(['atlas',...navs,...Object.keys(cards),...Object.keys(datesH),'session','currency','data','history','gallery','credits','map','brief'])];
function directory(){
 return opening('map')+`<div class="mapgrid">${Object.entries({...groups,session:Object.keys(datesH),history:chronology,services:['gallery','credits','data','search']}).map(([key,val])=>`<div><h2>${key==='services'?t(key):link(key)}</h2>${stack(val)}</div>`).join('')}</div>`;
}
function search(){
 let normal=s=>s.toLowerCase().normalize('NFC').replace(/八[红紅纮紘]一宇/g,'八纮一宇').replace(/[\u00c0-\u024f\u1e00-\u1eff]/gu,c=>c.normalize('NFD').replace(/\p{M}/gu,'')).replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
 let q=normal(param).split(' ').filter(Boolean);
 const pactHit=pactChapters.find((p,i)=>{
  let body=normal([LABEL['terms'+i],LABEL['deed'+i]||[],LAW.accord.map(row=>row.slice(2+3*i,5+3*i))].flat(4).join(' '));
  return q.length&&q.every(word=>body.includes(word));
 });
 const scores=indexed.map(k=>{
 let rows=cards[k]||[],pic=photos.filter(p=>p[2]===k).map(a=>LABEL[a[1]]),other=fundPrograms.includes(k)?LABEL['fundVal'+fundPrograms.indexOf(k)]:k==='accord'?pactChapters.map((p,i)=>[LABEL['terms'+i],LABEL['deed'+i]||[]]):k==='history'?[LABEL.collection,LABEL.histlead]:k==='currency'?MONEY:k==='data'?['50% 80% 11',LABEL.stats2,LABEL.stats3]:k==='gallery'?photos.map(x=>LABEL[x[1]]):k in datesH?[HISTORY.map(h=>h[datesH[k]]),k==='shanghai34'?[LABEL.shOutcome,LABEL.shOutcome2]:k==='busan36'?LABEL.bsAgenda:LAW.taipei]:[];
 let titles=normal([title(k),RECORDS[k]?.date||'',...(rows.length?rows.map(r=>r[0]):LABEL[k]||[]),codes[k]||''].join(' '));
 let body=normal([titles,k,rows,pic,other,['airways','airways2033'].includes(k)?'PVG East Asia Airways 东亚航空 東亞航空 東亜航空 동아시아항공':'' ,k==='airways'?'AKL 75条国际航线 75條國際航線':'' ,k==='report-media'?'The Asia Show Bloomberg Ivy Li 经济新闻 经济公报 經濟新聞 經濟公報 экономика экономический бюллетень новости press release annual bulletin':k==='report-archive'?'邢自强 邢自強 Robin Xing 首席对策 Yicai Morgan Stanley Син Цзыцян 摩根士丹利':k==='report-rates'?'AY 亚元汇率 亞元匯率 курс валют exchange rates':k==='report-moon'?'月球基地 月面基地 лунная база lunar base':k==='report-daily'?'人形机器人 具身智能 人形機器人 具身智慧 Embodied AI humanoid robots роботы-гуманоиды человекоподобные роботы воплощённый искусственный интеллект 机器人 機器人 робот 生活':[],k==='brief'?chapters.map(x=>title(x)):[],NEWROUTES[k]||[],NEWDATES[k]||RECORDS[k]?.date||''].flat(6).join(' '));
 return [k,q.every(word=>body.includes(word))?1+q.filter(word=>titles.includes(word)).length*3:0];
 }).filter(a=>a[1]).sort((a,b)=>b[1]-a[1]);
 return opening('searchTitle')+`<form class="bigsearch"><input type="search" name="q" aria-label="${t('search')}" maxlength="100" placeholder="${t('search')}" value="${esc(param)}"><button class="solid">${t('apply')}</button></form>`+(!q.length?head(t('outlook'))+stack(['taipei','foundation','transport','currency']):!scores.length?`<p>${t('none')}</p>`:`<h3>${esc(param)} · ${scores.length}</h3><div class="results">${scores.map(([k])=>k==='accord'&&pactHit?link(k,'<h2>'+title(k)+' · '+t('terms'+pactChapters.indexOf(pactHit))+'</h2><p>'+(instrument(pactChapters.indexOf(pactHit))||intro(k))+'</p>','',pactHit):link(k,`<h2>${title(k)}</h2><p>${intro(k)||title(parentOf(k))}</p>`)).join('')}</div>`);
}
function contents(){
 if(page==='airways')return routeArticle();
 if(page==='atlas')return atlas35();
 if(page.startsWith('report-'))return story35(page.slice(7));
 if(Object.hasOwn(RECORDS,page))return archiveRecord(page);
 switch(page){
 case 'about':case 'institutions':case 'topics':case 'session':return navgroup(page);
 case 'members':return membersList();
 case 'brief':return overview();
 case 'governance':return powerPage();
 case 'accord':return pactPage();
 case 'history':return history();
 case 'news':case 'docs':return library(page);
 case 'remembrance':return memorial();
 case 'foundation':return foundation();
 case 'currency':return currency();
 case 'gallery':return gallery();
 case 'credits':return credits();
 case 'map':return directory();
 case 'search':return search();
 case 'data':return opening(page,intro('economy'),'2035')+statBlock()+toplinks35(['media','rates','credit','daily','robot','network'])+head(t('story'))+grid(['economy','chips','transport']);
 default:return details(page);
 }
}


function render(){
 $('#viewer').close();
 let [locale,slug,option='']=location.hash.replace(/^#\/?/,'').split('/');
 if(slug==='miyazaki')slug='hakkoichiu';
 const old=page,previousLanguage=lng;
 lng=Math.max(0,langCodes.indexOf(locale));
 page=(indexed.includes(slug)||slug==='search')?slug:'home';
 try{param=decodeURIComponent(option).slice(0,100)}catch{param=''}
 if(page!==old||page==='home'&&previousLanguage===lng)slide=0;
 document.documentElement.lang=langCodes[lng];document.title=(page==='home'?'':title(page)+' · ')+t('brand')+' · 2035';
 $('header').innerHTML=header();$('main').innerHTML=page==='home'?home():crumbs(page)+`<div class="wrap interior">${contents()}</div>`;$('footer').innerHTML=footer();recalc();
 if(page!==old||previousLanguage!==lng||page==='search'||page==='atlas'||page==='members'||page==='history'){window.scrollTo(0,0);$('main').focus({preventScroll:true})}
 if(page==='accord'&&pactChapters.includes(param))$('#pactText')?.scrollIntoView({block:'start'});
 else if(page==='accord'&&old===page)window.scrollTo(0,0);
 if(page==='home'&&param==='reports')requestAnimationFrame(()=>document.querySelector('.annual35')?.scrollIntoView({block:'start'}));
}
function closeMenus(except){
 toggleFly();
 $$('[data-menu]').forEach(b=>{if(b.dataset.menu!==except){b.setAttribute('aria-expanded','false');const m=document.getElementById(b.dataset.menu);m.classList.remove('open');if(b.dataset.menu==='langs')m.hidden=true}});
}
function notify(text){
 let box=$('#notice');box.textContent=text;clearTimeout(timer);timer=setTimeout(()=>box.textContent='',2300);
}

document.addEventListener('input',e=>{if(e.target.closest('[data-fx]'))recalc35()});
document.addEventListener('change',e=>{if(e.target.closest('[data-fx]'))recalc35()});
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-swap35')){
  const a=$('#from35'),z=$('#to35');[a.value,z.value]=[z.value,a.value];recalc35()
 }
 if(b.dataset.quote35){$('#to35').value=b.dataset.quote35;recalc35()}
 if(b.hasAttribute('data-check35')){
   let receipt=$('#receipt35');receipt.hidden=!receipt.hidden;b.textContent=t(receipt.hidden?'check35':'reset35')
 }
});


document.addEventListener('submit',e=>{
 e.preventDefault();let q=new FormData(e.target).get('q').trim();closeMenus();location.hash=url('search',q);
});
document.addEventListener('click',async e=>{
 let b=e.target.closest('button,a');if(!e.target.closest('.tools, #lookup, .navpair, .nav'))closeMenus();
 if(e.target===$('#viewer'))$('#viewer').close();
 if(!b)return;
 let d=b.dataset;
 if(d.fly){toggleFly(d.fly);return}
 if(d.dismiss!==undefined){closeMenus();$('[data-menu=langs]').focus();return}
 if(b.tagName==='A'){$('#viewer').close();closeMenus();if(b.hash===location.hash&&b.getAttribute('href')?.startsWith('#/')&&['','home'].includes(page)){slide=0;render();window.scrollTo(0,0)}}
 if(d.skip!==undefined){e.preventDefault();$('main').focus();$('main').scrollIntoView()}
 if(d.menu){
 let open=b.getAttribute('aria-expanded')==='true';closeMenus();if(!open){let m=document.getElementById(d.menu);m.hidden=false;m.classList.add('open');b.setAttribute('aria-expanded','true');if(d.menu==='lookup')$('input',m).focus()}
 }
 if(d.slide!==undefined){let i=$$('.controls button').indexOf(b);slide=+d.slide;$('.hero').outerHTML=hero();$$('.controls button')[i].focus({preventScroll:true})}
 if(d.top!==undefined){window.scrollTo({top:0,behavior:'smooth'});$('.brand').focus({preventScroll:true})}
 if(d.photo!==undefined){modalList=photos.map(([p,l,k],i)=>[p,picCaption(p),fundPrograms.includes(page)&&+d.photo===i?'foundation':k]);showView(+d.photo)}
 if(d.airPoster!==undefined){modalList=[['airways',t('img_airways'),'']];showView(0)}
 if(d.asiaCover!==undefined){modalList=[['asia-show',t('asiaCaption35'),'report-archive']];showView(0)}
 if(d.money!==undefined){modalList=notes.map((n,i)=>['ay'+n,n+' · '+MONEY[lng][i+2],'']);showView(notes.indexOf(+d.money))}
 if(d.step)showView(modalIndex+ +d.step);
 if(d.close!==undefined)$('#viewer').close();
 if(d.demo!==undefined){const initial=chamber()==='cons'?Array.from({length:10},(_,i)=>i):[0,1,4,5,6,7,8,9,10];$$('.balls input').forEach(x=>x.checked=initial.includes(+x.dataset.seat));recalc();return}
 if(d.reset!==undefined){$$('.balls input').forEach(x=>x.checked=false);recalc()}
 if(d.print!==undefined)window.print();
 if(d.share!==undefined){
 try{await navigator.clipboard.writeText(location.href);notify(t('copied'))}catch{window.prompt(t('share'),location.href)}
 }
 if(d.download!==undefined){
 let data=[t('brand'),codes[page],...cards[page][lng].map((s,i)=>i<2||!points(page,i-2)?s:points(page,i-2)+'\n'+s),(page==='remembrance'?t('bionote'):t('siteImprint'))].join('\r\n\r\n');
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',data],{type:'text/plain;charset=utf-8'}));a.download=`EAU-${page}-${langCodes[lng]}.txt`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
});
document.addEventListener('change',e=>{if(e.target.matches('.balls input'))recalc()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeMenus();
 if($('#viewer').open&&['ArrowRight','ArrowLeft'].includes(e.key))showView(modalIndex+(e.key==='ArrowRight'?1:-1));
});
document.addEventListener('focusin',e=>{if(!e.target.closest('.nav'))toggleFly();if(!e.target.closest('.languages')&&$('#langs')&&!$('#langs').hidden){$('#langs').hidden=true;$('[data-menu=langs]').setAttribute('aria-expanded','false')}});
window.addEventListener('hashchange',render);render();

