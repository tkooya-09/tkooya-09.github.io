import {initHaida} from './haida.js?v=office-track-1';
import {initPrivate} from './private.js?v=studio-manager-1';
const BASE='https://sbnjodqxvwgqgdnzcziz.supabase.co';
const KEY='sb_publishable_vDOafQ_YqlElOwBxLeHHvA_x1mgHGLw';
const $=id=>document.getElementById(id);
let accessToken='',generation=0,absoluteTimer;
let posts=[];
const viewerPage = location.hash === '#haida';
const messages={forbidden:'관리 권한이 없거나 로그인이 만료되었습니다. 다시 로그인해 주세요.',session_expired:'로그인이 만료되었습니다. 다시 로그인해 주세요.',setup_closed:'최초 관리자 등록이 이미 완료되었습니다.',invalid_credentials:'관리자 비밀번호가 맞지 않습니다.',rate_limited:'요청이 많습니다. 잠시 후 다시 시도해 주세요.',not_found:'해당 글을 찾지 못했습니다.',invalid_request:'입력 내용을 확인해 주세요.'};
function status(text){$('status').textContent=text;}
async function api(path,body,authenticated=false){
 const token=accessToken,epoch=generation;
 const response=await fetch(BASE+path,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json',},body:JSON.stringify(body),signal:AbortSignal.timeout(15000),cache:'no-store',referrerPolicy:'no-referrer'});
 const data=await response.json().catch(()=>({}));
 if(authenticated&&(epoch!==generation||!token))throw Error('로그아웃된 요청입니다. 다시 로그인해 주세요.');
 if(!response.ok){
  if(response.status===429)throw Error(messages.rate_limited);
  if(authenticated && response.status>=500)throw Error('서버에서 요청을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.');
  throw Error('요청을 처리하지 못했습니다. 새로고침 후 다시 시도해 주세요.');
 }
 if(data.error){if(data.error==='forbidden')await logout(messages.forbidden);throw Object.assign(Error(messages[data.error]||'요청을 처리하지 못했습니다.'),{code:data.error});}
 return data;
}
const rpc=(name,body={})=>api('/rest/v1/rpc/studio_password_admin',{session_token:accessToken,action:({studio_admin_dashboard:'read',studio_admin_moderate:'moderate',studio_admin_edit_post:'edit'})[name],...body},true);
const sessionChannel = typeof BroadcastChannel==='function' ? new BroadcastChannel('studio-signout') : null;
async function sessionCookie(action,token) {
 const response=await fetch(BASE+'/functions/v1/studio-session',{method:'POST',credentials:'include',cache:'no-store',referrerPolicy:'no-referrer',
  headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({action,token,area:viewerPage?'haida':'admin'}),signal:AbortSignal.timeout(12000)});
 if(!response.ok)throw Error('로그인 유지 상태를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.');
 return response.json();
}
function clearPage(message){
 accessToken='';generation++;document.body.classList.remove('signed-in');privateSpace.clear();meetings.clear();$('admin-password').hidden=true;$('password-change').reset();$('edit-form').reset();clearTimeout(absoluteTimer);posts=[];
 ['session-panel','dashboard','edit-panel'].forEach(id=>$(id).hidden=true);
 $('auth-panel').hidden=false;$('notes').replaceChildren();$('posts').replaceChildren();
 document.querySelectorAll('input[type=password]').forEach(el=>el.value='');status(message);
}
async function logout(message='로그아웃했습니다.'){
 const token=accessToken;
 clearPage(message);
 if(!token)return;
 const role=token.startsWith('v_')?'viewer':'admin';
 sessionChannel?.postMessage({event:'logout',role});
 const result=await Promise.allSettled([
  sessionCookie('forget',token),
  fetch(BASE+'/rest/v1/rpc/'+(role==='viewer'?'studio_haida':'studio_password_admin'),{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({session_token:token,action:'logout'}),cache:'no-store',keepalive:true,signal:AbortSignal.timeout(8000)}).then(r=>{if(!r.ok)throw Error();})
 ]);
 if(!accessToken && result.every(r=>r.status==='rejected'))status('연결이 끊겨 서버 로그아웃을 확인하지 못했습니다. 연결 후 다시 확인해 주세요.');
}
sessionChannel?.addEventListener('message',event=>{
 if(event.data?.event==='logout' && accessToken && event.data.role===(accessToken.startsWith('v_')?'viewer':'admin'))clearPage('다른 탭에서 로그아웃했습니다.');
});
function startSession(data){
 const expires=data.expires || Date.now()+(data.expires_in || 43200)*1000;
 accessToken=data.access_token;generation++;document.body.classList.add('signed-in');clearTimeout(absoluteTimer);
 absoluteTimer=setTimeout(()=>logout('로그인 유지 시간이 끝났습니다. 다시 로그인해 주세요.'),Math.max(0,expires-Date.now()));
 $('auth-panel').hidden=true;$('session-panel').hidden=false;
}
async function restoreLogin(){
 const epoch=generation;
 $('auth-panel').hidden=true;status('로그인 상태를 확인하고 있습니다.');
 try{
  const data=await sessionCookie('resume');
  if(epoch!==generation || accessToken)return;
  if(!data.session){status(viewerPage?'H-AIDA 열람 비밀번호를 입력해 주세요.':'관리자 비밀번호를 입력해 주세요.');return;}
  startSession(data.session);await loadWorkspace(true);
 }catch(error){if(epoch===generation || accessToken)status(error.message);}
 finally{if(epoch===generation && !accessToken)$('auth-panel').hidden=false;}
}
async function loadWorkspace(initial = false){
 const epoch = generation;
 if(viewerPage){
  if(initial) await meetings.open(); else await meetings.refresh();
 }else if(location.hash==='#activity'){
  if(initial) await privateSpace.open(); else await privateSpace.refresh();
 }else{
  $('admin-password').hidden=false;
  const sections = [
   ['업무 활동기록',initial ? privateSpace.open() : privateSpace.refresh()],
   ['H-AIDA 자료실',initial ? meetings.open(true) : meetings.refresh()],
   ['방명록·챌린지',dashboard()]
  ];
  const results=await Promise.allSettled(sections.map(([,request])=>request));
  if(epoch!==generation || !accessToken)return;
  const missing=sections.filter((_,index)=>results[index].status==='rejected').map(([label])=>label);
  if(missing.length){status(missing.join(', ')+' 자료를 불러오지 못했습니다. 새로고침으로 다시 시도해 주세요.');return;}
 }
 if(epoch===generation && accessToken)status('');
}
function node(tag,text){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;return el;}
function entry(item,target){
 const el=node('article');el.className='entry';
 el.append(node('h3',target==='note'?item.name:item.title));
 const meta=node('p',target==='post'?item.author+' · '+(item.category||''): '');
 const badge=node('span',item.hidden_at?'숨김':'공개');badge.className='badge';meta.append(badge);el.append(meta);
 const time=node('time',new Date(item.created||item.created_at).toLocaleString('ko-KR'));time.dateTime=item.created||item.created_at;el.append(time,node('p',item.message??item.content??''));
 const actions=node('div');actions.className='actions';const moderation=node('button',item.hidden_at?'공개로 복원':'공개 목록에서 숨기기');moderation.type='button';
 moderation.addEventListener('click',()=>run(moderation,async()=>{await rpc('studio_admin_moderate',{target,record_id:item.id,hide:!item.hidden_at});await dashboard();status(item.hidden_at?'글을 복원했습니다.':'글을 숨겼습니다.');}));actions.append(moderation);
 if(target==='post'){
  const edit=node('button','수정');edit.type='button';edit.className='secondary';edit.addEventListener('click',()=>{
   const form=$('edit-form');form.elements.id.value=item.id;form.elements.title.value=item.title;form.elements.content.value=item.content||'';form.elements.category.value=item.category||'';$('edit-panel').hidden=false;form.elements.title.focus();
  });actions.append(edit);
 }
 el.append(actions);return el;
}
async function dashboard(){
 const data=await rpc('studio_admin_dashboard');posts=data.posts;
 for(const [id,list,target] of [['notes',data.notes,'note'],['posts',data.posts,'post']])$(id).replaceChildren(...(list.length?list.map(item=>entry(item,target)):[node('p','등록된 글이 없습니다.')]));
 $('dashboard').hidden=false;
}
async function run(button,fn){if(button.disabled)return;button.disabled=true;try{await fn();}catch(error){status(error.name==='TimeoutError'?'연결이 지연됩니다. 잠시 후 다시 시도해 주세요.':error.message);}finally{button.disabled=false;}}
$('login-form').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;run(form.querySelector('button'),async()=>{
 generation++;
 const password=form.elements.password.value;form.elements.password.value='';
 const data=await api('/rest/v1/rpc/'+(viewerPage?'studio_haida_login':'studio_password_login'),{password});
 if(!data.access_token)throw Error('로그인에 실패했습니다.');
 const loginEpoch=++generation;
 let remembered=false;
 try{
  const saved=await sessionCookie('remember',data.access_token);
  if(saved.expires){data.expires=saved.expires;const check=await sessionCookie('resume');remembered=check.session?.access_token===data.access_token;}
 }catch{}
 if(loginEpoch!==generation)return;
 startSession(data);await loadWorkspace(true);
 if(!remembered && accessToken===data.access_token)status('현재 화면에 로그인했습니다. 브라우저가 로그인 유지 쿠키를 저장하지 못해 페이지를 이동하면 다시 로그인해야 합니다.');
});});
$('edit-form').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;run(form.querySelector('button'),async()=>{
 await rpc('studio_admin_edit_post',{record_id:form.elements.id.value,new_title:form.elements.title.value,new_content:form.elements.content.value,new_category:form.elements.category.value});$('edit-panel').hidden=true;await dashboard();status('게시글을 수정했습니다.');
});});
$('cancel-edit').addEventListener('click',()=>{$('edit-panel').hidden=true;});
$('logout').addEventListener('click',()=>logout());$('reload').addEventListener('click',event=>run(event.currentTarget,()=>loadWorkspace()));
// Auth credentials never enter localStorage, sessionStorage, URLs, or rendered messages.
if(location.hash==='#lecture')history.replaceState(null,'',location.pathname+'#activity');
if(location.hash&&!['#activity','#haida'].includes(location.hash)){history.replaceState(null,'',location.pathname);status('관리자 비밀번호로 로그인해 주세요.');}
window.addEventListener('hashchange',()=>location.reload());
window.addEventListener('pagehide',()=>clearPage('로그인 상태를 확인합니다.'));
window.addEventListener('pageshow',event=>{if(event.persisted)restoreLogin();});

async function privateRequest(action,payload={},file=null,binary=false){
 const token=accessToken,epoch=generation;if(!token)throw Error(messages.forbidden);
 const headers={apikey:KEY,'x-studio-session':token};let body;
 if(file){body=new FormData();body.set('payload',JSON.stringify(payload));body.set('file',file);}
 else{headers['Content-Type']='application/json';body=JSON.stringify({action,payload});}
 const response=await fetch(BASE+'/functions/v1/studio-private',{method:'POST',headers,body,cache:'no-store',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(120000)});
 if(epoch!==generation||!accessToken)throw Error('로그아웃된 요청입니다. 다시 로그인해 주세요.');
 if(!response.ok){const data=await response.json().catch(()=>({}));if(response.status===401){await logout(messages.forbidden);throw Error(messages.forbidden);}const errors={invalid_file:'PPT, PPTX 또는 PDF 형식의 파일을 확인해 주세요.',file_too_large:'파일은 25 MB 이하로 올려 주세요.',file_required:'강의 파일을 선택해 주세요.',file_failed:'파일 처리에 실패했습니다. 다시 시도해 주세요.',invalid_request:'입력 내용을 확인해 주세요.',not_found:'기록을 찾을 수 없습니다.'};throw Error(errors[data.error]||'저장소 연결에 실패했습니다. 잠시 후 다시 시도해 주세요.');}
 const data=binary?await response.blob():await response.json();if(epoch!==generation||!accessToken)throw Error('로그인이 만료되었습니다.');return data;
}
const meetings=initHaida({request:(action,payload={})=>api('/rest/v1/rpc/studio_haida',{session_token:accessToken,action,payload},true),run,status});
Object.assign(messages,{history_changed:'다른 창에서 연혁이 변경되었습니다. 새로고침한 뒤 다시 열어 주세요.',invalid_viewer_password:'H-AIDA 열람 비밀번호가 맞지 않습니다.',haida_unconfigured:'열람 비밀번호를 아직 설정하지 않았습니다. 관리자 모드에서 설정해 주세요.',slot_taken:'해당 월·종류에 이미 파일이 있습니다.',extension_changed:'파일명만 수정할 때는 원래 확장자를 유지해 주세요.',document_changed:'다른 창에서 자료가 바뀌었습니다. 새로 표시된 목록을 확인해 주세요.',password_length:'새 비밀번호는 7자 이상, 72바이트 이하로 입력해 주세요.'});
$('password-change').addEventListener('submit',event=>{
 event.preventDefault();
 const form=event.currentTarget;
 run(form.querySelector('button'),async()=>{
  if(form.elements.next.value!==form.elements.confirm.value)throw Error('새 비밀번호 확인이 일치하지 않습니다.');
  if(new TextEncoder().encode(form.elements.next.value).length>72)throw Error(messages.password_length);
  await api('/rest/v1/rpc/studio_change_password',{session_token:accessToken,current_password:form.elements.current.value,new_password:form.elements.next.value},true);
  await logout('비밀번호를 변경했습니다. 새 비밀번호로 로그인해 주세요.');
 });
});
if(!viewerPage && location.hash!=='#activity') document.body.classList.add('admin-overview');
if(viewerPage){
 $('haida-admin-link').hidden=false;
 status('H-AIDA 열람 비밀번호를 입력해 주세요.');
 document.body.classList.add('meetings');document.title='H-AIDA 정례회의 · 시아아빠의 AI작업실';
 document.querySelector('main > h1').textContent='H-AIDA 정례회의';
 document.querySelector('main > h1 + p').textContent='열람 비밀번호로 로그인하면 월별 회의 계획과 결과를 내려받을 수 있습니다.';
}
const privateSpace=initPrivate({request:privateRequest,status,run,fetchPresentation:id=>api('/rest/v1/rpc/studio_activity_presentation',{session_token:accessToken,record_id:id},true)});

$('tree-logout').addEventListener('click',()=>logout());
if(location.hash==='#activity'){document.querySelector('main > h1').textContent='업무 나무';document.querySelector('main > h1 + p').hidden=true;}

restoreLogin();
