(()=>{
const form=document.querySelector('#entry'),msg=form.querySelector('p'),button=form.querySelector('button');
let open=false;
window.addEventListener('pagehide',()=>{if(open)document.body.replaceChildren()});
window.addEventListener('pageshow',e=>{if(e.persisted&&open)location.reload()});
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
form.onsubmit=async e=>{
 e.preventDefault();
 if(button.disabled)return;
 button.disabled=true;msg.textContent='확인 중…';
 try{
 const response=await fetch('https://sbnjodqxvwgqgdnzcziz.supabase.co/rest/v1/rpc/unlock_ai_studio',{method:'POST',cache:'no-store',signal:AbortSignal.timeout(15000),headers:{apikey:'sb_publishable_vDOafQ_YqlElOwBxLeHHvA_x1mgHGLw','Content-Type':'application/json'},body:JSON.stringify({passphrase:form.pass.value})});
 if(!response.ok)throw Error();
 const data=await response.json();
 if(data.status!=='ok'){
 msg.textContent=data.status==='limited'?'입력 횟수를 초과했습니다. 10분 후 다시 시도해 주세요.':'비밀번호가 맞지 않습니다.';
 form.pass.select();return;
 }
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(data.key.match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['decrypt']);
 const raw=bytes(document.querySelector('#sealed').textContent);
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},key,raw.slice(12));
 const {body,items}=JSON.parse(new TextDecoder().decode(plain));
 const admin=document.body.dataset.page==='admin';
 const script=document.createElement('script');
 if(admin)script.type='module';
 script.src=admin?'assets/app/admin.js?v=office-track-1':'assets/app/site.js?v=gate29';
 script.onerror=()=>{document.body.textContent='화면을 불러올 수 없습니다. 새로고침해 주세요.'};
 form.reset();open=true;window.studioItems=items;
 document.body.innerHTML=body;
 document.querySelector('#lockStudio').onclick=()=>{document.body.replaceChildren();location.reload()};
 document.body.append(script);
 }catch{msg.textContent='작업실에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.'}
 finally{button.disabled=false}
};
})();
