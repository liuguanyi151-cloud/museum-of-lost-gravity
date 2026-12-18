'use strict'
const d=window.critique
const by=id=>document.getElementById(id)
const set=(id,str)=>by(id).textContent=str
const padded=i=>String(i).padStart(2,'0')
const label=i=>i===8?'∞':padded(i)
const full=i=>label(i)+'　'+d.titles[i]
const viewName=(i,j)=> i===8&&j>9?['落点方向','贴地空镜'][j-10] : i===7&&j===11?'回廊':d.views[j]
let i=0,j=1,roll=[],frame=0
const still=(tag,n=i,m=j)=>tag+'/'+n+'-'+m+'.jpg'
const film='../captures/Museum-of-Lost-Gravity.mp4'
const album=d.ids.flatMap((id,n)=>d.plates.map((p,v)=>({
  src:'../captures/'+id+'/'+p+'.jpg',
  title:full(n)+'　 /　'+['开场','主镜头','动作','近景','建筑'][v]
})))
function openMedia(items,n=0){
  roll=items
  frame=(n+items.length)%items.length
  const {title,src,time}=items[frame]
  set('info',title)
  set('count',padded(frame+1)+' / '+padded(items.length))
  by('raw').href=src
  by('roll').hidden=items.length===1
  const el=document.createElement(time==null?'img':'video')
  by('media').replaceChildren(el)
  if(time!=null){
    el.controls=true
    el.playsInline=true
    el.addEventListener('loadedmetadata',()=>{el.currentTime=time},{once:true})
    el.src=src
    el.play().catch(()=>{})
  }else{
    el.alt=title
    el.src=src
  }
  if(!by('viewer').open)by('viewer').showModal()
}
by('viewer').onclose=()=>by('media').replaceChildren()
by('exit').onclick=()=>by('viewer').close()
by('back').onclick=()=>openMedia(roll,frame-1)
by('forward').onclick=()=>openMedia(roll,frame+1)
by('watch').onclick=()=>openMedia([{src:film,title:'失去重力的博物馆　 /　02′20″',time:0}])
by('archive').onclick=()=>openMedia(album,5*i)
by('return').onclick=()=>window.scrollTo(0,0)
const tile=(src,title)=>'<img loading="lazy" alt="" src="'+src+'"><span>'+title+'</span>'
function items(id,list,handle,selected=-1){
  by(id).replaceChildren(...list.map((entry,index)=>{
    const b=document.createElement('button')
    b.innerHTML=entry
    b.onclick=()=>handle(index)
    b.classList.toggle('current',index===selected)
    return b
  }))
}
function row(cells){
  return '<div class="score">'+cells.map(txt=>'<span>'+txt+'</span>').join('')+'</div>'
}
function point(n,v){
  location.hash=(n+9)%9+'/'+((v+12)%12)
  window.scrollTo(0,0)
}
function mode(value){
  by('stage').className='stage '+value
  document.querySelectorAll('[data-mode]').forEach(b=>{
    b.classList.toggle('current',b.dataset.mode===value)
    b.setAttribute('aria-pressed',String(b.dataset.mode===value))
  })
}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>mode(b.dataset.mode))
by('mix').oninput=()=>by('stage').style.setProperty('--split',by('mix').value+'%')
function paint(){
 const [a,b]=location.hash.slice(1).split('/').map(Number)
 const change=i!==a||!by('rooms').childElementCount
 i=Number.isInteger(a)&&a>=0&&a<9?a:0
 j=Number.isInteger(b)&&b>=0&&b<12?b:1
 const v=d.rooms[i]
 document.title=full(i)+'　·　视觉审查'
 by('old').firstChild.src=still('source')
 by('new').firstChild.src=still('final')
 set('position',padded(j)+'　'+viewName(i,j))
 set('note',v.note)
 if(change){
   set('title',d.titles[i])
   set('en',label(i)+'　/　'+d.names[i])
   items('rooms',d.titles.map((txt,k)=>'<i>'+label(k)+'</i><img alt="" src="'+still('final',k,1)+'"><span>'+txt+'</span>'),n=>point(n,1),i)
   const btn=by('rooms').children[i]
   by('rooms').scrollLeft=btn.offsetLeft-by('rooms').offsetLeft-20
   set('issue',v.problem)
   set('choice',v.choice)
   set('cost',v.cost)
   by('scores').innerHTML=row(['项目','原片','','定稿'])+
    d.labels.map((x,t)=>row([x,v.pre[t].toFixed(1),'→',v.post[t].toFixed(1)])).join('')
   const studies=v.dirs.map((tag,k)=>({src:still(tag,i,v.focus),title:'ABC'[k]+'　'+v.variants[k]+(k===v.selected?'　·　选用方向':'')}))
   if(i===6)studies.push(...['prehand','sixF','sixG'].map((folder,k)=>({src:still(folder,6,3), title:['复审后　/　抬手','再雕　/　眼睑与指节','定稿　/　连贯掌面'][k]})))
   items('studies',studies.map(o=>tile(o.src,o.title)),k=>openMedia(studies,k))
   const proof=['source','light','rhythm','final'].map((tag,k)=>({src:still(tag,i,v.focus),title:['原片','空间与照明','动作与过渡','复审定稿'][k]}))
   items('proof',proof.map(o=>tile(o.src,o.title)),k=>openMedia(proof,k))
   set('meta','机位 '+padded(v.focus)+'　/　复审盲评 '+d.jury[i]+' 分。盲评依据第三列所处版本的全组静帧和第一版电影抽帧。定稿评分由主审独立给出。')
   items('plates',album.slice(5*i,5*i+5).map((o,k)=>tile(o.src,['开场','主镜头','动作','近景','建筑'][k])),k=>openMedia(album,i*5+k))
   const movies=[{src:'source/walk.mp4',time:d.times[i],title:'原片走馆'},{src:'final/walk.mp4',time:d.times[i],title:'定稿走馆'},{src:film,time:d.cues[i],title:'电影分章'}]
   const posters=['source/step'+Math.ceil(d.times[i]+(i===8?2:6))+'.jpg','final/step'+Math.ceil(d.times[i]+(i===8?2:6))+'.jpg','lockEdit/'+(i===8?9:i)+'-3.jpg']
   items('motion',movies.map((o,k)=>tile(posters[k],'▷　'+o.title+'　'+padded(Math.floor(o.time/60))+':'+padded(Math.floor(o.time%60)))),k=>openMedia([movies[k]]))
   items('thumbs',d.views.map((_,k)=>tile(still('final',i,k),padded(k)+'　'+viewName(i,k))),k=>point(i,k),j)
 }
 Array.from(by('thumbs').children).forEach((el,k)=>el.classList.toggle('current',k===j))
}
by('zoom').onclick=()=>openMedia(['source','final'].map((tag,k)=>({src:still(tag),title:full(i)+'　 /　'+viewName(i,j)+'　 /　'+['原片','定稿'][k]})),1)
by('prev').onclick=()=>point(i,j-1)
by('next').onclick=()=>point(i,j+1)
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return
 if(by('viewer').open){
   if(roll.length>1&&['ArrowLeft','ArrowRight'].includes(e.key))openMedia(roll,frame+(e.key==='ArrowLeft'?-1:1))
   return
 }
 if(e.target===by('mix')&&e.key.startsWith('Arrow'))return
 const arrows={ArrowUp:[i-1,j],ArrowDown:[i+1,j],ArrowLeft:[i,j-1],ArrowRight:[i,j+1]}
 if(arrows[e.key]){e.preventDefault();point(...arrows[e.key])}
})
window.addEventListener('hashchange',paint)
mode('wipe')
paint()
