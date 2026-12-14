const paths={sculta:'/hwaseong-sia-company/sculta/',design:'/design/'}
const drive='/hwaseong-sia-company/dongtan.html'
export function start(call){
 const form=document.querySelector('form'),pw=form.querySelector('input'),button=form.querySelector('button'),note=form.querySelector('output')
 const source=new URL(location.href)
 const initial=source.searchParams.get('section')==='places'||(!source.searchParams.has('section')&&!source.searchParams.has('q')&&source.hash)?'design':'sculta'
 form.onsubmit=async e=>{
  e.preventDefault()
  if(button.disabled)return
  button.disabled=true
  note.textContent='확인 중…'
  try{
   const request=call('studio_haida_login',{password:pw.value})
   pw.value=''
   const session=await request
   if(!session?.access_token){note.textContent='하이다 열람 비밀번호를 확인해 주세요.';pw.focus();return}
   openLibrary(session.access_token)
  }catch{note.textContent='인증에 실패했습니다. 잠시 후 다시 시도해 주세요.'}
  finally{button.disabled=false}
 }
 function openLibrary(token){
  document.body.className='open'
  document.body.innerHTML=`<header><strong>SIA 3D 디자인 자료실</strong>
   <button data-mode="sculta">모형 제작</button><button data-mode="design">화성 명소·시설</button>
   <a href="${drive}?models=on&v=library36" target="_blank" rel="noopener noreferrer">드라이브 ↗</a>
   <button id="lock">잠그기</button></header><output id="notice" aria-live="polite"></output>`
  const tabs=[...document.querySelectorAll('[data-mode]')],notice=document.querySelector('#notice')
  const frames=new Map()
  let active,deadline=Infinity,timer
  function lock(){
   token=null
   document.body.replaceChildren()
   location.reload()
  }
  document.querySelector('#lock').onclick=lock
  addEventListener('pageshow',e=>{if(e.persisted)lock()})
  document.addEventListener('visibilitychange',()=>{if(Date.now()>=deadline)lock()})
  const link=document.querySelector('header a')
  function updateLink(){
   const url=new URL(drive+'?models=on&v=library36',location.href)
   const doc=active==='sculta'&&frames.get(active)?.contentDocument
   if(doc){
    const native=doc.querySelector('a[href*="dongtan.html"][href*="studio="]')
    const params=new URLSearchParams(native?.search)
    const query=params.get('studio')||doc.documentElement.dataset.selection
    if(query)url.searchParams.set('studio',query.slice(0,140))
    if(params.get('haul')==='1')url.searchParams.set('haul','1')
   }
   link.href=url.href
  }
  link.onfocus=link.onpointerdown=link.onclick=updateLink
  async function show(mode){
   if(Date.now()>=deadline)return lock()
   tabs.forEach(b=>b.disabled=true)
   notice.textContent='자료를 불러오는 중…'
   try{
    if(!frames.has(mode)){
     const page=await call('sia_workshop_page',{session_token:token,workshop:mode})
     if(!token||!page?.html||!(page.lifetime>0))throw Error()
     deadline=Math.min(deadline,Date.now()+page.lifetime*1000)
     clearTimeout(timer)
     timer=setTimeout(lock,Math.max(0,deadline-Date.now()))
     const frame=document.createElement('iframe')
     frame.title=tabs.find(b=>b.dataset.mode===mode).textContent
     const child=new URL(paths[mode],location.href)
     if(mode===initial){child.search=source.search;child.searchParams.delete('section');child.hash=source.hash}
     frame.src='./frame.html?v=36'
     try{
      await new Promise((resolve,reject)=>{
       frame.onload=()=>{
        frame.onload=null
        try{frame.contentWindow.mount(child.href,page.html);resolve()}catch(error){reject(error)}
       }
       document.body.append(frame)
      })
     }catch(error){frame.remove();throw error}
     frames.set(mode,frame)
    }
    active=mode
    for(const [key,f] of frames)f.hidden=key!==mode
    const current=frames.get(mode).contentWindow
    current.dispatchEvent(new current.Event('resize'))
    for(const b of tabs)b.setAttribute('aria-pressed',String(b.dataset.mode===mode))
    const url=new URL(location.href)
    url.searchParams.set('section',mode==='design'?'places':'models')
    history.replaceState(null,'',url)
    notice.textContent=''
    updateLink()
   }catch{notice.textContent='자료를 열지 못했습니다. 메뉴를 다시 누르거나 잠근 뒤 로그인해 주세요.'}
   finally{tabs.forEach(b=>b.disabled=false)}
  }
  tabs.forEach(b=>b.onclick=()=>show(b.dataset.mode))
  show(initial)
 }
}
