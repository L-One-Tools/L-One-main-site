'use strict';
const Study=(()=>{
 const languages={en:'英语',de:'德语',ja:'日语',es:'西班牙语',zh:'中文',ko:'韩语',fr:'法语',th:'泰语',it:'意大利语',pt:'葡萄牙语',ru:'俄语',ar:'阿拉伯语',nl:'荷兰语',sv:'瑞典语',hi:'印地语',vi:'越南语',id:'印尼语'};
 function origin(d){
  if(d.shared)return [languages[d.lang]||d.lang, d.source, d.auto?'自动字幕 · 待校对':'公开字幕 · 待校对'].filter(Boolean).join(' · ');
  if(d.imported)return '导入稿';
  return [languages[d.lang]||d.lang,d.fx?'音乐 / 音效提示':d.auto?'自动字幕 · 待校对':'YouTube 字幕'].filter(Boolean).join(' · ');
 }
 function basis(f,d){
  const parts=[];
  if(d.cues&&!d.fx)parts.push('字幕');
  if(f.chapters.length)parts.push('原片章节');
  if(f.focus)return '根据发布资料整理';
  if(!parts.length)parts.push('发布资料');
  return parts.join('与')+'解读';
 }
 function tree(f,d){
  if(f.focus)return [
   ['选题',[[null,f.headline]]],['片型',[[null,f.kind+' · '+time(f.duration)]]],
   ['来源',[[null,f.channel+' · '+f.scope+(f.variant?' · '+f.variant:'')]]],
   ['看点',[[null,f.focus]]]
  ];
  const chapters=f.chapters;
  const rows=d.beats||chapters;
  const timed=rows.some(([t])=>t!=null);
  const branches=[
   ['人物',[ [null,f.audience] ]],
   [timed?'段落':'线索',rows.length?rows:[[null,f.summary]]],
   ['卖点',[[null,f.tags.join(' · ')]]]
  ];
  if(d.idea)branches.push(['手法',[[null,d.idea]]]);
  if(chapters.length&&d.beats)branches.push(['章节',chapters]);
  return branches;
 }
 function save(f,type,data){
  const mime={mm:'application/x-freemind',txt:'text/plain',md:'text/markdown'}[type];
  const url=URL.createObjectURL(new Blob([data],{type:mime+';charset=utf-8'}));
  const a=document.createElement('a');
  a.href=url;
  a.download=(key(f)+'-'+f.id+(type==='mm'?'-影片结构':'-字幕')).replace(/[\\/:*?"<>|]/g,'_')+'.'+type;
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
 }
 function encode(f,d,type,show=true,mode='both'){
  if(type==='mm'){
   const node=(label,children='')=>'<node TEXT="'+esc(label)+'">'+children+'</node>';
   const list=tree(f,d).map(([label,items])=>node(label,items.map(([s,t])=>node((s==null?'':time(s)+' ')+t)).join(''))).join('');
   return '<?xml version="1.0" encoding="UTF-8"?>\n<map version="1.0.1">'+node(key(f),list+node('来源',node(f.title)+node(src(f))+node(basis(f,d))))+'</map>';
  }
  const md=type==='md';
  const clean=s=>md?s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replace(/([\\[\]*_`])/g,'\\$1'):s;
  const paired=d.zh?.length===d.cues.length;
  const label=paired?{both:'双语',zh:'中文',src:'原文'}[mode]:'原文';
  const lines=d.cues.map(([s,t],i)=>{
   const at=show&&s!=null?(md?'['+time(s)+']('+src(f)+'&t='+s+'s) ':time(s)+'  '):'';
   const line=!paired||mode==='src'?clean(t):mode==='zh'?clean(d.zh[i]):clean(t)+(md?'  \n  ':'\n')+clean(d.zh[i]);
   return (md?'- ':'')+at+line;
  });
  return (md?'# ':'\uFEFF')+clean(f.title)+'\n\n'+origin(d)+' · '+label+(paired&&mode!=='src'?' · AI 译文待校对':'')+'  \n'+src(f)+'\n\n'+lines.join('\n')+'\n';
 }
 function stamp(t){
  return t==null?'':'<button class="stamp" data-start="'+t+'" title="跳转到 '+time(t)+'">'+time(t)+'</button>';
 }
 function diagram(f,d){
  return '<div class="mind"><div class="mindRoot">'+esc(f.model)+'</div><div class="forks">'+tree(f,d).map(([label,items])=>
   '<div class="fork"><b>'+label+'</b><div class="leaves">'+items.map(([t,line])=>'<div class="leaf">'+stamp(t)+esc(line)+'</div>').join('')+'</div></div>'
  ).join('')+'</div></div>';
 }
 const local=location.origin==='http://127.0.0.1:8736';
 const captionService=local||location.origin==='http://127.0.0.1:8737'||document.documentElement?.dataset?.captions==='enabled';
 const api=(local?'http://127.0.0.1:8737':'')+'/store/health/captions/v1/';
 const prefix='health-track-v1:';
 const saved=new Set();
 const messages={
  missing:'播放影片时会自动尝试，也可以现在抓取。成功后其他访客打开这支影片就能直接阅读。',
  loading:'正在查询本站保存的字幕…',
  working:'正在读取公开文字稿。可以继续看影片，完成后会自动显示。',
  no_track:'暂未读到公开字幕轨。若播放器里有 CC，可稍后重试。',
  unavailable:'平台暂未返回文字稿。播放器里的 CC 可能仍可用，请稍后重试。',
  no_speech:'只读到了音效或零散文字，未保存为对白稿。',
  incomplete:'字幕可能不完整，未写入共享库。请稍后重试。',
  review:'这条字幕可能包含歌曲，暂不自动收录。',
  busy:'当前抓取请求较多，请稍后重试。',
  disconnected:'暂时无法连接字幕服务。已保存到本机的文字仍能阅读。',
  offline:'离线文件只能读取已收录的字幕。也可打开原片查看平台字幕。',
  unsupported:'可先查看选题脑图，或打开原片查看平台字幕。'
 };
 function storeTrack(f,track,write){
  if(!Array.isArray(track?.cues)||!track.cues.length||!track.cues.every(r=>Array.isArray(r)&&Number.isInteger(r[0])&&r[0]>=0&&r[0]<=+f.duration&&typeof r[1]==='string'))return false;
  Object.assign(studyData[f.id]??={}, {cues:track.cues,lang:track.lang||'',source:f.platform,auto:track.auto,shared:true,fx:false});
  saved.add(f.id);
  if(write)try{localStorage.setItem(prefix+f.id,JSON.stringify(track))}catch{}
  return true;
 }
 async function request(key,submit=false){
  const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),9000);
  try{
   const opts={signal:ctl.signal,cache:'no-store',credentials:'omit'};
   if(submit){opts.method='POST';opts.headers={'X-Caption-Action':'fetch'}}
   const response=await fetch(api+key,opts);
   if(!response.ok&&response.status!==429)throw Error();
   return await response.json();
  }finally{clearTimeout(timer)}
 }
 async function init(list){
  for(const f of list){
   if(!studyData[f.id]?.cues)try{const str=localStorage.getItem(prefix+f.id);if(str)storeTrack(f,JSON.parse(str),false)}catch{}
  }
  if(!captionService||location.protocol==='file:')return;
  try{
   const info=await request('index');
   for(const id of info.saved)if(Object.hasOwn(studyData,id))saved.add(id);
   if(!location.hash&&$('transcript').value)catalog(true);
  }catch{}
 }
 function mount(f){
  const d=studyData[f.id]??={}, host=$('study');
  const canFetch=captionService&&f.platform!=='iSpot'&&!d.reason?.includes('歌曲')&&location.protocol!=='file:';
  let available=!!d.cues?.length;
  let timed=available&&d.cues.some(([s])=>s!=null);
  let panel=d.fx?'map':'sub';
  let status=canFetch?'loading':location.protocol==='file:'?'offline':'unsupported';
  let attempt=0,submitted=false,waitUntil=0;
  host.innerHTML='<div class="studyTabs" role="tablist" aria-label="切换编导资料">'+
   [['sub','完整字幕','M3 5h18v14H3z M6 11h4 M13 11h5 M6 15h8 M17 15h1'],['map',f.focus?'选题脑图':'影片结构','M3 10h6v4H3z M15 4h6v4h-6z M15 16h6v4h-6z M9 12h3V6h3 M12 12v6h3']].map(([id,title,path])=>
    '<button id="tab-'+id+'" data-pane="'+id+'" role="tab" aria-controls="studyBody"><svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+path+'"/></svg>'+title+'</button>').join('')+
   '</div><div id="studyBody" role="tabpanel"></div>';
  const tabs=[...host.querySelectorAll('[role=tab]')],body=$('studyBody');
  let show=timed,mode='both',translating=false,notice='';
  const cacheKey='health-zh-v1:'+f.id;
  const paired=()=>available&&d.zh?.length===d.cues.length;
  function applyTranslation(data){
   if(!data||JSON.stringify(data.cues)!==JSON.stringify(d.cues)||!Array.isArray(data.zh))return false;
   if(data.lang!=='zh'&&(data.zh.length!==d.cues.length||!data.zh.every(v=>typeof v==='string'&&v.trim())))return false;
   d.lang=data.lang;d.zh=data.zh;
   return true;
  }
  function refreshLines(){
   if(panel!=='sub'||!alive())return;
   const list=body.querySelector('.lines');
   const index=list?[...list.children].findIndex(el=>el.getBoundingClientRect().bottom>list.getBoundingClientRect().top+4):-1;
   positions.sub=list?.scrollTop||0;
   render();
   const next=body.querySelector('.lines'),line=next?.children[index];
   if(line&&index>0)next.scrollTop+=line.getBoundingClientRect().top-next.getBoundingClientRect().top;
  }
  async function translate(){
   if(!available||translating||paired()||d.lang==='zh'||!alive())return;
   try{if(applyTranslation(JSON.parse(localStorage.getItem(cacheKey)))){refreshLines();return}}catch{}
   if(!captionService||location.protocol==='file:')return;
   translating=true;notice='正在识别语言并翻译…';refreshLines();
   try{
    const id='zh/'+f.id;
    let data=await request(id,true);
    const end=Date.now()+300000;
    while(data.state==='working'&&alive()&&Date.now()<end){
     await new Promise(resolve=>setTimeout(resolve,1500));
     if(!alive())return;
     data=await request(id);
    }
    if(!alive())return;
    if(data.state==='ready'&&applyTranslation(data)){
     notice='';
     try{localStorage.setItem(cacheKey,JSON.stringify(data))}catch{}
    }else notice=data.state==='uncertain'?'暂时无法确认原语言':data.state==='busy'?'翻译任务较多，请稍后再试':'暂未取得中文译文';
   }catch{notice='翻译服务暂时不可用'}
   finally{translating=false;refreshLines()}
  }
  const alive=()=>host.isConnected&&host.contains(body);
  async function lookup(submit=false){
   if(!canFetch||available||!alive()||submit&&status==='working')return;
   if(submit)submitted=true;
   const run=++attempt;
   const update=value=>{status=value;if(panel==='sub'&&alive())render()};
   if(submit)update('working');
   try{
    let result=await request(f.id,submit);
    const until=Date.now()+150000;
    while(result.state==='working'&&alive()&&run===attempt&&Date.now()<until){
     if(status!=='working')update('working');
     await new Promise(resolve=>setTimeout(resolve,1500));
     if(!alive()||run!==attempt)return;
     result=await request(f.id);
    }
    if(run!==attempt||!alive())return;
    if(result.state==='ready'&&storeTrack(f,result.track,true)){
     available=true;timed=true;show=true;update('ready');translate();return;
    }
    const state=Object.hasOwn(messages,result.state)&&result.state!=='working'?result.state:'unavailable';
    waitUntil=Date.now()+(result.retryIn||0)*1000;
    update(state);
    if(result.retryIn)setTimeout(()=>{if(run===attempt&&alive()&&panel==='sub')render()},result.retryIn*1000+60);
   }catch{if(run===attempt)update('disconnected')}
  }
  host.fetchOnPlay=()=>{if(!submitted&&!available&&Date.now()>=waitUntil)lookup(true)};
  const positions={sub:0,map:0};
  function render(){
   tabs.forEach(el=>{
    const selected=el.dataset.pane===panel;
    el.tabIndex=selected?0:-1;
    el.setAttribute('aria-selected',selected);
   });
   body.setAttribute('aria-labelledby','tab-'+panel);
   if(panel==='map'){
    body.innerHTML='<div class="studyMeta"><span>'+basis(f,d)+' · 编导脑图</span><button data-expand>放大 ↗</button></div>'+
     '<div class="studyScroll paper" tabindex="0">'+diagram(f,d)+'</div>'+
     '<div class="studyBar"><span>可编辑脑图</span><button data-file="mm" title="FreeMind 可编辑脑图">下载 .mm ↓</button></div>';
   }else if(available){
    const hasPair=paired();
    const controls=hasPair?'<div class="languageBar"><div role="group" aria-label="字幕语言">'+
     [['both','双语'],['zh','中文'],['src','原文']].map(([k,v])=>'<button data-view="'+k+'" aria-pressed="'+(mode===k)+'">'+v+'</button>').join('')+
     '</div><small>AI 译文待校对</small></div>':notice?'<div class="languageBar" role="status">'+esc(notice)+(translating?'':'<button data-retranslate>重试翻译</button>')+'</div>':'';
    body.innerHTML='<div class="studyMeta"><span>'+esc(origin(d))+'</span><span>'+d.cues.length+' 段</span></div>'+
     controls+
     '<div class="studyScroll lines" tabindex="0">'+d.cues.map(([s,t],i)=>
      '<div class="cue">'+stamp(s)+'<div class="cuePair">'+
      (!hasPair||mode!=='zh'?'<span dir="auto" lang="'+esc(d.lang||'und')+'" class="'+(hasPair&&mode==='both'?'cueOriginal':'')+'">'+esc(t)+'</span>':'')+
      (hasPair&&mode!=='src'?'<span class="cueChinese" lang="zh-Hans">'+esc(d.zh[i])+'</span>':'')+'</div></div>').join('')+'</div>'+
     '<div class="studyBar">'+(timed?'<label><input type="checkbox" id="timeToggle">时间码</label>':'<span>纯文本</span>')+
     (d.shared?'<span class="savedLabel" title="本站已保存，可直接阅读">✓ 已保存</span>':'')+
     '<button data-file="txt">TXT ↓</button><button data-file="md">MD ↓</button></div>';
    if(timed){
     $('timeToggle').checked=show;
     $('timeToggle').onchange=()=>{show=$('timeToggle').checked;body.classList.toggle('untimed',!show)};
     body.classList.toggle('untimed',!show);
    }
   }else{
    const pending=status==='loading'||status==='working',cooling=Date.now()<waitUntil;
    const title=pending?(status==='working'?'正在抓取字幕':'正在查询字幕'):'本站尚未收录字幕';
    const reason=status==='unsupported'&&d.reason?d.reason:messages[status];
    const button=canFetch&&status!=='unsupported'&&status!=='review'?'<button class="getTrack" data-fetch-track '+(pending||cooling?'disabled':'')+'>'+(pending?'请稍候…':cooling?'请稍后重试':status==='missing'?'抓取字幕':'重新抓取字幕')+'</button>':'';
    body.innerHTML='<div class="noTrack"><div role="status"><b>'+title+'</b><p>'+esc(reason)+'</p></div>'+button+'<div><button data-pane="map">查看脑图 →</button><a target="_blank" rel="noopener" href="'+esc(src(f))+'">前往原片 ↗</a></div></div>';
   }
   const scroller=body.querySelector('.studyScroll');
   if(scroller)scroller.scrollTop=positions[panel];
  }
  function select(id){
   positions[panel]=body.querySelector('.studyScroll')?.scrollTop||0;
   panel=id;render();$('tab-'+id).focus({preventScroll:true});
  }
  host.onkeydown=e=>{
   if(e.target.role!=='tab'||!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
   e.preventDefault();select(e.key==='Home'?'sub':e.key==='End'?'map':panel==='sub'?'map':'sub');
  };
  host.onclick=e=>{
   const b=e.target.closest('button');
   if(!b)return;
   if(b.hasAttribute("data-fetch-track"))lookup(true);
   if(b.dataset.view){mode=b.dataset.view;refreshLines();body.querySelector('[data-view="'+mode+'"]').focus({preventScroll:true})}
   if(b.hasAttribute('data-retranslate'))translate();
   if(b.dataset.pane)select(b.dataset.pane);
   if(b.dataset.file)save(f,b.dataset.file,encode(f,d,b.dataset.file,show,mode));
   if(b.hasAttribute('data-expand')){
    const dialog=document.createElement('dialog');
    dialog.className='studyLarge';
    dialog.setAttribute('aria-label','影片结构脑图');
    dialog.innerHTML='<div class="studyBar"><strong>'+esc(key(f))+'</strong><button data-file="mm">下载 .mm ↓</button><button data-close aria-label="关闭脑图">关闭 ×</button></div><div class="paper studyScroll">'+diagram(f,d)+'</div><div class="studyMeta">'+basis(f,d)+' · '+esc(f.title)+'</div>';
    host.append(dialog);
    dialog.onclose=()=>dialog.remove();
    dialog.onclick=ev=>{if(ev.target===dialog||ev.target.closest('[data-close],[data-start]'))dialog.close()};
    dialog.showModal();
   }
  };
  render();
  if(!available&&canFetch)lookup();else if(available)translate();
 }
 return {mount,encode,tree,init,saved};
})();
if(location.protocol==='file:'){
 document.getElementById('offlineState').textContent=' 本地文件可离线阅读。';
}else if('serviceWorker' in navigator&&['http:','https:'].includes(location.protocol)){
 const state=document.getElementById('offlineState');
 navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(()=>navigator.serviceWorker.ready).then(()=>{
  state.textContent=' 已缓存本专题的文字和脑图。';
 }).catch(()=>{state.textContent=' 浏览器离线缓存不可用，请下载所需资料。'});

}
