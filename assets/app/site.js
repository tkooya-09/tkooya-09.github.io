const ITEMS=window.studioItems;
if(!ITEMS.some(it=>it.id==='hwaseong-commute'))ITEMS.unshift({id:'hwaseong-commute',type:'game',mark:'BUS 27',tag:'통근버스 · 모의 운행',title:'화성 통근버스 길잡이',desc:'길잡이 HTML을 열어 출퇴근 버스를 1~100배속으로 따라가세요.',aliases:'단무지 MCP 화성시 버스 시간표 정류장',url:'https://tkooya-09.github.io/commute.html',actionLabel:'노선 살펴보기'});
if(!ITEMS.some(it=>it.id==='sia-dance'))ITEMS.push({id:'sia-dance',type:'mediaart',mark:'빛의 춤',tag:'인터랙티브 3D',title:'빛의 춤',desc:'손끝에서 피어나는 9,200개의 빛 입자. 자동 공연을 감상하거나 카메라를 켜고 직접 춤춰 보세요.',aliases:'미디어아트 무용수 카메라 실시간 모션',url:'https://tkooya-09.github.io/media-art/dance.html',actionLabel:'공연 열기',poster:'media-art/dance.webp'});
document.querySelectorAll('[data-type="game"]').forEach(game=>{
 if(game.parentNode.querySelector('[data-type="mediaart"]'))return;
 const art=game.cloneNode(false);art.removeAttribute('id');art.dataset.type='mediaart';
 if(art.hasAttribute('href'))art.setAttribute('href','#mediaart');
 art.setAttribute('aria-label','미디어아트');game.after(art);
});
delete window.studioItems;
const labels={council:"의회",all:'전체',platform:'플랫폼',webtoon:'웹툰',video:'영상',music:'음악',kids:'어린이 게임',game:'게임',mediaart:'미디어아트',favorites:'즐겨찾기',press:'언론보도',guestbook:'방명록'};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL=s=>{try{const u=new URL(s);return u.protocol==='https:'?u.href:''}catch{return ''}};
let favorites=new Set();try{const data=JSON.parse(localStorage.getItem('mk-studio-favorites')||'[]');if(Array.isArray(data))favorites=new Set(data.filter(x=>typeof x==='string'))}catch{}

const STUDIO_ENDPOINT='https://sbnjodqxvwgqgdnzcziz.supabase.co/functions/v1/studio-guestbook';
let viewCounts=Object.create(null), viewsReady=false, activeVisitor=null;
const trackedViews=new Set(), pendingViews=new Set();
function visitorIdentity(){
 const key='studio-visit-'+new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
 if(activeVisitor?.key===key)return activeVisitor;
 let visitor=crypto.randomUUID();
 try {
  const previous=JSON.parse(localStorage.getItem('studio-visitor')||'null');
  if(previous?.key===key && typeof previous.visitor==='string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(previous.visitor))visitor=previous.visitor;
  localStorage.setItem('studio-visitor',JSON.stringify({key,visitor}));
 } catch {}
 activeVisitor={key,visitor};
 return activeVisitor;
}
function displayCount(n){return Number.isSafeInteger(n)&&n>=0?n.toLocaleString('ko-KR'):'—'}
function applyMetrics(data,reorder=false){
 if(Number.isSafeInteger(data.today)&&Number.isSafeInteger(data.total)){
  $('visit-today').textContent=displayCount(data.today);
  $('visit-total').textContent=displayCount(data.total);
  $('visit-count').textContent='오늘 방문 '+displayCount(data.today)+' · 누적 방문 '+displayCount(data.total);
  $('visit-summary-note').textContent='같은 브라우저의 방문은 하루 한 번 집계합니다.';
 }
 if(!data.views||typeof data.views!=='object'||Array.isArray(data.views))return;
 for(const item of ITEMS){
  const value=data.views[item.id];
  if(Number.isSafeInteger(value)&&value>=0)viewCounts[item.id]=Math.max(viewCounts[item.id]||0,value);
 }
 viewsReady=true;
 if(reorder)render();
 else document.querySelectorAll('[data-view-count]').forEach(el=>{
  el.textContent='조회 '+displayCount(viewCounts[el.dataset.viewCount]||0);
 });
}
async function trackWorkView(id){
 if(!ITEMS.some(item=>item.id===id))return;
 const identity=visitorIdentity(),key=identity.key+':'+id;
 if(trackedViews.has(key)||pendingViews.has(key))return;
 pendingViews.add(key);
 try {
  const res=await fetch(STUDIO_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'view',visitor:identity.visitor,work:id}),keepalive:true,signal:AbortSignal.timeout(10000)});
  if(!res.ok)return;
  const data=await res.json();
  if(data.error)return;
  trackedViews.add(key);
  // Update numbers without moving the card currently being opened.
  applyMetrics(data);
 } catch {} finally {pendingViews.delete(key)}
}

const hashCategory=()=>{const key=location.hash.slice(1);if(key==='entertainment')return 'game';if(key==='collection')return 'all';return Object.hasOwn(labels,key)?key:'platform';};
let current=hashCategory();let timer;
function notify(s){$('notice').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('notice').textContent='',3500)}
function kidsIcon(id){
 const art={
  'sia-sketch':'<path fill="#fff" d="M13 15h58v70H13z"/><path d="M22 60q9-24 19-8t17-5" stroke="#ec7666" fill="none"/><path fill="#ffca55" d="M47 65l5-19 29-32 12 11-30 33z"/><path fill="#ff8975" d="M74 22l7-8 12 11-8 8z"/>',
  'sia-park':'<path d="M28 88L50 44l22 44M20 88h60" fill="none"/><circle cx="50" cy="43" r="33" fill="#fff"/><path d="M17 43h66M50 10v66M27 20l46 46M27 66l46-46"/><circle cx="50" cy="43" r="7" fill="#ffb73e"/>'+Array.from({length:8},(_,i)=>'<rect transform="rotate('+i*45+' 50 43)" x="43" y="4" width="14" height="13" rx="5" fill="'+['#61cbb6','#ff9b86','#ffce59','#9a95e8'][i%4]+'"/>').join(''),
  color:'<path fill="#fff" d="M46 10C-9 10 0 88 48 88c20 0-3-22 19-22 36 0 27-56-21-56Z"/><circle cx="31" cy="34" r="9" fill="#f7786f"/><circle cx="57" cy="29" r="8" fill="#f9c344"/><circle cx="73" cy="48" r="8" fill="#5dc6a7"/><circle cx="26" cy="59" r="8" fill="#8394dc"/>',
  'sia-blocks':'<path fill="#ffcb52" d="M10 44h40v38H10z"/><path fill="#5dc6a7" d="M50 44h40v38H50z"/><path fill="#f78873" d="M15 44l35-34 35 34z"/><path fill="#fff" d="M25 58h11v11H25zM64 82V61h13v21"/>',
  'sia-garden':'<path d="M50 85V37" fill="none"/><path fill="#70cb8e" d="M50 82Q18 81 16 57q32 0 34 25Q50 55 84 55Q79 82 50 82Z"/><path fill="#ff9481" d="M50 53Q18 49 22 12l16 11L50 9l12 14 16-11Q82 49 50 53Z"/>',
  'sia-friends':'<path fill="#ffd064" d="M50 7l13 27 30 5-22 21 5 30-26-14-26 14 5-30L7 39l30-5z"/><path d="M39 45v4m22-4v4m-18 9q7 8 14 0" fill="none"/>',
  'sia-dino':'<path fill="#8ed99c" d="M8 68q28 5 36-32 4-27 31-17 22 9 14 28H71L66 80H51l-3-9-9 9H24z"/><circle cx="68" cy="31" r="2"/><path fill="#ffbd53" d="M23 65l-6-14 16 2-6-16 17 3-5-16 12 4"/>',
  'sia-fauna':'<path fill="#ffc467" d="M50 48C7-25-6 62 24 56 2 87 43 92 50 59 57 92 98 87 76 56 106 62 93-25 50 48Z"/><path d="M50 69V40L41 25m9 15 9-15"/><circle cx="27" cy="38" r="8" fill="#fb8268"/><circle cx="73" cy="38" r="8" fill="#fb8268"/>',
  'sia-eco':'<circle cx="71" cy="28" r="16" fill="#ffca58"/><path fill="#63c8a0" d="M6 76l32-55 21 32 11-13 25 36z"/><path fill="#fff" d="M25 44l13-23 15 23-15-6z"/><path d="M16 86h65" stroke="#569ac9"/>'
 }
 return '<svg class="kids-icon" viewBox="0 0 100 100" fill="#384260" stroke="#384260" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+(art[id]||art['sia-friends'])+'</svg>'
}
function card(it){const url=safeURL(it.url),repo=it.repo?'https://github.com/tkooya-09/'+encodeURIComponent(it.repo):'';return `<article class="card" data-work-card="${esc(it.id)}"><div class="cover ${esc(it.color||'blue')}">${it.poster?`<img class="video-poster" src="${esc(it.poster)}" alt="" loading="lazy" width="1280" height="720">`:""}<div class="cover-word" aria-hidden="true"><small>${it.type==='mediaart'?'MEDIA ART':it.type==='kids'?'KIDS PLAY':it.type==='game'?'PLAY & EXPLORE':it.type==='platform'?'CREATIVE TOOLS':it.type==='webtoon'?'VISUAL STORIES':it.type==='music'?'ORIGINAL MUSIC':'MOTION & STORY'}</small>${esc(it.mark||'PROJECT')}</div>${it.type==='kids'?kidsIcon(it.id):'<div class="mini" aria-hidden="true"><i></i><i></i><i></i></div>'}<button class="fav" data-fav="${esc(it.id)}" aria-label="${esc(it.title)} 즐겨찾기" aria-pressed="${favorites.has(it.id)}">${favorites.has(it.id)?'★':'☆'}</button></div><div class="card-body"><div class="tags"><span class="pill">${labels[it.type]}</span><span class="tag">${esc(it.tag||'프로젝트')}</span><span class="view-count" data-view-count="${esc(it.id)}" title="작업실에서 열기·재생한 횟수, 같은 브라우저는 작품별 하루 1회">조회 ${viewsReady?displayCount(viewCounts[it.id]||0):'—'}</span></div><h3>${esc(it.title)}</h3><p class="desc">${esc(it.desc)}</p>${it.episodes?`<details><summary>등록된 회차 ${it.episodes.length}편</summary><ol>${it.episodes.map(e=>`<li>${esc(e)}</li>`).join('')}</ol><p>회차별 공개 주소 연결 준비 중</p></details>`:''}<div class="actions">${it.audio?`<button type="button" class="action music-action" data-song="${esc(it.id)}" aria-label="${esc(it.title)} 재생 및 가사 보기"><span aria-hidden="true">▶</span> 음악 재생 · 가사</button>`:''}${it.audio?(it.videoPage?`<a class="action action-secondary" data-work="${esc(it.id)}-video" href="${esc(safeURL(it.videoPage))}">▶ 뮤직비디오 보기</a>`:''):url?`<a class="action" data-work="${esc(it.id)}" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(it.title)} 새 창에서 열기">${it.actionLabel?esc(it.actionLabel):it.type==='video'?'▶ 영상 보기':it.type==='webtoon'?'웹툰 읽기':it.type==='kids'?'놀이 시작':it.type==='game'?'즐기기':'플랫폼 실행'}</a>`:`<span class="pending">${it.availability?esc(it.availability):repo?'배포 주소 미등록':'공개 링크 준비 중'}</span>`}${it.viewerPage?`<a class="action action-secondary" href="${esc(safeURL(it.viewerPage))}">${esc(it.viewerLabel||'작업실에서 보기')}</a>`:''}${it.youtube?`<a class="action action-secondary" data-work="${esc(it.audio?it.id+'-video':it.id)}" href="${esc(safeURL(it.youtube))}" target="_blank" rel="noopener noreferrer">유튜브에서 보기</a>`:''}${repo&&it.type!=="kids"?`<a class="source" href="${esc(repo)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(it.title)} GitHub 저장소">GitHub</a>`:''}</div></div></article>`}
const normalize=value=>value.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
const searchIndex=new Map(ITEMS.map(it=>[it,normalize([
 it.title,it.desc,it.repo,it.tag,it.aliases,labels[it.type],...(it.episodes||[])
].join(' '))]));
function render(){
const defaultSort=$('sort').querySelector('option[value="default"]');
if(defaultSort) defaultSort.textContent=['kids','game'].includes(current)?'추천순':current==='platform'?'최신 등록순':'기본 정렬 (조회수순)';
const isGuestbook=current==='guestbook';
const isCouncil=current==='council';
$('council').hidden=!isCouncil;
const isPress=current==='press';
$('press').hidden=!isPress;
$('guestbook').hidden=!isGuestbook;
$('catalog-content').hidden=isGuestbook||isPress||isCouncil;
$('catalog-inputs').hidden=isGuestbook||isPress||isCouncil;
$('guest-intro').hidden=!isGuestbook;
$('collection-title').textContent=isCouncil?'화성시의회':isGuestbook?'방명록':isPress?'언론보도':['kids','game','mediaart'].includes(current)?labels[current]:'작품 모아보기';
document.querySelectorAll('.nav a[href="#collection"],.nav a[href="#guestbook"],.mobile-dock a[href="#collection"],.mobile-dock a[href="#guestbook"]').forEach(link=>{
if(!isCouncil&&!isPress&&(link.hash==='#guestbook')===isGuestbook)link.setAttribute('aria-current','page');
else link.removeAttribute('aria-current');
});
const q=normalize($('search').value);
const matches=ITEMS.filter(item=>searchIndex.get(item).includes(q));
let list=matches.filter(it=>current==='all'||(current==='favorites'?favorites.has(it.id):it.type===current));
$('search').placeholder=labels[current]+' 작품 검색';
const sortMode=$('sort').value;
const platformDefault=current==='platform' && (sortMode==='default' || sortMode==='');
if (platformDefault) list.sort((a,b)=>(b.addedOn || '').localeCompare(a.addedOn || ''));
if(sortMode==='popular' || (sortMode==='default' && !platformDefault))list.sort((a,b)=>(viewCounts[b.id]||0)-(viewCounts[a.id]||0));
if((current==='kids'||current==='game')&&(sortMode==='default'||!sortMode)){
 const order=['hwaseong-commute','sia-sketch','sia-park','color','sia-blocks','sia-friends','sia-eco','sia-dino','sia-fauna','sia-garden','sia-racing','hwaseong-sia-company','explore','hwaseong-tourism'];
 const rank=id=>order.includes(id)?order.indexOf(id):order.length;
 list.sort((a,b)=>rank(a.id)-rank(b.id));
}
if($('sort').value==='title')list.sort((a,b)=>a.title.localeCompare(b.title,'ko'));if($('sort').value==='linked')list.sort((a,b)=>Number(!!(b.url||b.audio))-Number(!!(a.url||a.audio)));
const emptyFavorites=current==='favorites'&&!q;
$('grid').innerHTML=list.length?list.map(card).join(''):`
 <div class="empty"><strong>${emptyFavorites?'아직 저장한 작품이 없습니다':q?'이 분류에 검색 결과가 없습니다':'등록된 작품이 없습니다'}</strong>
 <p>${emptyFavorites?'작품 카드의 별을 눌러 자주 찾는 작품을 모아보세요.':matches.length&&q?'다른 분류에서 일치하는 작품을 찾았습니다.':'다른 검색어나 분류로 다시 찾아보세요.'}</p>
 <button id="reset">전체 작품 보기</button></div>`;
$('results').textContent=q ? labels[current]+' 검색 결과 '+list.length+'개' : current==='favorites' ? '이 브라우저에 저장한 작품입니다.' : '';
if(q&&matches.length>list.length){
 const expand=document.createElement('button');
 expand.id='expand-search';
 expand.textContent='전체에서 '+matches.length+'개 보기';
 $('results').append(expand);
}
const counts=Object.fromEntries(Object.keys(labels).map(type=>[type,type==='council'?10:type==='all'?ITEMS.length:type==='press'?new Set([...$('press').querySelectorAll('a[data-press-source]')].map(link=>link.href)).size:type==='favorites'?ITEMS.filter(item=>favorites.has(item.id)).length:ITEMS.filter(item=>item.type===type).length]));
document.querySelectorAll('[data-type]').forEach(b=>{let t=b.dataset.type,n=counts[t];b.innerHTML=labels[t]+((t==='guestbook'||t==='council')?'':`<span class="num">${n}</span>`);b.classList.toggle('on',t===current);b.setAttribute('aria-pressed',String(t===current))})}
function navigate(type,{keep=false,scroll=false}={}){
 const hash=type==='all'?'#collection':'#'+type;
 if(location.hash!==hash)history.pushState(null,'',hash);
 current=type;
 if(!keep)$('search').value='';
 render();
 if(scroll){
  $('collection').scrollIntoView({block:'start'});
  document.querySelector('[data-type="'+current+'"]').focus({preventScroll:true});
 }
}
document.addEventListener('click',e=>{
 const tab=e.target.closest('[data-type]');
 if(tab)return navigate(tab.dataset.type,{keep:current===tab.dataset.type});
 if(e.target.id==='reset'||e.target.id==='expand-search'){
  navigate('all',{keep:e.target.id==='expand-search'});
  $('search').focus();
  return;
 }
 const link=e.target.closest('a[href="#guestbook"],a[href="#collection"],a[href="#video"],a[href="#press"]');
 if(link){
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  return navigate(link.hash==='#collection'?'all':link.hash.slice(1),{scroll:true});
 }
 const f=e.target.closest('[data-fav]');if(f){const id=f.dataset.fav;if(favorites.has(id))favorites.delete(id);else favorites.add(id);try{localStorage.setItem('mk-studio-favorites',JSON.stringify([...favorites]))}catch{notify('저장 공간을 사용할 수 없어 이번 화면에서만 유지됩니다.')}render();document.querySelector(`[data-fav="${CSS.escape(id)}"]`)?.focus()}
});
$('search').addEventListener('input',render);
$('sort').addEventListener('change',render);
window.addEventListener('hashchange',()=>{
 if(['#about','#top'].includes(location.hash))return;
 current=hashCategory();
 $('search').value='';
 render();
});
window.addEventListener('storage',event=>{
 if(event.key!==null&&event.key!=='mk-studio-favorites')return;
 try{
  const ids=JSON.parse(event.newValue||'[]');
  if(Array.isArray(ids)){favorites=new Set(ids.filter(id=>typeof id==='string'));render();}
 }catch{}
});
function trackWorkLink(event){
 const link=event.target.closest('a[data-work]');
 if(!link||event.defaultPrevented||(event.type==='auxclick'&&event.button!==1))return;
 void trackWorkView(link.dataset.work);
}
document.addEventListener('click',trackWorkLink);
document.addEventListener('auxclick',trackWorkLink);
$('audio').addEventListener('playing',()=>{
 const id=$('audio').dataset.work;
 if(id)void trackWorkView(id);
});
// Only explicitly registered projects are published.
document.addEventListener('click', async event => {
  const button = event.target.closest('[data-song]');
  if (!button) return;
  const song = ITEMS.find(item => item.id === button.dataset.song);
  const player = $('audio');
  $('song-player').hidden = false;
  $('song-title').textContent = song.title;
  $('song-lyrics').textContent = song.lyrics;
  $('lyrics-panel').open = true;
  $('song-player').scrollIntoView({block: 'start'});
  player.dataset.work = song.id;
  player.src = song.audio;
  try { await player.play(); }
  catch (error) { if (error.name !== 'AbortError') notify('재생할 수 없습니다. 다시 시도해 주세요.'); }
});
render();

;

(() => {
 const endpoint=STUDIO_ENDPOINT;
 const form=document.getElementById('guest-form');
 const status=document.getElementById('guest-status');
 let latest=0;
 async function request(action,fields={}) {
   const sequence=++latest;
   const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,visitor:visitorIdentity().visitor,...fields}),signal:AbortSignal.timeout(20000)});
   if(!res.ok) throw Object.assign(new Error('Request failed'),{status:res.status});
   const data=await res.json();
   if(sequence!==latest)return;
   applyMetrics(data,true);
   const list=document.getElementById('guest-list');
   list.replaceChildren(...data.notes.map(entry=>{
     const row=document.createElement('li'),name=document.createElement('strong'),time=document.createElement('time'),message=document.createElement('p');
     name.textContent=entry.name; time.dateTime=entry.created;
     time.textContent=new Date(entry.created).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'});
     message.textContent=entry.message;row.append(name,time,message);return row;
   }));
   status.textContent=action==='post'?'방명록에 남겼어요.':data.notes.length?'':'첫 번째 한마디를 남겨 주세요.';
 }
 const onError=err=>{retry.hidden=false;status.textContent=err.status===429?'잠시 후 다시 남겨 주세요.':err.name==='TimeoutError'?'연결이 지연되고 있어요. 다시 시도해 주세요.':'글 등록 여부를 확인하지 못했습니다. 방명록을 확인해 주세요.';};
 const retry=$('retry-visit');
 async function loadGuestbook(){
  retry.hidden=true;
  status.textContent='방명록을 불러오는 중입니다.';
  const expected=latest+1;
  try{await request('visit');}
  catch(err){
   if(expected!==latest)return;
   status.textContent='방명록을 불러오지 못했습니다.';
   $('visit-summary-note').textContent='방문 현황을 불러오지 못했습니다. 방명록에서 다시 시도할 수 있습니다.';
   retry.hidden=false;
  }
 }
 retry.addEventListener('click',loadGuestbook);
 loadGuestbook();
 form.addEventListener('submit',async event=>{
   event.preventDefault();
   const button=form.querySelector('button');if(button.disabled)return;
   const nickname=form.elements.nickname.value.trim(),note=form.elements.message.value.trim();
   if(!nickname||!note){status.textContent='닉네임과 한마디를 입력해 주세요.';return;}
   button.disabled=true;retry.disabled=true;
   const draft=form.elements.message.value;
   try{await request('post',{nickname,note});retry.hidden=true;if(form.elements.message.value===draft)form.elements.message.value='';}catch(err){onError(err);}finally{button.disabled=false;retry.disabled=false;}
 });
})();




;(()=>{
 const buttons=document.querySelectorAll('#council button');
 const input=$('cquery');
 function apply(){
  const q=normalize(input.value);
  const rows=[...document.querySelectorAll('#council .cview:not([hidden]) article')];
  for(const row of rows)row.hidden=!normalize(row.textContent).includes(q);
  $('cempty').hidden=rows.some(row=>!row.hidden);
 }
 input.addEventListener('input',apply);
 for(const button of buttons)button.onclick=()=>{
  for(const b of buttons){
   b.setAttribute('aria-pressed',String(b===button));
   $(b.getAttribute('aria-controls')).hidden=b!==button;
  }
  input.value='';apply();
 };
 if(location.hash==='#council')$('collection').scrollIntoView();
})();
