'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const time=n=>[Math.floor(n/60),n%60].map(i=>String(i).padStart(2,'0')).join(':');
const unique=a=>[...new Set(a)];
const key=f=>f.brand+' '+f.model;
const products=arr=>{const seen=new Set();return arr.filter(f=>!seen.has(key(f))&&seen.add(key(f)))};
const siblings=f=>films.filter(x=>key(x)===key(f)||x.also.includes(key(f)));
const choices=['tech','format','ranking','brand','tag','region','length','transcript','sourceKind','kind','platform','scope'];
const approvedChannels=new Set(["102999485","334504319","UC1Pehid4uWYubBGOIiXxT5g","UC1pdHXxJqSWw16IYlszBtsw","UC26E_8Ic6cc087pvMPUPFxg","UC2PyUUBPi7llRGplhMuD4pQ","UC3O8-tKnz9VUn3sxZKyKN3w","UC55-9MGcJNCsjqJkd92QaOQ","UC6vopISsINRLQ8seRlI_LtA","UC83Y-C8XDB3oT4leLCLNAjQ","UC8rG_rY1nVFiA5TPr5wn_aQ","UC9KAEEmWnKkiBeskVPDYCZA","UCBmmlFTvy2kFAt-Dag5_RvQ","UCCY5ydvJD6932sh4XQGifxQ","UCDHzBIQTttun4uMqdrrDFow","UCE5_hf5ONW6_qy9ShfYfB4w","UCE_M8A5yxnLfW0KghEeajjw","UCEcQ67PZzEwT-KjArqSABYg","UCEwgQGIA2RbRw26CDYoMp7Q","UCF1r4PwQThOxSc7u8lRu9HQ","UCFef2uixxi97tJW1tzMEVVg","UCG2D173IlWnQHUTS07ytGsw","UCGApUy961i7yO9Bwyhlk1Ng","UCGydomqJ5rxysB3_fM2eDEg","UCIG1k8umaCIIrujZPzZPIMA","UCIc0o0CggOWuJkUMAVM750w","UCIeQNnr116tFPpXDKmh0BlQ","UCK8sQmJBp8GCxrOtXWBpyEA","UCMVrFdXvbLLPziDG2EClOBQ","UCMWc04n2YO39TRyi1I1o9pw","UCM_zp2dVNflkGFWAFM_N7lg","UCMvU45BF5djZfTHt_LRKlyA","UCMxOngpi4-zldLy74GR8O3Q","UCNHPnm8RtlOecbQvNoBSxZw","UCOF_rGP9ceGECcB3XF9duHQ","UCOM61QsEfmNP2SUatVuHZWg","UCS4dnU2hWlmXXUmlWcjLpWQ","UCSszI_zUkVVA24WVuTYpHTQ","UCTnRxVUPssiL7H29ON07t_Q","UCUyuR2sKOBY_xGsqS96LRbQ","UCVglx3dLXqH4AK0z7EtEB0g","UCVuMOibSbsHf1r7AHP94kXg","UCWwgaK7x0_FR1goeSRazfsQ","UCYJfBLIIENhbHRRkI-Ym3Bg","UCYMQlZIkycbW-cRJ6iCt-Vg","UCYSykG-ykEIPCdb4_m3j6TQ","UCYhBEzv0vW8-CGxyNRbhHdQ","UCYsGDdaYQYf6F-9QcOnqBZA","UCZHtMqL0Ivh1r9IkbucVOMw","UC_SggUNME1hp78RzaSNiwmA","UC_UQRjdxZcQx3Q5rR_LMpCA","UC_YymFnfP7fPksveAIaNWeA","UC_h93pIJS9IWSBaiREG5fMA","UCaSesep0nNvpBRdupr3hHaA","UCbsdetLQR8M0E4xNGG7J2cw","UCcAiLQedIECDmaqQMyer2Dw","UCcdxzpFrj3uRPh96GrUIoOQ","UCf-xFf4xPcT9DVdOkcCaScg","UCfB2Djtmzwk-T8SUQOOMatg","UCfJcxY7o1UjUQE4oObwritw","UCfL9JLuOMbd-zdzF0OBpplA","UCgn0XMUGLhuDVw4lETlVvIw","UCh9rQNLp-t0vclsRKVLz-Iw","UCiKPFvWsJBlucrYU8kJMkaQ","UCj5WaQjidIovKdKx2-hCtuw","UCjGiTRADisfosxZxXjd5BpQ","UCjbDetzwA_Z5l50DypYg47w","UCkBq_YnsofQR7qmVYr-bm_w","UCkoWRP4ZR668eIeFOJo0t8w","UCmYpN0wCNC-b2Eu7zJebqEw","UCnEdfCdbxJJ9ouWKLSRCRRw","UCnLS-_h6WguQ0Ey4K-bjdgw","UCpCJK3d3RtwqcEOv5J46G9w","UCpNx2NVKY7j13vfs_Sfk1uQ","UCq8Ynh1czUZ5v852qN8u8UA","UCrGjmFNE5m3ffHv-YWE7scw","UCsqqf_JZcqzaLSRbgfzPtlQ","UCtc46ORU2AvYl-M5RkQOi7g","UCtcY3uHsQ9kE2WE2g0iU8tg","UCtlrTzBW642gFMkq3pc2a4g","UCtoGkVd-dOdBEhtW4jEULYg","UCu0PPsTkcyLbpVr8HUhxCLQ","UCuGE7ExCJ63o0GYBVlEZqyw","UCuZJV3QQdS_emYdWD2tDbHg","UCv5iVjD-tFfl04V4AB4XRYw","UCv9D51_Ry4RNx_mqbCZ300Q","UCwS7hR9C0VUnpaXpd8tf7Bw","UCwcGgM9SAqGxYwnDygf2W9g","UCxXBf4VPjQPATHonTpqBQXQ","UCxgXU2YkS5IyCs5bMws3lgA","UCzOiHHMdnpa993K2dzPf3KQ"]);
const approvedStudios=new Set(["StinkFilms","上海动观文化传播有限公司","加利谷影业CALDECOTT FILMS","野渡YEDO","黑开唛"]);
for(let i=films.length-1;i>=0;i--){
 const f=films[i];
 if(!Number.isSafeInteger(f.views)||f.views<1000||!approvedChannels.has(f.publisherId)||!f.sourceReview||!f.sourceEvidence)films.splice(i,1);
}
const annualFilms=films.filter(f=>f.date.startsWith('2026-')&&Number(f.duration)<=480);
let annual=new URLSearchParams(location.search).get('year')==='2026',solo=annual,limit=36;
const countModels=a=>unique(a.flatMap(f=>[key(f),...f.also])).length;
const label=f=>f.variant?f.brand+' '+f.variant:key(f);
function changeYear(on){
 annual=on;
 const u=new URL(location.href);
 if(on)u.searchParams.set('year','2026');else u.searchParams.delete('year');
 if(location.protocol!=='file:')history.replaceState(history.state,'',u);
 if(!location.hash)hero();
}
const cats=['手表','手环','戒指','眼镜','耳机','其他穿戴','空间监测','健康器械','营养补充'];
const brands=unique(films.map(f=>f.brand)).sort((a,b)=>a.localeCompare(b,'en'));
const src=f=>f.url;
const cover=f=>f.poster;
const brandURL=b=>'#brand/'+encodeURIComponent(b);
const fullURL=f=>'#film/'+f.id;
const stats=a=>'关联 '+countModels(a)+' 款产品 · '+a.length+' 条发布记录';
const projects=[{"url":"https://www.xinpianchang.com/a13707491","title":"安克Anker × 马思纯 | 声阔睡眠耳机深睡舱A30","mid":"","date":"2026-06-04","count":"8.8k","brand":"soundcore","model":"Sleep A30","group":"本土创作","credit":"导演 Bonnie蔓 · 马思纯 · 野渡制作 YEDO","idea":"观察马思纯怎样用表情和动作呈现难以入睡的感受。","link":"","platform":"新片场","id":"13707491","checked":"2026-12-27","zh":"","publisher":"野渡YEDO","sourceKind":"广告制作机构","viewsFloor":8800},{"url":"https://www.xinpianchang.com/a13787290","title":"HUAWEI WATCH GT7&吴磊|此刻就出发","mid":"Mk6B4xB1zxO79LAP","date":"2026-08-19","count":"7.3k","brand":"HUAWEI","model":"WATCH GT 7 系列","group":"本土创作","credit":"吴磊 · 华为运动健康代言项目 对照华为终端的 16","idea":"秒预告，记录出发前的动作和产品第一次露出。","link":"BV1uBM96xEeC","platform":"新片场","id":"13787290","checked":"2026-12-27","zh":"","publisher":"上海动观文化传播有限公司","sourceKind":"广告制作机构","viewsFloor":7300},{"url":"https://www.xinpianchang.com/a13842852","title":"华为 X 吴磊 WATCH 6 TVC","mid":"bKG8QdMobEJ7RJMy","date":"2026-10-14","count":"3.7k","brand":"HUAWEI","model":"WATCH 6","group":"本土创作","credit":"吴磊 · 制片主任 大飞","idea":"记录吴磊抬腕前后的动作，判断哪个生活任务最适合引出功能。","link":"","platform":"新片场","id":"13842852","checked":"2026-12-27","zh":"","publisher":"上海动观文化传播有限公司","sourceKind":"广告制作机构","viewsFloor":3700},{"url":"https://www.xinpianchang.com/a13700029","title":"HUAWEI WATCH Fit 5 pro","mid":"1xNm49LXDNNwEBVK","date":"2026-05-28","count":"3.3k","brand":"HUAWEI","model":"WATCH FIT 5 Pro","group":"本土创作","credit":"制片与监制 黑开唛 · 监制 寶拉","idea":"观察影片如何在第一句参数出现前交代佩戴场景。","link":"","platform":"新片场","id":"13700029","checked":"2026-12-27","zh":"华为 WATCH Fit 5 Pro","publisher":"黑开唛","sourceKind":"广告制作机构","viewsFloor":3300},{"url":"https://www.xinpianchang.com/a13700027","title":"HUAWEI WATCH Fit 5 Niki熊猫🐼","mid":"9WxJ7lVk1gR481kM","date":"2026-05-28","count":"3.5k","brand":"HUAWEI","model":"WATCH FIT 5","group":"国内发布","credit":"Niki 熊猫主题 · 导演待核","idea":"对照海外熊猫短片，比较角色动作与跟练提示的节奏。","link":"","platform":"新片场","id":"13700027","checked":"2026-12-27","zh":"","publisher":"黑开唛","sourceKind":"广告制作机构","viewsFloor":3500},{"url":"https://www.xinpianchang.com/a13813157","title":"华为 HUAWEI｜Watch 6 Pro","mid":"gyDjwo8JOlO4xv1q","date":"2026-09-10","count":"2.0w","brand":"HUAWEI","model":"WATCH 6 Pro","group":"本土创作","credit":"制作 黑开唛 · 混音与声音设计 关睿","idea":"观察声音设计怎样引出手表的第一项功能。","link":"","platform":"新片场","id":"13813157","checked":"2026-12-27","zh":"","publisher":"黑开唛","sourceKind":"广告制作机构","viewsFloor":20000},{"url":"https://www.xinpianchang.com/a13883574","title":"HUAWEI｜华为 WATCH Air","mid":"","date":"2026-11-24","count":"2.7k","brand":"HUAWEI","model":"WATCH Air","group":"本土创作","credit":"制作 黑开唛、无暇","idea":"观察拍摄角度怎样体现机身厚度和佩戴感。","link":"","platform":"新片场","id":"13883574","checked":"2026-12-27","zh":"","publisher":"黑开唛","sourceKind":"广告制作机构","viewsFloor":2700},{"url":"https://www.xinpianchang.com/a13228376","title":"HUAWEI LUCA｜Watch D2 腕部动态血压检测仪","mid":"Mnp8wWvvJpB7K0lG","date":"2024-11-27","count":"1.3k","brand":"HUAWEI","model":"WATCH D2","group":"本土创作","credit":"导演 胡越 · 制作 黑开唛","idea":"观察腕部特写怎样让观众看懂气囊与测量动作。","link":"","platform":"新片场","id":"13228376","checked":"2026-12-27","zh":"","publisher":"黑开唛","sourceKind":"广告制作机构","viewsFloor":1300},{"url":"https://www.xinpianchang.com/a13515638","title":"华为 WATCH GT 6 陪你驭风而行","mid":"9WxJ7lLKmJL781kM","date":"2025-10-22","count":"6.1k","brand":"HUAWEI","model":"WATCH GT 6 系列","group":"本土创作","credit":"导演 Jones · 制作 Stink Films Shanghai","idea":"对照同名品牌发布，观察骑行速度与腕表信息如何交替。","link":"BV1MKJXzZEx7","platform":"新片场","id":"13515638","checked":"2026-12-27","zh":"","publisher":"StinkFilms","sourceKind":"广告制作机构","viewsFloor":6100},{"url":"https://www.xinpianchang.com/a13468474","title":"Samsung Galaxy Watch8 Launch","mid":"","date":"2025-08-27","count":"2.0k","brand":"Samsung","model":"Galaxy Watch8","group":"国内发布","credit":"协拍与后期制片 加利谷影业 CALDECOTT FILMS","idea":"跟随镜头检查表壳与屏幕的衔接，留意协拍和后期制片署名。","link":"","platform":"新片场","id":"13468474","checked":"2026-12-27","zh":"三星 Galaxy Watch8 发布","publisher":"加利谷影业CALDECOTT FILMS","sourceKind":"广告制作机构","viewsFloor":2000}];
for(let i=projects.length-1;i>=0;i--){
 const p=projects[i];
 if(!approvedStudios.has(p.publisher)||!Number.isSafeInteger(p.viewsFloor)||p.viewsFloor<1000)projects.splice(i,1);
}
const domestic=f=>f.platform==='哔哩哔哩';
const findFilm=id=>films.find(f=>f.id===id);
const project=id=>projects.find(p=>p.id===id);
for(const f of films){
 const other=findFilm(f.cnTarget)||project(f.cnTarget);
 if(f.cnTarget&&(!other||f.cnUrl!==other.url))for(const k of ['cnTarget','cnType','cnTitle','cnReason','cnPlatform','cnUrl'])delete f[k];
 if(f.cnProjects)f.cnProjects=f.cnProjects.filter(project);
}
const localURL=f=>f.cnPlatform==='哔哩哔哩'?'#film/'+f.cnTarget:'#china/'+f.cnTarget;
const district=new URLSearchParams(location.search).get('market');
const market=['cn','pair'].includes(district)?district:'all';
const featureList=films.filter(f=>market==='cn'?domestic(f):market==='pair'?f.cnType&&f.cnType!=='同款参考':true);
const cnNames={'哔哩哔哩':'B站','新片场':'新片场','抖音':'抖音'};
function sourceChip(f){
 if(domestic(f))return '<a class="cnChip" href="'+fullURL(f)+'">B站 · 国内播放</a>';
 if(!f.cnType)return '';
 return '<a class="cnChip" href="'+localURL(f)+'" title="'+esc(f.cnReason)+'">'+cnNames[f.cnPlatform]+' · '+f.cnType+' ↗</a>';
}
function outside(url,label){
 return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>';
}
function otherSources(f,original){
 const list=[];
 if(original!==f){
  list.push('<b>正在查看 B 站同版教程</b><a href="'+fullURL(original)+'/original">切回 '+esc(original.channel)+' 原版</a>'+outside(original.url,'YouTube 原链'));
  list.push('<small>'+esc(original.cnReason)+' 当前时间码和资料对应 B 站作品。</small>');
 }else if(f.cnType){
  list.push('<a class="cnFirst" href="'+localURL(f)+'">'+cnNames[f.cnPlatform]+' · '+f.cnType+' →</a>'+outside(f.cnUrl,'直达国内原帖'));
  list.push('<small>'+esc(f.cnTitle)+'<br>'+esc(f.cnReason)+'</small>');
 }
 if(domestic(f))list.push(outside(f.url,'B站网页播放')+'<small>若内嵌播放受限，请打开国内原帖。中文字幕以原片为准。</small>');
 if(domestic(f)&&original===f){
  const abroad=films.filter(x=>x.cnTarget===f.id&&x.cnType!=='同款参考');
  if(abroad.length)list.push('<details><summary>海外对照 · '+abroad.length+' 条</summary>'+abroad.map(x=>'<a href="'+fullURL(x)+'/original">'+esc(x.channel+' · '+x.title)+' →</a>').join('')+'</details>');
 }
 for(const id of f.cnProjects||[]){
  const p=project(id);if(!p||id===f.cnTarget)continue;
  list.push('<a href="#china/'+id+'">'+esc(p.platform+' · '+p.title)+' →</a>');
 }
 return list.length?'<div class="sourceBox">'+list.join('')+'</div>':'';
}
function caseCard(p){
 const linked=findFilm(p.link);
 const pair=films.filter(f=>f.cnTarget===p.id);
 return '<article class="studioCard"><div class="creditTop"><b>'+esc(p.brand)+'</b><span>'+esc(p.platform+' · '+p.group)+'</span></div>'+
 '<h2><a href="#china/'+p.id+'">'+esc(p.title)+'</a></h2>'+(p.zh?'<div class="translation">'+esc(p.zh)+'</div>':'')+
 '<div class="caseDate">发布于 '+p.date+'　'+(p.count?esc(p.count)+' 有效播放':'播放量暂未核实')+'</div>'+
 '<div class="credit">发布机构 · '+esc(p.publisher)+'<br>'+esc(p.credit)+'</div><p><b>编导看点</b>　'+esc(p.idea)+'</p>'+
 '<div class="cnActions">'+outside(p.url,'到'+p.platform+'观看')+
 (p.creditUrl?outside(p.creditUrl,'主创报道'):'')+
 (p.mid?'<button data-screen="'+p.id+'">站内播放</button>':'')+
 (linked?'<a href="'+fullURL(linked)+'" title="'+esc(linked.title)+'">B站选片 →</a>':'')+
 (pair.length?'<a href="'+fullURL(pair[0])+'/original">海外对照 →</a>':'')+'</div></article>';
}
function studio(id,restore){
 if(id && /^\d+$/.test(id) && !project(id)){$('page').innerHTML=trail()+'<p>这条创作档案已下架。</p><a href="#china">查看现有创作档案 →</a>';return}
 const focus=project(id);
 const subset=focus?[focus]:projects;
 const brand=brands.includes(id)?id:'';
 const kinds=['全部',...unique(projects.map(p=>p.group))];
 $('page').innerHTML=trail(' / <a href="#china">国内创作档案</a>')+
 '<div class="studioHead"><div class="overline">L-ONE　 /　 创作档案</div><h1>在中国，健康故事怎么拍？</h1><p>从人物、场景和动作找创意。收录由广告制作机构发布、有效播放达 1,000 次的作品。本土创作包含国内团队参与或国内人物、活动项目，不据此推断取景地、授权或中文字幕。</p></div>'+
 (focus?'<div class="cnNav"><a href="#china">查看全部创作档案 →</a><a href="#brand/'+brandURL(focus.brand).slice(7)+'">品牌主页 →</a></div>':
 '<div class="cnNav" id="caseTabs">'+kinds.map((v,i)=>'<button aria-pressed="'+(!i)+'" data-group="'+v+'">'+v+'</button>').join('')+'</div>'+
 '<div class="caseSearch"><input id="caseSearch" type="search" aria-label="搜索国内创作" placeholder="搜导演、演员、品牌或制作机构"><span id="caseTotal"></span><button id="caseExport">导出档案 ↓</button></div>')+
 '<div class="caseNote">片长待核，未计入年度八分钟片库。播放量沿用平台展示值，采集于 2026-12-27。部分平台需打开原帖或登录。</div><div class="caseGrid" id="caseGrid"></div>';
 let group='全部',rows=subset;
 function draw(){
  const q=focus?'':$('caseSearch').value.trim().toLowerCase();
  rows=subset.filter(p=>(group==='全部'||group===p.group)&&[p.title,p.brand,p.publisher,p.credit,p.idea,p.zh,p.model,p.platform,p.date].join(' ').toLowerCase().includes(q));
  if(!focus)$('caseTotal').textContent=rows.length+' 条';
  $('caseGrid').innerHTML=rows.map(caseCard).join('')||'<p>暂无匹配作品</p>';
  layoutCards();
 }
 if(!focus){
  $('caseSearch').value=restore?.query??brand;
  group=restore?.group||'全部';
  for(const node of $('caseTabs').children)node.setAttribute('aria-pressed',node.dataset.group===group);
  $('caseSearch').oninput=draw;
  $('caseTabs').onclick=e=>{
   const b=e.target.closest('[data-group]');if(!b)return;
   group=b.dataset.group;
   for(const node of $('caseTabs').children)node.setAttribute('aria-pressed',node===b);
   draw();
  };
  $('caseExport').onclick=()=>writeCSV([['品牌','产品','片名或原帖节选','中文译题','平台','日期','分类','发布机构','署名或来源','编导看点','原链','有效播放（平台显示）','采集日','B站关联选片','海外链接'],...rows.map(p=>[p.brand,p.model,p.title,p.zh,p.platform,p.date,p.group,p.publisher,p.credit,p.idea,p.url,p.count||'暂未核实',p.checked,findFilm(p.link)?.url||'',films.filter(f=>f.cnTarget===p.id).map(f=>f.url).join(' ')])],'国内创作档案');
 }
 draw();
}
function studioPlay(id){
 const p=project(id);if(!p?.mid)return;
 const modal=document.createElement('dialog');modal.className='cnModal';
 modal.innerHTML='<div><b>'+esc(p.title)+'</b><button aria-label="关闭播放器">关闭 ×</button></div>'+
 '<iframe title="'+esc(p.title)+'" allow="fullscreen" allowfullscreen src="https://player.xinpianchang.com/?aid='+id+'&amp;mid='+p.mid+'"></iframe>'+outside(p.url,'若播放受限，请前往新片场观看');
 modal.querySelector('button').onclick=()=>modal.close();
 modal.onclose=()=>modal.remove();document.body.append(modal);modal.showModal();
}

if(market!=="all")solo=true;
const domesticPicks=['BV1uBM96xEeC','BV1XF3W6SE3A','BV16ct26KESZ','BV1sD5K6YENr','BV1o6bA6CEpc'];
function featured(){
 const pool=featureList.filter(f=>!annual||annualFilms.includes(f));
 const picks=market==='cn'?domesticPicks.map(findFilm).filter(f=>pool.includes(f)):[];
 const byDate=pool.sort((a,b)=>b.added.localeCompare(a.added)||b.date.localeCompare(a.date));
 return unique([...products([...picks,...byDate]),...byDate]).slice(0,5);
}
let latest=featured();
let saved=new Set(),cat='',slide=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,timer,matched=[],current='',prev='',backScroll=0;
try{saved=new Set(JSON.parse(localStorage.getItem('lone-health-v1')||'[]').filter(id=>findFilm(id)))}catch{}
function thumb(f,hero=false,detail=false){
 if(!cover(f))return '';
 return '<img alt="'+esc(f.title)+'" src="'+(hero||detail?cover(f).replace('hqdefault','maxresdefault'):cover(f))+'" '+(hero||detail?'fetchpriority="high"':'loading="lazy"')+' referrerpolicy="no-referrer">';
}
document.addEventListener('error',e=>{
 const el=e.target;
 if(el.tagName!=='IMG')return;
 if(el.src.includes('maxresdefault'))el.src=el.src.replace('maxresdefault','hqdefault');
 else if(el.closest('.hero')&&!el.src.endsWith('cover.jpg'))el.src='cover.jpg';
 else el.hidden=true;
},true);
document.addEventListener('load',e=>{const el=e.target;if(el.tagName==='IMG'&&el.naturalWidth<=120&&el.src.includes('maxresdefault'))el.src=el.src.replace('maxresdefault','hqdefault')},true);
function fallback(f,showTime=true){return '<div class="fallback">'+esc(label(f))+'<small>'+esc(f.platform)+(showTime?'　/　'+time(f.duration):'')+'</small></div>'}
const number=new Intl.NumberFormat('zh-CN');
const viewText=f=>f.views===null?'播放量暂未核实':number.format(f.views)+' 次播放';
const productText=f=>(f.variant||f.model)+'｜'+f.category;
const stampText=t=>t.replace('T',' ').replace(/([+-]\d\d:\d\d)$/,' UTC$1');
function filmHeading(f,tag='h3'){
 const bilingual='<'+tag+' class="original" dir="auto">'+esc(f.title)+'</'+tag+'>'+
  (f.zhTitle?'<div class="translation" lang="zh-CN">'+esc(f.zhTitle)+'</div>':'');
 const hint=f.viewsAt?'采集于 '+stampText(f.viewsAt):'档案未提供可核实的播放数字';
 return bilingual+'<div class="filmFacts"><time datetime="'+f.date+'" title="'+esc(stampText(f.publishedAt)||'电视广告档案日期')+'">'+(f.dateKind==='档案日期'?'档案 ':'')+f.date+'</time><span title="'+esc(hint)+'">'+esc(viewText(f))+'</span></div>';
}
function evidence(f){
 const timing=f.publishedAt?'<dt>平台发布时间</dt><dd>'+esc(stampText(f.publishedAt))+'</dd><dt>北京时间</dt><dd>'+esc(stampText(f.beijing))+'</dd>':'<dt>档案日期</dt><dd>'+f.date+' · 首次投放时间暂未核实</dd>';
 return '<details class="evidence"><summary>发布来源与核验记录</summary><dl>'+timing+
  '<dt>入库日期</dt><dd>'+f.added+'</dd><dt>播放量采集</dt><dd>'+esc(f.viewsAt?stampText(f.viewsAt):'无可核实的公开计数')+'</dd>'+
  '<dt>平台与账号</dt><dd>'+outside(f.channelURL,f.platform+' · '+f.channel+' · '+f.sourceKind)+'</dd>'+
  '<dt>来源复核</dt><dd>'+outside(f.sourceEvidence,f.sourceReview)+'</dd>'+
  '<dt>型号范围</dt><dd>'+esc([f.scope,f.variant,...f.also].filter(Boolean).join(' · '))+'</dd>'+
  '<dt>分类依据</dt><dd>'+esc(f.kindBasis)+'</dd>'+
  (f.techProof?'<dt>技术依据</dt><dd>'+esc(f.techProof)+'</dd>':'')+
  '<dt>数据来源</dt><dd><a target="_blank" rel="noopener" href="'+esc(f.dataUrl)+'">'+esc(f.method)+' ↗</a></dd></dl><p>播放量为采集时的平台公开计数，仅供选片参考，不能代表作品质量或商业效果。</p></details>';
}
function stepSlide(direction){
 slide=(slide+direction+latest.length)%latest.length;
 hero();
}

// Leave screen edges to the browser's back/forward gestures.
let swipe=null,ignoreClickUntil=0;
document.addEventListener('pointerdown',e=>{
 ignoreClickUntil=0;
 swipe=null;
 if(e.pointerType!=='touch'||!e.isPrimary||e.clientX<26||innerWidth-e.clientX<26)return;
 const area=e.target.closest('.hero,.poster,.cardTitle');
 if(!area||e.target.closest('button')||(!area.matches('.hero')&&!compact.matches))return;
 swipe={area,id:e.pointerId,x:e.clientX,y:e.clientY};
},{passive:true});
document.addEventListener('pointercancel',()=>{swipe=null});
document.addEventListener('pointerup',e=>{
 if(!swipe||swipe.id!==e.pointerId)return;
 const {area,x,y}=swipe;swipe=null;
 const dx=e.clientX-x,dy=e.clientY-y;
 if(!area.isConnected||Math.abs(dx)<35||Math.abs(dx)<1.6*Math.abs(dy))return;
 ignoreClickUntil=performance.now()+450;
 if(area.matches('.hero'))stepSlide(dx<0?1:-1);
 else if(dx>60)area.click();
},{passive:true});
document.addEventListener('click',e=>{
 if(e.detail&&performance.now()<ignoreClickUntil){e.preventDefault();e.stopImmediatePropagation()}
},true);

// Keep source and keyboard order. Only the row spans depend on card height.
const compact=matchMedia('(max-width:720px)');
const cardObserver=window.ResizeObserver&&new ResizeObserver(entries=>{
 for(const {target} of entries){
  if(target.isConnected&&target.offsetHeight)sizeCard(target,target.offsetHeight);
 }
});
function sizeCard(card,height){
 const rows=Math.ceil((height+16)/8);
 if(card.style.getPropertyValue('--rows')!==String(rows))card.style.setProperty('--rows',rows);
}
function layoutCards(){
 if(!cardObserver)return;
 cardObserver.disconnect();
 const nodes=[];
 for(const grid of document.querySelectorAll('.tiles,.caseGrid')){
  grid.classList.remove('flow');
  if(!compact.matches||grid.closest('[hidden]')||grid.children.length<2)continue;
  nodes.push(...grid.children);
 }
 const heights=nodes.map(node=>node.offsetHeight);
 nodes.forEach((node,i)=>{
  sizeCard(node,heights[i]);
  node.parentNode.classList.add('flow');
  cardObserver.observe(node);
 });
}
compact.addEventListener?.('change',layoutCards);

function hero(){
 for(const link of $('marketNav').querySelectorAll('[data-market]')){
  const m=link.dataset.market,params=new URLSearchParams();
  if(annual)params.set('year','2026');
  if(m!=='all')params.set('market',m);
  link.href='?'+params.toString();
  link.setAttribute('aria-current',m===market?'page':'false');
 }
 latest=featured();
 clearInterval(timer);
 if(!latest.length){$('feature').innerHTML='';return}
 slide=slide%latest.length;
 const f=latest[slide];
 $('feature').innerHTML=`<div class="hero" aria-label="${market==='cn'?'国内精选影片':'近期入库影片'}">${thumb(f,true)}
 <a class="heroInfo" href="${fullURL(f)}"><div class="overline">${market==='cn'?'国内精选':'近期入库'}　/　${esc(productText(f))}</div>
 <div class="heroText">${filmHeading(f,'h1')}</div>
 <span class="heroMeta">${esc(f.kind)}　·　${time(f.duration)}　　查看原片 ↗</span></a>
 <div class="pager">0${slide+1} <b>/ 0${latest.length}</b><div class="push"></div><button data-dir="-1" aria-label="上一条">←</button><button data-pause aria-label="${paused?'继续轮播':'暂停轮播'}">${paused?'▷':'Ⅱ'}</button><button data-dir="1" aria-label="下一条">→</button></div></div>`;
 for(const line of $('feature').querySelectorAll('.overline,.original,.translation,.heroMeta'))line.title=line.textContent;
 if(!paused)timer=setInterval(()=>{
  if(!document.hidden&&!swipe&&!$('feature').matches(':focus-within')&&!(matchMedia('(hover:hover)').matches&&$('feature').matches(':hover')))stepSlide(1);
 },7500);
}
function fav(f){return `<button class="fav ${saved.has(f.id)?'active':''}" aria-label="收藏影片 ${esc(f.title)}" aria-pressed="${saved.has(f.id)}" data-save="${f.id}">${saved.has(f.id)?'♥':'♡'}</button>`}
function card(f,solo=false){
 const count=solo?1:(current?films:matched).filter(x=>key(x)===key(f)).length;
 return `<div class="card"><a class="poster" href="${fullURL(f)}" aria-label="${esc(f.title)}">${fallback(f,false)}${thumb(f)}<span>${time(f.duration)}</span></a>${fav(f)}
 <a class="cardTitle" href="${fullURL(f)}">${filmHeading(f)}</a>
 <div class="productLine"><a class="brand" title="${esc(f.brand)} 品牌主页" href="${brandURL(f.brand)}">${esc(productText(f))}</a>${count>1?'<a class="versions" href="'+fullURL(f)+'">'+count+' 支</a>':''}</div>${sourceChip(f)}</div>`;
}
function section(label,arr,limit=0,solo=false){
 const list=solo?arr:products(arr);
 return `<section class="section"><div class="line"><h2>${esc(label)}<small>${list.length} ${solo?'条':'款'}</small></h2>${limit&&list.length>limit?'<button data-cat="'+esc(label)+'">查看全部 →</button>':''}</div><div class="tiles">${list.slice(0,limit||list.length).map(f=>card(f,solo)).join('')}</div></section>`;
}
function options(id,arr,title){$(id).innerHTML='<option value="">'+title+'</option>'+arr.map(v=>'<option>'+esc(v)+'</option>').join('')}
for(const [id,title] of Object.entries({kind:'所有片型',sourceKind:'所有来源',platform:'所有平台',scope:'所有型号范围'}))options(id,unique(films.map(f=>f[id])).sort((a,b)=>a.localeCompare(b,'zh')),title);
$('scope').options.add(new Option('仅原型号及多款同片','direct'),1);
options('tech',unique(films.flatMap(f=>f.tech)),'制作技术');
options('format',unique(films.flatMap(f=>f.formats)),'辅助标签');
options('brand',brands,'全部品牌');
options('tag',unique(films.flatMap(f=>f.tags)).sort((a,b)=>a.localeCompare(b,'zh')),'全部功能');
options('region',unique(films.flatMap(f=>f.region.split('／'))).sort((a,b)=>a.localeCompare(b,'zh')),'品牌关联地区');
function trackType(f){
 const d=studyData[f.id];
 return !d?.cues?.length?(Study.saved.has(f.id)?'voice':'missing'):d.fx?'fx':'voice';
}
function catalog(more=false){renderCatalog(more);layoutCards()}
function renderCatalog(more){
 if(more!==true)limit=36;
 $('annual').textContent='2026 年度片库 · '+annualFilms.filter(f=>featureList.includes(f)).length;
 $('annual').setAttribute('aria-pressed',annual);
 $('byFilm').setAttribute('aria-pressed',solo);
 $('byProduct').setAttribute('aria-pressed',!solo);

 const query=$('q').value.trim().toLowerCase().split(/\s+/),len=+$('length').value;
 const active=choices.some(k=>$(k).value);
 $('filter').textContent='筛选 '+(active?'●':$('filters').hidden?'＋':'−');
 $('cats').innerHTML=['',...cats].map(v=>'<button class="'+(v===cat?'on':'')+'" aria-pressed="'+(v===cat)+'" data-cat="'+v+'">'+(v||'全部品类')+'</button>').join('');
 matched=(annual?annualFilms:films).filter(f=>
 (market==='all'||(market==='cn'?domestic(f):f.cnType&&f.cnType!=='同款参考'))&&
 (!$('format').value||f.formats.includes($('format').value))&&
 (!$('tech').value||f.tech.includes($('tech').value))&&
 ['sourceKind','platform','kind'].every(k=>!$(k).value||f[k]===$(k).value)&&
 (!$('scope').value||($('scope').value==='direct'?['多款同片','原型号'].includes(f.scope):f.scope===$('scope').value))&&(!$('transcript').value||trackType(f)===$('transcript').value)&&(!cat||f.category===cat)&&(!$('region').value||f.region.includes($('region').value))&&(!$('brand').value||f.brand===$('brand').value)&&(!$('tag').value||f.tags.includes($('tag').value))&&(!len||(+f.duration<=len&&+f.duration>({30:0,60:30,300:60,480:300})[len]))&&query.every(q=>[key(f),f.cnType,f.cnTitle,f.cnPlatform,...(f.cnProjects||[]).map(id=>project(id)?.credit),f.variant,...f.also,f.kind,f.sourceKind,f.platform,f.date,f.id,f.kind==="TVC"?"电视广告":"",f.zhTitle,...f.formats,...f.tech,f.category,f.channel,f.title,f.region,f.audience,...f.tags,...f.shots,f.headline,f.copy,f.quote,f.summary,...f.reference,...(studyData[f.id]?.cues||[]).map(row=>row[1]),studyData[f.id]?.idea].join(' ').toLowerCase().includes(q)));
 if($('ranking').value==='views')matched.sort((a,b)=>(b.views??-1)-(a.views??-1));
 const limited=market==='all'&&!annual&&!active&&!cat&&!query[0]&&!solo;
 $('marketNote').textContent=market==='cn'?'收录播放达 1,000 次的品牌官方作品。新片场制作机构的作品见国内创作档案。':market==='pair'?'同版教程优先打开 B 站。其余同题、同推广项目保留独立链接，点击卡片下方的国内入口对照。':'仅收录已核对发布来源、单条公开播放达 1,000 次的影片。';
 $('count').innerHTML=unique(matched.map(f=>f.brand)).length+' 个品牌 · '+stats(matched)+(limited?'　按品类展示近期收录':'　<button data-reset>清空筛选 ×</button>');
 if(solo&&matched.length){
  $('grid').innerHTML='<section class="section"><div class="tiles">'+matched.slice(0,limit).map(f=>card(f,true)).join('')+'</div></section>'+(matched.length>limit?'<button id="more">再看 '+Math.min(matched.length-limit,36)+' 条　↓</button>':'');
  return;
 }
 $('grid').innerHTML=matched.length?cats.map(c=>{const a=matched.filter(f=>f.category===c);return a.length?section(c,a,limited?4:0,false):''}).join(''):'<div class="empty">没有匹配的影片。<button class="back" data-reset>查看全部</button></div>';
}
function reset(){cat='';changeYear(false);solo=market!=='all';for(const k of ['q',...choices])$(k).value='';catalog()}
function goTopOfCatalog(){$('catalog').scrollIntoView({block:'start'});$('cats').querySelector('.on')?.scrollIntoView({block:'nearest',inline:'nearest'})}
const trail=(label='')=>'<div class="trail"><a class="back" href="#">← 返回大赏</a>'+label+'</div>';
function detail(f,original=f){
 const versions=siblings(f).sort((a,b)=>Number(domestic(b))-Number(domestic(a))),others=films.filter(x=>x.brand===f.brand&&key(x)!==key(f));
 const index=versions.indexOf(f);
 const poster=fallback(f)+thumb(f,false,true);
 const player=f.embed?'<button id="player" class="player" data-start="0" aria-label="播放原片">'+poster+'<span class="play">▶</span></button>':'<a class="player" href="'+esc(src(f))+'" target="_blank" rel="noopener">'+poster+'<span class="external">前往 '+esc(f.platform)+' 查看原片 ↗</span></a>';
 $('page').innerHTML=trail(' / <a href="'+brandURL(f.brand)+'">'+esc(f.brand)+'</a> / '+esc(f.model))+`
 <div class="screening"><div class="viewing">
 ${otherSources(f,original)}${player}
 <div class="filmTitle">${filmHeading(f,'h1')}</div>
 <div class="detailMeta">${esc(productText(f))}　·　${esc(f.kind)}　·　${time(f.duration)}　·　${esc(f.channel)}${[...f.formats,...f.tech].map(t=>'<span>'+esc(t)+'</span>').join('')}</div>
 ${evidence(f)}
 <div class="actions"><a class="primary" href="${src(f)}" target="_blank" rel="noopener">原片与发布原文 ↗</a><button data-save="${f.id}">${saved.has(f.id)?'♥ 已收藏':'♡ 收藏影片'}</button><button data-link>复制链接</button></div>
 ${versions.length>1?'<h2>该产品及相关版本 · '+versions.length+' 条</h2><div class="series" id="seriesList">'+versions.map((x,j)=>'<a class="'+(j===index?'selected':'')+'" href="'+fullURL(x)+'">'+filmHeading(x,'b')+'<div class="versionInfo">'+esc(productText(x))+'　·　'+time(x.duration)+'　·　'+esc(x.kind)+'</div>'+'</a>').join('')+'</div>':''}
 ${f.chapters.length?'<h2>原片章节</h2><div class="chips">'+f.chapters.map(([t,label])=>'<button data-start="'+t+'">'+time(t)+'　'+esc(label)+'</button>').join('')+'</div>':''}
 </div><aside id="study" aria-label="编导资料"></aside></div>
 <div class="detail"><div>
 <a class="eyebrow" href="${brandURL(f.brand)}">${esc(f.brand)} ↗</a>　<span class="muted">${esc(f.region)} · ${f.category}</span>
 <h2>${esc(productText(f))}</h2><div class="chips">${f.tags.map(t=>'<button data-tag="'+esc(t)+'">'+esc(t)+'</button>').join('')}</div>
 ${f.quote?'<h2>品牌原句 <small class="muted">取自片名或发布说明</small></h2><p lang="en">“'+esc(f.quote)+'”</p>':''}
 ${f.focus?'':'<h2>编导摘要</h2><p>'+esc(f.summary)+'</p>'}
 ${f.reference.length?'<a class="ref" target="_blank" rel="noopener" href="'+esc(f.reference[1])+'">'+esc(f.reference[0])+' 官方说明 ↗</a>':''}
 </div><div class="script">`+(f.focus?`<div class="eyebrow">编导分析 · 选题　/　${esc(f.kind)}</div><h2>${esc(f.headline)}</h2><p>${esc(f.focus)}</p><div class="muted">型号依据 · ${esc(f.evidence)}　/　关键词按产品归类。选题基于发布资料整理，具体镜头请对照原片。</div>`:`<div class="eyebrow">编导提案　/　原创 SLOGAN</div><h2 style="margin:9px 0 12px">${esc(f.headline)}</h2>
 <div class="muted">人物　${esc(f.audience)}</div><div class="line" style="margin:18px 0 7px"><b>中文口播 · 原创改写</b><button data-copy>复制文案</button></div><p>${esc(f.copy)}</p>
 <h3 style="margin:22px 0 6px">三镜头构想</h3><ol class="shots">${f.shots.map(s=>'<li>'+esc(s)+'</li>').join('')}</ol><div class="muted">以上为独立创意练习，原片台词与镜头请看上方视频。</div>`)+`
 </div></div>`+(others.length?section(f.brand+' 的其他产品',products(others).slice(0,4)):section('同品类灵感',products(films.filter(x=>x.category===f.category&&key(x)!==key(f))).slice(0,4)));
}
// Use the browser's own history stack, including native edge navigation.
const positions=new Map();
let entry=null;
function route(){
 if(entry){
  positions.set(entry,{y:scrollY,query:$('caseSearch')?.value,group:$('caseTabs')?.querySelector('[aria-pressed=true]')?.dataset.group,
   list:$('seriesList')?.scrollTop,open:[...document.querySelectorAll('#page details')].map(el=>el.open)});
 }
 const target=history.state?.healthEntry;
 entry=target||String(performance.now());
 if(!target&&location.protocol!=='file:')history.replaceState({...history.state,healthEntry:entry},'');
 const restore=positions.get(entry);
 clearInterval(timer);
 let path=location.hash.slice(1),[view,id]=path.split('/');try{id=decodeURIComponent(id||'')}catch{id=''}
 const f=films.find(x=>x.id===id);
 if(!current&&path)backScroll=scrollY;
 prev=current;current=path;
 $('savedCount').textContent=saved.size?' '+saved.size:'';
 $('feature').hidden=$('catalog').hidden=!!path;$('page').hidden=!path;$('page').innerHTML='';
 document.title='世界智能健康大赏 · L-One';
 if(!path){hero();catalog(true);window.scrollTo(0,restore?.y??(prev?backScroll:0));return}
 if(view==='film'&&f){
  const selected=f.cnType==='同版教程'&&!path.endsWith('/original')?(findFilm(f.cnTarget)||f):f;
  detail(selected,f);$('page').dataset.playing=selected.id;Study.mount(selected);document.title=selected.title+' · '+document.title;
 }else if(view==='china'){studio(id,restore);document.title='国内创作档案 · '+document.title}
 else if(view==='brand'&&brands.includes(id)){
 const arr=films.filter(x=>x.brand===id);const cases=projects.filter(p=>p.brand===id);document.title=id+' · '+document.title;
 $('page').innerHTML=trail(' / <a href="#brands">品牌索引</a>')+'<div class="lead"><div class="overline">'+esc(arr[0].region)+'　/　品牌主页</div><h1>'+esc(id)+'</h1><p>'+stats(arr)+'</p></div>'+(cases.length?'<div class="cnNav"><a href="#china/'+encodeURIComponent(id)+'">国内创作档案 · '+cases.length+' 条 →</a></div>':'')+(arr.some(domestic)?section('国内平台选片',arr.filter(domestic),0,true):'')+section('最近入库',arr.slice(0,3),0,true)+section('全部产品',arr);
 }else if(view==='brands'){
 $('page').innerHTML=trail()+'<h1>品牌索引</h1><div class="directory">'+brands.map(b=>{const arr=films.filter(x=>x.brand===b);return '<a href="'+brandURL(b)+'">'+esc(b)+'<small>'+esc(arr[0].region)+' · '+products(arr).length+' 款 ↗</small></a>'}).join('')+'</div>';
 }else if(view==='saved'){
 const arr=films.filter(x=>saved.has(x.id));$('page').innerHTML=trail()+(arr.length?section('我的收藏',arr,0,true):'<div class="empty">还没有收藏。点击影片封面右上角的 ♡，留作下一次选题。</div>');
 }else{$('page').innerHTML=trail()+'<p>这条记录已下架或链接已失效。</p>'}
 layoutCards();
 if(restore){
  document.querySelectorAll('#page details').forEach((el,i)=>{el.open=!!restore.open[i]});
  if($('seriesList'))$('seriesList').scrollTop=restore.list||0;
 }
 scrollTo(0,restore?.y||0);
}
function download(){
 const data=[['品牌','品类','产品型号','关键词','品牌关联地区','发布账号或档案','来源日期','时长','广告原题','品牌原句或片名摘录','编导摘要（旧库）','中文选题或原创 Slogan','人群','原创中文口播','构想 01','构想 02','构想 03','广告封面','原片与原文','补充来源','平台','来源类型','影片类型','型号范围','衍生款或系列','同片其他型号','编导观察','型号依据','中文译题','翻译状态','日期性质','平台发布时间','时区','北京时间','入库日期','公开播放量','播放量状态','采集时间','辅助标签','制作技术','技术依据','主类依据','数据字段','核验链接','核验日期','国内关系','国内平台','国内片名或原帖节选','国内网址','判断依据','国内创作链接','中文字幕','频道固定编号','频道主页','来源核对依据','核对地址'],...matched.map(f=>[f.brand,f.category,f.model,f.tags.join('、'),f.region,f.channel,f.date,time(f.duration),f.title,f.quote,f.summary,f.headline,f.focus?'':f.audience,f.copy,...[0,1,2].map(i=>f.shots[i]||''),cover(f),src(f),f.reference[1]||'',f.platform,f.sourceKind,f.kind,f.scope,f.variant,f.also.join('、'),f.focus,f.evidence,f.zhTitle,f.titleStatus,f.dateKind,f.publishedAt,f.timezone,f.beijing,f.added,f.views??'',f.viewState,f.viewsAt,f.formats.join('、'),f.tech.join('、'),f.techProof,f.kindBasis,f.method,f.dataUrl,f.verifiedOn,domestic(f)?'国内发布':f.cnType||'未匹配',domestic(f)?f.platform:f.cnPlatform||'',domestic(f)?f.title:f.cnTitle||'',domestic(f)?f.url:f.cnUrl||'',f.cnReason||'',(f.cnProjects||[]).map(id=>project(id).url).join(' '),'未核实',f.publisherId,f.channelURL,f.sourceReview,f.sourceEvidence])];
 writeCSV(data,'世界智能健康大赏');
}
function writeCSV(data,name){
 const blob=new Blob(['\uFEFF'+data.map(row=>row.map(x=>'"'+String(x).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name+'-'+(data.length-1)+'条.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.screen){studioPlay(d.screen);return}
 if(b.id==='more'){limit+=36;catalog(true);return}
 if(b.id==='annual'){changeYear(!annual);solo=annual||market!=='all';catalog();return}
 if(b.id==='byProduct'||b.id==='byFilm'){solo=b.id==='byFilm';catalog();return}
 if(d.dir||'pause' in d){if(d.dir)stepSlide(Number(d.dir));else{paused=!paused;hero()}return}
 if('cat' in d){cat=d.cat;catalog();goTopOfCatalog();return}
 if(d.tag){reset();$('tag').value=d.tag;backScroll=0;location.hash='';requestAnimationFrame(()=>{catalog();goTopOfCatalog()});return}
 if(d.save){
 if(saved.has(d.save))saved.delete(d.save);else saved.add(d.save);
 try{localStorage.setItem('lone-health-v1',JSON.stringify([...saved]))}catch{}
 $('savedCount').textContent=saved.size?' '+saved.size:'';
 if(current==='saved'){route();return}
 document.querySelectorAll('[data-save="'+d.save+'"]').forEach(el=>{if(el.classList.contains('fav'))el.outerHTML=fav(films.find(f=>f.id===d.save));else el.textContent=saved.has(d.save)?'♥ 已收藏':'♡ 收藏影片'});return}
 if('start' in d){
 const f=findFilm($('page').dataset.playing);if(!f)return;
 if(!f.embed)return;
 $('study')?.fetchOnPlay?.();
 const frame=f.platform==='哔哩哔哩'?'https://player.bilibili.com/player.html?bvid='+f.id+'&page=1&autoplay=1&danmaku=0&t='+Number(d.start):'https://www.youtube-nocookie.com/embed/'+f.id+'?autoplay=1&playsinline=1&start='+Number(d.start);
 const container=document.createElement('div');container.className='player';container.id='player';
 container.innerHTML='<iframe title="'+esc(f.title)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="'+esc(frame)+'"></iframe>';
 $('player').replaceWith(container);container.scrollIntoView({block:'nearest'});return}
 if('copy' in d||'link' in d){
 const val='copy' in d?findFilm($('page').dataset.playing).copy:location.href;
 try{await navigator.clipboard.writeText(val);const old=b.textContent;b.textContent='已复制';setTimeout(()=>b.textContent=old,1600)}catch{prompt('请复制',val)}return}
 if(b.id==='filter'){$('filters').hidden=!$('filters').hidden;b.setAttribute('aria-expanded',!$('filters').hidden);catalog()}
 if(b.id==='reset'||'reset' in d){reset();goTopOfCatalog()}
 if(b.id==='export')download();
});
function filterResults(){solo=true;catalog()}
$('q').oninput=filterResults;$('filters').onchange=filterResults;
if(location.protocol==='file:')document.querySelector('nav a:last-child').href='../index.html';
Study.init(films);
history.scrollRestoration='manual';addEventListener('hashchange',route);route();
