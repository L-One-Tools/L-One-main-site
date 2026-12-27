'use strict';
const Study=(()=>{
 const languages={en:'英语',de:'德语',ja:'日语',es:'西语'};
 function origin(d){
  if(d.imported)return '导入稿';
  return [languages[d.lang]||d.lang,d.fx?'音乐 / 音效提示':d.auto?'自动字幕 · 待校对':'YouTube 字幕'].filter(Boolean).join(' · ');
 }
 function basis(f,d){
  const parts=[];
  if(d.cues&&!d.fx)parts.push('字幕');
  if(f.chapters.length)parts.push('原片章节');
  if(!parts.length)parts.push('发布资料');
  return parts.join('与')+'解读';
 }
 function tree(f,d){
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
 function encode(f,d,type,show=true){
  if(type==='mm'){
   const node=(label,children='')=>'<node TEXT="'+esc(label)+'">'+children+'</node>';
   const list=tree(f,d).map(([label,items])=>node(label,items.map(([s,t])=>node((s==null?'':time(s)+' ')+t)).join(''))).join('');
   return '<?xml version="1.0" encoding="UTF-8"?>\n<map version="1.0.1">'+node(key(f),list+node('来源',node(f.title)+node(src(f))+node(basis(f,d))))+'</map>';
  }
  const md=type==='md';
  const clean=s=>md?s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replace(/([\\[\]*_`])/g,'\\$1'):s;
  const lines=d.cues.map(([s,t])=>{
   const at=show&&s!=null?(md?'['+time(s)+']('+src(f)+'&t='+s+'s) ':time(s)+'  '):'';
   return (md?'- ':'')+at+clean(t);
  });
  return (md?'# ':'\uFEFF')+clean(f.title)+'\n\n'+origin(d)+'  \n'+src(f)+'\n\n'+lines.join('\n')+'\n';
 }
 function stamp(t){
  return t==null?'':'<button class="stamp" data-start="'+t+'" title="跳转到 '+time(t)+'">'+time(t)+'</button>';
 }
 function diagram(f,d){
  return '<div class="mind"><div class="mindRoot">'+esc(f.model)+'</div><div class="forks">'+tree(f,d).map(([label,items])=>
   '<div class="fork"><b>'+label+'</b><div class="leaves">'+items.map(([t,line])=>'<div class="leaf">'+stamp(t)+esc(line)+'</div>').join('')+'</div></div>'
  ).join('')+'</div></div>';
 }
 function mount(f){
  const d=studyData[f.id]||{}, host=$('study');
  const available=!!d.cues?.length;
  const timed=available&&d.cues.some(([s])=>s!=null);
  let panel=available&&!d.fx?'sub':'map';
  host.innerHTML='<div class="studyTabs" role="tablist" aria-label="切换编导资料">'+
   [['sub','完整字幕','M3 5h18v14H3z M6 11h4 M13 11h5 M6 15h8 M17 15h1'],['map','影片结构','M3 10h6v4H3z M15 4h6v4h-6z M15 16h6v4h-6z M9 12h3V6h3 M12 12v6h3']].map(([id,title,path])=>
    '<button id="tab-'+id+'" data-pane="'+id+'" role="tab" aria-controls="studyBody"><svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+path+'"/></svg>'+title+'</button>').join('')+
   '</div><div id="studyBody" role="tabpanel"></div>';
  const tabs=[...host.querySelectorAll('[role=tab]')],body=$('studyBody');
  let show=timed;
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
    body.innerHTML='<div class="studyMeta"><span>'+esc(origin(d))+'</span><span>'+d.cues.length+' 段</span></div>'+
     '<div class="studyScroll lines" tabindex="0" lang="'+esc(d.lang||'zh')+'">'+d.cues.map(([s,t])=>'<div class="cue">'+stamp(s)+'<span dir="auto">'+esc(t)+'</span></div>').join('')+'</div>'+
     '<div class="studyBar">'+(timed?'<label><input type="checkbox" id="timeToggle">时间码</label>':'<span>纯文本</span>')+
     '<button data-file="txt">TXT ↓</button><button data-file="md">MD ↓</button></div>';
    if(timed){
     $('timeToggle').checked=show;
     $('timeToggle').onchange=()=>{show=$('timeToggle').checked;body.classList.toggle('untimed',!show)};
     body.classList.toggle('untimed',!show);
    }
   }else{
    body.innerHTML='<div class="noTrack"><b>暂无可用字幕</b><p>'+esc(d.reason||'本次未取得这支影片的公开字幕。可先看结构脑图，或到原片查看字幕选项。')+'</p><button data-pane="map">查看影片结构 →</button><a target="_blank" rel="noopener" href="'+src(f)+'">前往原片 ↗</a></div>';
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
   if(b.dataset.pane)select(b.dataset.pane);
   if(b.dataset.file)save(f,b.dataset.file,encode(f,d,b.dataset.file,show));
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
 }
 return {mount,encode,tree};
})();
if(location.protocol==='file:'){
 document.getElementById('offlineState').textContent=' 本地文件可离线阅读。';
}else if('serviceWorker' in navigator&&['http:','https:'].includes(location.protocol)){
 const state=document.getElementById('offlineState');
 navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(()=>navigator.serviceWorker.ready).then(()=>{
  state.textContent=' 已缓存本专题的文字和脑图。';
 }).catch(()=>{state.textContent=' 浏览器离线缓存不可用，请下载所需资料。'});

}
