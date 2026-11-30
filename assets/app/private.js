export function initPrivate({request,status,run}){
 const $=id=>document.getElementById(id),el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 let records=[],kind='lecture',active=false,version=0;
 const form=$('private-form');
 const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 function reset(){form.reset();form.elements.id.value='';form.elements.event_date.value=today();form.elements.kind.value=kind;$('file-label').hidden=kind!=='lecture';form.elements.file.required=kind==='lecture';form.elements.file.disabled=kind!=='lecture';$('private-editor').hidden=true;}
 function setEditing(editing){
  document.body.classList.toggle('tree-edit',editing);
  $('tree-manage').textContent=editing?'업무 나무 보기':'기록 편집';
  $('tree-manage').setAttribute('aria-expanded',String(editing));
 }
 $('tree-manage').addEventListener('click',()=>setEditing(!document.body.classList.contains('tree-edit')));
 function show(next){kind=next==='activity'?'activity':'lecture';document.body.classList.toggle('tree-view',kind==='activity');setEditing(false);$('private-heading').textContent=kind==='lecture'?'강의자료':'업무 활동기록';$('private-add').textContent=kind==='lecture'?'강의자료 올리기':'활동기록 작성';document.querySelectorAll('[data-private-kind]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.privateKind===kind)));$('public-fields').hidden=kind!=='activity';form.querySelector('button[type=submit]').textContent='비공개로 저장';reset();render();}
 const host=$('work-tree-host');
 function updateTree(){
  if (!active || kind!=='activity'){host.replaceChildren();return;}
  const send=frame=>frame.contentWindow?.postMessage({type:'private-tree',records:records.filter(r=>r.kind==='activity').map(({title,event_date,category,content,outcome})=>({title,event_date,category,content,outcome}))},location.origin);
  const current=host.firstElementChild;
  if(current){send(current);return;}
  const frame=document.createElement('iframe');frame.src='work-tree.html?v=ppt-1';frame.title='비공개 업무 나무';frame.width='100%';frame.height='580';
  frame.addEventListener('load',()=>{if(active && frame.isConnected)send(frame);});host.append(frame);
 }
 function render(){updateTree();
  const q=$('private-search').value.trim().toLowerCase(),month=$('private-month').value;
  const rows=records.filter(r=>r.kind===kind&&(!month||r.event_date?.startsWith(month))&&[r.title,r.category,r.organization,r.content,r.outcome,r.next_action,r.file_name].join(' ').toLowerCase().includes(q));
  $('private-count').textContent=rows.length+'건';
  $('private-list').replaceChildren(...(rows.length?rows.map(r=>{
   const card=el('article');card.className='entry';card.append(el('h3',r.title),el('p',[r.event_date,r.category,r.organization].filter(Boolean).join(' · ')));
   if(r.content||r.outcome||r.next_action){const detail=el('details');detail.className='record-details';detail.append(el('summary','내용·성과 보기'));if(r.content)detail.append(el('p',r.content));if(r.outcome)detail.append(el('p','성과 · '+r.outcome));if(r.next_action)detail.append(el('p','다음 할 일 · '+r.next_action));card.append(detail);}
   if(r.file_name)card.append(el('p',r.file_name+' · '+(r.file_size/1048576).toFixed(1)+' MB'));
   const actions=el('div');actions.className='actions';
   const button=(text,fn)=>{const b=el('button',text);b.type='button';if(text==='수정')b.className='secondary';if(text==='삭제')b.className='delete-record';b.addEventListener('click',()=>run(b,fn));actions.append(b);};
   if(r.file_name)button('다운로드',async()=>{const blob=await request('download',{id:r.id},null,true);const url=URL.createObjectURL(blob);const a=el('a');a.href=url;a.download=r.file_name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status('파일을 다운로드했습니다.');});
   button('수정',async()=>{reset();for(const key of ['id','kind','title','event_date','category','organization','content','outcome','next_action'])form.elements[key].value=r[key]||'';$('file-label').hidden=true;form.elements.file.required=false;form.elements.file.disabled=true;$('private-editor').hidden=false;form.elements.title.focus();});
   button('삭제',async()=>{if(!confirm('“'+r.title+'” 기록과 첨부파일을 삭제할까요?'))return;await request('delete',{id:r.id});await refresh();status('삭제했습니다.');});
   card.append(actions);return card;
  }):[el('p',records.some(r=>r.kind===kind)?'검색 조건에 맞는 기록이 없습니다.':kind==='lecture'?'강의한 PPT를 올려 나만의 자료실을 시작하세요.':'오늘의 업무, 회의와 성과를 기록해 보세요.')]));
 }
 async function refresh(){const stamp=version;const data=await request('list');if(!active||stamp!==version)return;records=data.records.map(record => {
   const name=(record.category || '').trim();
   if(record.kind==='activity' && (name==='강의' || /^ppt$/i.test(name))) return {...record,category:'PPT'};
   return record;
  });render();$('private-limit').textContent=data.total>1000?'최근 1,000건을 표시합니다. 전체 '+data.total+'건':'';}
 $('private-add').addEventListener('click',()=>{reset();$('private-editor').hidden=false;form.elements.title.focus();});
 $('private-cancel').addEventListener('click',reset);
 $('private-search').addEventListener('input',render);$('private-month').addEventListener('input',render);
 $('private-refresh').addEventListener('click',e=>run(e.currentTarget,refresh));
 document.querySelectorAll('[data-private-kind]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.privateKind)));
 form.addEventListener('submit',e=>{e.preventDefault();run(form.querySelector('button[type=submit]'),async()=>{
  const data=Object.fromEntries(new FormData(form));const file=form.elements.file.files[0];delete data.file;
  if(file&&file.size>25*1024*1024)throw Error('파일은 25 MB 이하로 올려 주세요.');
  await request('save',data,file);reset();await refresh();status('비공개로 저장했습니다.');
 });});
 return {async open(){active=true;version++;$('private-workspace').hidden=false;show(location.hash==='#activity'?'activity':'lecture');await refresh();},clear(){document.body.classList.remove('tree-view','tree-edit');active=false;host.replaceChildren();version++;records=[];reset();$('private-search').value='';$('private-month').value='';$('private-list').replaceChildren();$('private-workspace').hidden=true;}};
}
