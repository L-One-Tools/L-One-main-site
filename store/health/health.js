'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const time=n=>[Math.floor(n/60),n%60].map(i=>String(i).padStart(2,'0')).join(':');
const unique=a=>[...new Set(a)];
const key=f=>f.brand+' '+f.model;
const products=arr=>{const seen=new Set();return arr.filter(f=>!seen.has(key(f))&&seen.add(key(f)))};
const siblings=f=>films.filter(x=>key(x)===key(f));
const cats=['手表','手环','戒指','眼镜','耳机','其他穿戴','空间监测','健康器械','营养补充'];
const brands=unique(films.map(f=>f.brand)).sort((a,b)=>a.localeCompare(b,'en'));
const src=f=>'https://www.youtube.com/watch?v='+f.id;
const cover=f=>'https://i.ytimg.com/vi/'+f.id+'/hqdefault.jpg';
const brandURL=b=>'#brand/'+encodeURIComponent(b);
const fullURL=f=>'#film/'+f.id;
const stats=a=>products(a).length+' 款产品 · '+a.length+' 条影片';
const latest=products([...films].sort((a,b)=>b.added.localeCompare(a.added)||b.date.localeCompare(a.date))).slice(0,5);
let saved=new Set(),cat='',slide=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,timer,matched=[],current='',prev='',backScroll=0;
try{saved=new Set(JSON.parse(localStorage.getItem('lone-health-v1')||'[]'))}catch{}
function thumb(f,hero=false,detail=false){
 return '<img alt="'+esc(f.title)+'" src="'+(hero||detail?cover(f).replace('hqdefault','maxresdefault'):cover(f))+'" '+(hero||detail?'fetchpriority="high"':'loading="lazy"')+' referrerpolicy="strict-origin-when-cross-origin">';
}
document.addEventListener('error',e=>{
 const el=e.target;
 if(el.tagName!=='IMG')return;
 if(el.src.includes('maxresdefault'))el.src=el.src.replace('maxresdefault','hqdefault');
 else if(el.closest('.hero')&&!el.src.endsWith('cover.jpg'))el.src='cover.jpg';
 else el.hidden=true;
},true);
document.addEventListener('load',e=>{const el=e.target;if(el.tagName==='IMG'&&el.naturalWidth<=120&&el.src.includes('maxresdefault'))el.src=el.src.replace('maxresdefault','hqdefault')},true);
function fallback(f){return '<div class="fallback">'+esc(key(f))+'<small>YOUTUBE　/　'+time(f.duration)+'</small></div>'}
function hero(){
 const f=latest[slide];
 $('feature').innerHTML=`<div class="hero" aria-label="近期入库的五部影片">${thumb(f,true)}
 <a class="heroInfo" href="${fullURL(f)}"><div class="overline">近期入库　/　${esc(key(f))}</div><h1>${esc(f.headline)}</h1>
 <p>${f.tags.slice(0,3).map(esc).join('　·　 ')}　 /　${time(f.duration)}</p><span class="cta">▶　看原片与分镜</span></a>
 <div class="pager">0${slide+1} <b>/ 05</b><div class="push"></div><button data-dir="-1" aria-label="上一条">←</button><button data-pause aria-label="${paused?'继续轮播':'暂停轮播'}">${paused?'▷':'Ⅱ'}</button><button data-dir="1" aria-label="下一条">→</button></div></div>`;
 clearInterval(timer);if(!paused)timer=setInterval(()=>{if(!document.hidden&&!$('feature').matches(':focus-within,:hover')){slide=(slide+1)%5;hero()}},7500);
}
function fav(f){return `<button class="fav ${saved.has(f.id)?'active':''}" aria-label="收藏影片 ${esc(f.headline)}" aria-pressed="${saved.has(f.id)}" data-save="${f.id}">${saved.has(f.id)?'♥':'♡'}</button>`}
function card(f,solo=false){
 const count=siblings(f).length;
 return `<div class="card"><a class="poster" href="${fullURL(f)}" aria-label="${esc(key(f))}">${fallback(f)}${thumb(f)}<span>${time(f.duration)}</span></a>${fav(f)}
 <a class="brand" href="${brandURL(f.brand)}">${esc(f.brand)} ↗</a><a href="${fullURL(f)}"><h3>${esc(f.model)}</h3><p>${esc(f.headline)}</p>
 <div class="muted">${f.date.slice(0,7).replace('-','.')}　${esc(f.tags.slice(0,2).join(' · '))}${!solo&&count>1?'　'+count+' 支':''}</div></a></div>`;
}
function section(label,arr,limit=0,solo=false){
 const list=solo?arr:products(arr);
 return `<section class="section"><div class="line"><h2>${esc(label)}<small>${list.length} ${solo?'条':'款'}</small></h2>${limit&&list.length>limit?'<button data-cat="'+esc(label)+'">查看全部 →</button>':''}</div><div class="tiles">${list.slice(0,limit||list.length).map(f=>card(f,solo)).join('')}</div></section>`;
}
function options(id,arr,title){$(id).innerHTML='<option value="">'+title+'</option>'+arr.map(v=>'<option>'+esc(v)+'</option>').join('')}
options('brand',brands,'全部品牌');
options('tag',unique(films.flatMap(f=>f.tags)).sort((a,b)=>a.localeCompare(b,'zh')),'全部功能');
options('region',unique(films.flatMap(f=>f.region.split('／'))).sort((a,b)=>a.localeCompare(b,'zh')),'品牌关联地区');
function trackType(f){
 const d=studyData[f.id];
 return !d?.cues?.length?'missing':d.fx?'fx':'voice';
}
function catalog(){
 const query=$('q').value.trim().toLowerCase().split(/\s+/),len=+$('length').value;
 const active=['brand','tag','region','length','transcript'].some(k=>$(k).value);
 $('filter').textContent='筛选 '+(active?'●':$('filters').hidden?'＋':'−');
 $('cats').innerHTML=['',...cats].map(v=>'<button class="'+(v===cat?'on':'')+'" aria-pressed="'+(v===cat)+'" data-cat="'+v+'">'+(v||'全部品类')+'</button>').join('');
 matched=films.filter(f=>(!$('transcript').value||trackType(f)===$('transcript').value)&&(!cat||f.category===cat)&&(!$('region').value||f.region.includes($('region').value))&&(!$('brand').value||f.brand===$('brand').value)&&(!$('tag').value||f.tags.includes($('tag').value))&&(!len||(+f.duration<=len&&+f.duration>({30:0,60:30,300:60})[len]))&&query.every(q=>[key(f),f.category,f.channel,f.title,f.region,f.audience,...f.tags,...f.shots,f.headline,f.copy,f.quote,f.summary,...f.reference,...(studyData[f.id]?.cues||[]).map(row=>row[1]),studyData[f.id]?.idea].join(' ').toLowerCase().includes(q)));
 const limited=!active&&!cat&&!query[0];
 $('count').innerHTML=unique(matched.map(f=>f.brand)).length+' 个品牌 · '+stats(matched)+(limited?'　按品类展示近期收录':'　<button data-reset>清空筛选 ×</button>');
 $('grid').innerHTML=matched.length?cats.map(c=>{const a=matched.filter(f=>f.category===c);return a.length?section(c,a,limited?4:0,!!$('transcript').value):''}).join(''):'<div class="empty">没有匹配的影片。<button class="back" data-reset>查看全部</button></div>';
}
function reset(){cat='';for(const k of ['q','brand','region','tag','length','transcript'])$(k).value='';catalog()}
function goTopOfCatalog(){$('catalog').scrollIntoView({block:'start'});$('cats').querySelector('.on')?.scrollIntoView({block:'nearest',inline:'nearest'})}
const trail=(label='')=>'<div class="trail"><a class="back" href="#">← 返回大赏</a>'+label+'</div>';
function detail(f){
 const versions=siblings(f),others=films.filter(x=>x.brand===f.brand&&key(x)!==key(f));
 const index=versions.indexOf(f);
 $('page').innerHTML=trail(' / <a href="'+brandURL(f.brand)+'">'+esc(f.brand)+'</a> / '+esc(f.model))+`
 <div class="screening"><div class="viewing">
 <button id="player" class="player" data-start="0" aria-label="播放原片">${fallback(f)}${thumb(f,false,true)}<span class="play">▶</span></button>
 <h3 class="filmTitle">${esc(f.title)}</h3><div class="muted">${esc(f.channel)}　·　${f.date}　·　${time(f.duration)}</div>
 <div class="actions"><a class="primary" href="${src(f)}" target="_blank" rel="noopener">原片与发布原文 ↗</a><button data-save="${f.id}">${saved.has(f.id)?'♥ 已收藏':'♡ 收藏影片'}</button><button data-link>复制链接</button></div>
 ${versions.length>1?'<h2>同款的 '+versions.length+' 支影片</h2><div class="series">'+versions.map((x,j)=>'<a class="'+(j===index?'selected':'')+'" href="'+fullURL(x)+'">'+time(x.duration)+'　'+esc(x.headline)+'</a>').join('')+'</div>':''}
 ${f.chapters.length?'<h2>原片章节</h2><div class="chips">'+f.chapters.map(([t,label])=>'<button data-start="'+t+'">'+time(t)+'　'+esc(label)+'</button>').join('')+'</div>':''}
 </div><aside id="study" aria-label="编导资料"></aside></div>
 <div class="detail"><div>
 <a class="eyebrow" href="${brandURL(f.brand)}">${esc(f.brand)} ↗</a>　<span class="muted">${esc(f.region)} · ${f.category}</span>
 <h1>${esc(f.model)}</h1><div class="chips">${f.tags.map(t=>'<button data-tag="'+esc(t)+'">'+esc(t)+'</button>').join('')}</div>
 ${f.quote?'<h2>品牌原句 <small class="muted">取自片名或发布说明</small></h2><p lang="en">“'+esc(f.quote)+'”</p>':''}
 <h2>广告内容摘要</h2><p>${esc(f.summary)}</p>
 ${f.reference.length?'<a class="ref" target="_blank" rel="noopener" href="'+esc(f.reference[1])+'">'+esc(f.reference[0])+' 官方说明 ↗</a>':''}
 </div><div class="script"><div class="eyebrow">编导提案　/　原创 SLOGAN</div><h2 style="margin:9px 0 12px">${esc(f.headline)}</h2>
 <div class="muted">人物　${esc(f.audience)}</div><div class="line" style="margin:18px 0 7px"><b>中文口播 · 原创改写</b><button data-copy>复制文案</button></div><p>${esc(f.copy)}</p>
 <h3 style="margin:22px 0 6px">三镜头构想</h3><ol class="shots">${f.shots.map(s=>'<li>'+esc(s)+'</li>').join('')}</ol><div class="muted">以上为独立创意练习，原片台词与镜头请看上方视频。</div>
 </div></div>`+(others.length?section(f.brand+' 的其他产品',products(others).slice(0,4)):section('同品类灵感',products(films.filter(x=>x.category===f.category&&key(x)!==key(f))).slice(0,4)));
}
function route(){
 clearInterval(timer);
 let path=location.hash.slice(1),[view,id]=path.split('/');try{id=decodeURIComponent(id||'')}catch{id=''}
 const f=films.find(x=>x.id===id);
 if(!current&&path)backScroll=scrollY;
 prev=current;current=path;
 $('savedCount').textContent=saved.size?' '+saved.size:'';
 $('feature').hidden=$('catalog').hidden=!!path;$('page').hidden=!path;$('page').innerHTML='';
 document.title='世界智能健康大赏 · L-One';
 if(!path){hero();catalog();window.scrollTo(0,prev?backScroll:0);return}
 if(view==='film'&&f){detail(f);Study.mount(f);document.title=key(f)+' · '+document.title}
 else if(view==='brand'&&brands.includes(id)){
 const arr=films.filter(x=>x.brand===id);document.title=id+' · '+document.title;
 $('page').innerHTML=trail(' / <a href="#brands">品牌索引</a>')+'<div class="lead"><div class="overline">'+esc(arr[0].region)+'　/　品牌主页</div><h1>'+esc(id)+'</h1><p>'+stats(arr)+'</p></div>'+section('最近入库',arr.slice(0,3),0,true)+section('全部产品',arr);
 }else if(view==='brands'){
 $('page').innerHTML=trail()+'<h1>品牌索引</h1><div class="directory">'+brands.map(b=>{const arr=films.filter(x=>x.brand===b);return '<a href="'+brandURL(b)+'">'+esc(b)+'<small>'+esc(arr[0].region)+' · '+products(arr).length+' 款 ↗</small></a>'}).join('')+'</div>';
 }else if(view==='saved'){
 const arr=films.filter(x=>saved.has(x.id));$('page').innerHTML=trail()+(arr.length?section('我的收藏',arr,0,true):'<div class="empty">还没有收藏。点击影片封面右上角的 ♡，留作下一次选题。</div>');
 }else{$('page').innerHTML=trail()+'<p>未找到这条记录。</p>'}
 scrollTo(0,0);
}
function download(){
 const data=[['品牌','品类','产品型号','关键词','品牌关联地区','发布账号','发布日期','时长','广告原题','品牌原句或片名摘录','广告摘要','原创 Slogan','人群','原创中文口播','构想 01','构想 02','构想 03','广告封面','原片与原文','补充来源'],...matched.map(f=>[f.brand,f.category,f.model,f.tags.join('、'),f.region,f.channel,f.date,time(f.duration),f.title,f.quote,f.summary,f.headline,f.audience,f.copy,...f.shots,cover(f),src(f),f.reference[1]||''])];
 const blob=new Blob(['\uFEFF'+data.map(row=>row.map(x=>'"'+String(x).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='世界智能健康大赏-'+matched.length+'条.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.dir||'pause' in d){if(d.dir)slide=(slide+Number(d.dir)+5)%5;else paused=!paused;hero();return}
 if('cat' in d){cat=d.cat;catalog();goTopOfCatalog();return}
 if(d.tag){reset();$('tag').value=d.tag;backScroll=0;location.hash='';requestAnimationFrame(()=>{catalog();goTopOfCatalog()});return}
 if(d.save){
 if(saved.has(d.save))saved.delete(d.save);else saved.add(d.save);
 try{localStorage.setItem('lone-health-v1',JSON.stringify([...saved]))}catch{}
 $('savedCount').textContent=saved.size?' '+saved.size:'';
 if(current==='saved'){route();return}
 document.querySelectorAll('[data-save="'+d.save+'"]').forEach(el=>{if(el.classList.contains('fav'))el.outerHTML=fav(films.find(f=>f.id===d.save));else el.textContent=saved.has(d.save)?'♥ 已收藏':'♡ 收藏影片'});return}
 if('start' in d){
 const f=films.find(x=>fullURL(x)===location.hash);if(!f)return;
 const container=document.createElement('div');container.className='player';container.id='player';
 container.innerHTML='<iframe title="'+esc(f.title)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/'+f.id+'?autoplay=1&playsinline=1&start='+Number(d.start)+'"></iframe>';
 $('player').replaceWith(container);container.scrollIntoView({block:'nearest'});return}
 if('copy' in d||'link' in d){
 const val='copy' in d?films.find(x=>fullURL(x)===location.hash).copy:location.href;
 try{await navigator.clipboard.writeText(val);const old=b.textContent;b.textContent='已复制';setTimeout(()=>b.textContent=old,1600)}catch{prompt('请复制',val)}return}
 if(b.id==='filter'){$('filters').hidden=!$('filters').hidden;b.setAttribute('aria-expanded',!$('filters').hidden);catalog()}
 if(b.id==='reset'||'reset' in d){reset();goTopOfCatalog()}
 if(b.id==='export')download();
});
$('q').oninput=catalog;$('filters').onchange=catalog;
if(location.protocol==='file:')document.querySelector('nav a:last-child').href='../index.html';
history.scrollRestoration='manual';addEventListener('hashchange',route);route();
