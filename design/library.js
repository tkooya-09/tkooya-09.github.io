const paths={sculta:'/hwaseong-sia-company/sculta/',design:'/design/'}
const drive='/hwaseong-sia-company/dongtan.html'
export function start(call){
 const form=document.querySelector('form'),pw=form.querySelector('input'),button=form.querySelector('button'),note=form.querySelector('output')
 const source=new URL(location.href)
 const initial=source.searchParams.get('section')==='places'||(!source.searchParams.has('section')&&!source.searchParams.has('q')&&source.hash)?'design':'sculta'
 const key='sia.design.device.v1',remember=document.querySelector('#remember')
 const valid=value=>/^w_[0-9a-f]{64}$/.test(value)
 const device=(token,workshop)=>call('sia_design_device',{device_token:token,workshop})
 function saved(){try{return localStorage.getItem(key)}catch{return null}}
 function forget(token){try{if(saved()===token)localStorage.removeItem(key)}catch{}}
 const previous=saved()
 form.onsubmit=async e=>{
  e.preventDefault()
  if(button.disabled)return
  button.disabled=true
  note.textContent='확인 중…'
  try{
   const keep=remember.checked
   const request=call(keep?'sia_design_login':'studio_haida_login',{password:pw.value})
   pw.value=''
   const session=await request
   const token=keep?session?.device:session?.access_token
   if(keep?!valid(token):!token){note.textContent='하이다 열람 비밀번호를 확인해 주세요.';pw.focus();return}
   if(keep){
    try{localStorage.setItem(key,token)}catch{}
   }
   openLibrary(token,keep)
  }catch{note.textContent='인증에 실패했습니다. 잠시 후 다시 시도해 주세요.'}
  finally{button.disabled=false}
 }
 if(valid(previous))openLibrary(previous,true)
 function openLibrary(token,persistent){
  const stored=persistent&&saved()===token
  document.body.className='open'
  document.body.innerHTML=`<header><strong>SIA 3D 디자인 자료실</strong>
   <button data-mode="sculta">모형 제작</button><button data-mode="heroes">사람 주인공 20명</button><button data-mode="citizens">시민 1,000명</button><button data-mode="design">화성 명소·시설</button><button data-mode="sky">하늘</button><button data-mode="lanes">도로·차선</button>
   <a href="${drive}?models=on&v=side37" target="_blank" rel="noopener noreferrer">드라이브 ↗</a>
   <button id="lock">잠그기</button></header><output id="notice" aria-live="polite"></output>`
  const tabs=[...document.querySelectorAll('[data-mode]')],notice=document.querySelector('#notice')
  const frames=new Map()
  let active,deadline=Infinity,timer
  function close(){
   token=null
   clearTimeout(timer)
   document.body.replaceChildren()
   location.reload()
  }
  async function lock(){
   const old=token
   if(!old)return
   token=null
   clearTimeout(timer)
   document.body.replaceChildren()
   if(persistent){
    forget(old)
    await Promise.race([device(old,'lock').catch(()=>{}),new Promise(resolve=>setTimeout(resolve,2500))])
   }
   close()
  }
  function renew(seconds){
   deadline=Date.now()+seconds*1000
   clearTimeout(timer)
   // Browser timeout values are limited to a signed 32-bit millisecond count.
   function check(){
    if(Date.now()>=deadline){if(persistent)location.reload();else close();return}
    timer=setTimeout(check,Math.min(86400000,deadline-Date.now()))
   }
   check()
  }
  document.querySelector('#lock').onclick=lock
  addEventListener('storage',e=>{if(stored&&token&&(e.key===key||e.key===null)&&saved()!==token)close()})
  addEventListener('pageshow',e=>{if(e.persisted)close()})
  async function verify(){
   if(!token||document.hidden)return
   if(stored&&saved()!==token)return close()
   if(!persistent){if(Date.now()>=deadline)close();return}
   try{
    const response=await device(token,'check')
    if(!token)return
    if(!response?.valid){forget(token);close();return}
    renew(2592000)
   }catch{if(Date.now()>=deadline)close()}
  }
  document.addEventListener('visibilitychange',verify)
  if(persistent)setInterval(verify,3600000)
  const link=document.querySelector('header a')
  function updateLink(){
   const url=new URL(drive+'?models=on&v=side37',location.href)
   const doc=active==='sculta'&&frames.get(active)?.contentDocument
   if(doc){
    const native=doc.querySelector('a[href*="dongtan.html"][href*="studio="]')
    const params=new URLSearchParams(native?.search)
    const query=params.get('studio')||doc.documentElement.dataset.selection
    if(query)url.searchParams.set('studio',query.slice(0,140))
    if(params.get('haul')==='1')url.searchParams.set('haul','1')
   }
   if(active==='sky'){
    const values=new URLSearchParams(frames.get('sky')?.contentDocument?.documentElement.dataset.sky)
    for(const key of ['time','season','weather'])if(values.has(key))url.searchParams.set(key,values.get(key))
   }
   if(active==='lanes'){
    url.searchParams.set('paving',frames.get(active).contentDocument.documentElement.dataset.paving||'base')
    url.searchParams.set('marking',frames.get(active).contentDocument.documentElement.dataset.marking||'double')
    url.searchParams.set('civic',frames.get(active).contentDocument.documentElement.dataset.civic||'lines')
    url.searchParams.set('v','road2')
   }
   link.href=url.href
  }
  link.onfocus=link.onpointerdown=link.onclick=updateLink
  async function show(mode){
   if(!token||Date.now()>=deadline)return close()
   tabs.forEach(b=>b.disabled=true)
   notice.textContent='자료를 불러오는 중…'
   try{
    if(mode==='heroes'&&!frames.has(mode)){
     const {editor}=await import('./people76.js')
     if(!token||Date.now()>=deadline)return close()
     const frame=document.createElement('iframe')
     frame.title='사람 주인공 디자인 작업실'
     frame.srcdoc=editor
     document.body.append(frame)
     frames.set(mode,frame)
    }else if(mode==='citizens'&&!frames.has(mode)){
     const {mount}=await import('./city1000.js?v=city6')
     if(!token||Date.now()>=deadline)return close()
     const frame=document.createElement('iframe')
     frame.title='화성 시민 1,000명의 하루'
     mount(frame)
     document.body.append(frame)
     frames.set(mode,frame)
    }else if(mode==='lanes'&&!frames.has(mode)){
     const {mount}=await import('/hwaseong-sia-company/src/lane-guide.js?v=road2')
     if(!token||Date.now()>=deadline)return close()
     const frame=document.createElement('iframe')
     frame.title='차선과 주정차 표시'
     document.body.append(frame)
     try{mount(frame.contentDocument,drive+'?models=on&v=road2&paving='+encodeURIComponent(source.searchParams.get('paving')||'base')+'&civic='+encodeURIComponent(source.searchParams.get('civic')||'lines'),source.searchParams.get('marking'))}
     catch(e){frame.remove();throw e}
     frames.set(mode,frame)
    }else if(mode==='sky'&&!frames.has(mode)){
     const frame=document.createElement('iframe')
     frame.title='화성의 하늘'
     frame.src='/hwaseong-sia-company/sky.html?time=1'
     document.body.append(frame)
     frames.set(mode,frame)
    }else if(!frames.has(mode)){
     const page=persistent?await device(token,mode):await call('sia_workshop_page',{session_token:token,workshop:mode})
     if(!token)return
     if(page?.error==='forbidden'){
      if(persistent)forget(token)
      close();return
     }
     if(!page?.html||!(page.lifetime>0))throw Error()
     renew(page.lifetime)
     const frame=document.createElement('iframe')
     frame.title=tabs.find(b=>b.dataset.mode===mode).textContent
     const child=new URL(paths[mode],location.href)
     if(mode===initial){child.search=source.search;child.searchParams.delete('section');child.hash=source.hash}
     frame.src='./frame.html?v=38'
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
    url.searchParams.set('section',mode==='design'?'places':mode==='sky'?'sky':mode==='lanes'?'lanes':mode==='citizens'?'citizens':mode==='heroes'?'heroes':'models')
    history.replaceState(null,'',url)
    notice.textContent=persistent&&!stored?'브라우저 저장이 제한되어 이번에만 열립니다.':''
    updateLink()
   }catch{notice.textContent='자료를 열지 못했습니다. 메뉴를 다시 누르거나 잠근 뒤 로그인해 주세요.'}
   finally{tabs.forEach(b=>b.disabled=false)}
  }
  tabs.forEach(b=>b.onclick=()=>show(b.dataset.mode))
  show(initial).then(()=>{
   if(active&&['sky','lanes','citizens','heroes'].includes(source.searchParams.get('section')))show(source.searchParams.get('section'))
  })
 }
}
