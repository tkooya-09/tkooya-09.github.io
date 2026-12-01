export function initPrivate({request,status,run,fetchPresentation}){
 const $=id=>document.getElementById(id),el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 let records=[],active=false,version=0;
 const form=$('private-form');
 const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 function reset(){form.reset();form.elements.id.value='';form.elements.event_date.value=today();$('private-editor').hidden=true;}
 function setEditing(editing){
  document.body.classList.toggle('tree-edit',editing);
  $('tree-manage').textContent=editing?'업무 나무 보기':'기록 편집';
  $('tree-manage').setAttribute('aria-expanded',String(editing));
 }
 $('tree-manage').addEventListener('click',()=>setEditing(!document.body.classList.contains('tree-edit')));
 const host=$('work-tree-host');
 async function downloadPresentation(id){
  const file=await fetchPresentation(id);
  const bytes=Uint8Array.from(atob(file.data),char=>char.charCodeAt(0));
  const url=URL.createObjectURL(new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.presentationml.presentation'}));
  const link=el('a');link.href=url;link.download=file.filename;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
 }
 window.addEventListener('message',async event=>{
  const frame=host.firstElementChild;
  if(!active || !frame || event.origin!==location.origin || event.source!==frame.contentWindow || event.data?.type!=='download-presentation')return;
  const id=event.data.id;
  if(!records.some(r=>r.id===id && r.has_presentation))return;
  let message;
  try{await downloadPresentation(id);message='PPT 다운로드를 시작했습니다.';}
  catch(error){message=error.message;}
  if(frame.isConnected && active)frame.contentWindow.postMessage({type:'presentation-status',id,message},location.origin);
 });
 function updateTree(){
  if (!active || !document.body.classList.contains('tree-view')){host.replaceChildren();return;}
  const send=frame=>frame.contentWindow?.postMessage({type:'private-tree',records:records.map(({id,title,event_date,category,content,outcome,has_presentation})=>({id,title,event_date,category,content,outcome,has_presentation}))},location.origin);
  const current=host.firstElementChild;
  if(current){send(current);return;}
  const frame=document.createElement('iframe');frame.src='work-tree.html?v=activity-ppt-1';frame.title='비공개 업무 나무';frame.width='100%';frame.height='580';
  frame.addEventListener('load',()=>{if(active && frame.isConnected)send(frame);});host.append(frame);
 }
 function render(){updateTree();
  const q=$('private-search').value.trim().toLowerCase(),month=$('private-month').value;
  const rows=records.filter(r=>(!month||r.event_date?.startsWith(month))&&[r.title,r.category,r.organization,r.content,r.outcome,r.next_action,r.file_name].join(' ').toLowerCase().includes(q));
  $('private-count').textContent=(q||month)?rows.length+' / '+records.length+'건':rows.length+'건';
  $('private-list').replaceChildren(...(rows.length?rows.map(r=>{
   const card=el('details');card.className='activity-row';
   const summary=el('summary');
   const date=el(r.event_date?'time':'span',r.event_date?.replaceAll('-','.')||'날짜 미등록');
   if(r.event_date)date.dateTime=r.event_date;
   date.className='activity-date';
   const category=el('span',r.category||'미분류');category.className='activity-category';
   const title=el('strong',r.title);title.className='activity-title';
   summary.append(date,category,title);card.append(summary);
   const detail=el('div');detail.className='activity-detail';
   for(const [label,value] of [['기관·장소',r.organization],['내용',r.content],['성과',r.outcome],['다음 할 일',r.next_action]]){
    if(value){const line=el('p');line.append(el('b',label),el('span',value));detail.append(line);}
   }
   if(r.file_name)detail.append(el('p',r.file_name+' · '+(r.file_size/1048576).toFixed(1)+' MB'));
   const actions=el('div');actions.className='actions';
   const button=(text,fn)=>{const b=el('button',text);b.type='button';if(text==='수정')b.className='secondary';if(text==='삭제')b.className='delete-record';b.addEventListener('click',()=>run(b,fn));actions.append(b);};
   if(r.has_presentation)button('행사 진행자료 PPT 다운로드',()=>downloadPresentation(r.id));
   if(r.file_name)button('다운로드',async()=>{const blob=await request('download',{id:r.id},null,true);const url=URL.createObjectURL(blob);const a=el('a');a.href=url;a.download=r.file_name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status('파일을 다운로드했습니다.');});
   button('수정',async()=>{reset();for(const key of ['id','kind','title','event_date','category','organization','content','outcome','next_action'])form.elements[key].value=r[key]||'';$('private-editor').hidden=false;form.elements.title.focus();});
   button('삭제',async()=>{if(!confirm('“'+r.title+'” 기록과 첨부파일을 삭제할까요?'))return;await request('delete',{id:r.id});await refresh();status('삭제했습니다.');});
   detail.append(actions);card.append(detail);return card;
  }):[el('p',records.length?'검색 조건에 맞는 기록이 없습니다.':'오늘의 업무, 회의와 성과를 기록해 보세요.')]));
 }
 async function refresh(){const stamp=version;const data=await request('list');if(!active||stamp!==version)return;records=data.records.filter(record => record.kind==='activity').map(record => {
   const name=(record.category || '').trim();
   if(name==='강의' || /^ppt$/i.test(name)) return {...record,category:'PPT'};
   return record;
  });render();$('private-limit').textContent=data.total>1000?'최근 1,000건을 표시합니다. 전체 '+data.total+'건':'';}
 $('private-add').addEventListener('click',()=>{reset();$('private-editor').hidden=false;form.elements.title.focus();});
 $('private-cancel').addEventListener('click',reset);
 $('private-search').addEventListener('input',render);$('private-month').addEventListener('input',render);
 $('private-refresh').addEventListener('click',e=>run(e.currentTarget,refresh));
 form.addEventListener('submit',e=>{e.preventDefault();run(form.querySelector('button[type=submit]'),async()=>{
  const data=Object.fromEntries(new FormData(form));
  await request('save',data);reset();await refresh();status('비공개로 저장했습니다.');
 });});
 return {refresh,async open(){active=true;version++;$('private-workspace').hidden=false;document.body.classList.toggle('tree-view',location.hash==='#activity');setEditing(false);reset();render();await refresh();},clear(){document.body.classList.remove('tree-view','tree-edit');active=false;host.replaceChildren();version++;records=[];reset();$('private-search').value='';$('private-month').value='';$('private-list').replaceChildren();$('private-workspace').hidden=true;}};
}
