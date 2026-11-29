import { createClient } from 'npm:@supabase/supabase-js@2.57.4';
const origin='https://tkooya-09.github.io';
const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'apikey,content-type,x-studio-session','Access-Control-Allow-Methods':'POST,OPTIONS','Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff'};
const reply=(data        ,status=200)=>new Response(JSON.stringify(data),{status,headers:{...headers,'Content-Type':'application/json'}});
const limit=25*1024*1024;
Deno.serve(async(req        )=>{
 if(req.headers.get('origin')&&req.headers.get('origin')!==origin)return reply({error:'forbidden'},403);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return reply({error:'invalid_request'},405);
 const token=req.headers.get('x-studio-session')||'';
 if(!/^[a-f0-9]{64}$/.test(token))return reply({error:'forbidden'},401);
 const db=createClient(Deno.env.get('SUPABASE_URL') ,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ,{auth:{persistSession:false,autoRefreshToken:false}});
 const rpc=async(action       ,payload                       ={})=>{
  const {data,error}=await db.rpc('studio_private_gateway',{session_token:token,action,payload});
  if(error)throw new Error('server_error');
  if(data?.error)throw new Error(data.error);
  return data;
 };
 try{
  await rpc('authorize');
  // Bound the stream even if Content-Length is missing or forged.
  if(Number(req.headers.get('content-length')||0)>limit+65536)return reply({error:'file_too_large'},413);
  const reader=req.body?.getReader(); if(!reader)return reply({error:'invalid_request'},400);
  const chunks             =[];let bytes=0;
  while(true){const {value,done}=await reader.read();if(done)break;bytes+=value.length;if(bytes>limit+65536){await reader.cancel();return reply({error:'file_too_large'},413);}chunks.push(value);}
  const body=new Blob(chunks);const type=req.headers.get('content-type')||'';
  let action       ,payload                       ,file               ;
  if(type.startsWith('multipart/form-data')){
   const form=await new Response(body,{headers:{'Content-Type':type}}).formData();
   action='save';payload=JSON.parse(String(form.get('payload')||'{}'));const f=form.get('file');if(f instanceof File&&f.size)file=f;
  }else{const input=JSON.parse(await body.text());action=input.action;payload=input.payload||{};}
  if(action==='list')return reply(await rpc('list'));
  if(action==='download'||action==='delete'){
   const rec=await rpc('get',{id:payload.id});
   if(action==='download'){
    if(!rec.file_path)return reply({error:'not_found'},404);
    const {data,error}=await db.storage.from('studio-private').download(rec.file_path);
    if(error)throw new Error('file_failed');
    await rpc('authorize');
    return new Response(data,{headers:{...headers,'Content-Type':'application/octet-stream','Content-Disposition':"attachment; filename*=UTF-8''"+encodeURIComponent(rec.file_name)}});
   }
   if(rec.file_path){const {error}=await db.storage.from('studio-private').remove([rec.file_path]);if(error)throw new Error('file_failed');}
   return reply(await rpc('delete',{id:payload.id}));
  }
  if(action!=='save')return reply({error:'invalid_request'},400);
  const clean                       ={};
  for(const key of ['id','kind','title','event_date','category','organization','content','outcome','next_action']){if(payload[key]!==undefined)clean[key]=payload[key];}
  let path                 ;
  if(file){
   if(clean.id||clean.kind!=='lecture'||! /\.(pptx?|pdf)$/i.test(file.name)||file.size>limit||file.name.length>240)return reply({error:'invalid_file'},400);
   const magic=new Uint8Array(await file.slice(0,8).arrayBuffer());
   const ext=file.name.split('.').pop() .toLowerCase();
   const valid=ext==='pdf'?String.fromCharCode(...magic.slice(0,5))==='%PDF-':ext==='pptx'?magic[0]===80&&magic[1]===75:magic[0]===208&&magic[1]===207&&magic[2]===17&&magic[3]===224;
   if(!valid)return reply({error:'invalid_file'},400);
   path=crypto.randomUUID()+'.'+ext;
   const {error}=await db.storage.from('studio-private').upload(path,file,{contentType:'application/octet-stream',upsert:false});
   if(error)throw new Error('file_failed');
   Object.assign(clean,{file_path:path,file_name:file.name,file_size:file.size});
  }
  if(!clean.id&&clean.kind==='lecture'&&!file)return reply({error:'file_required'},400);
  try{return reply(await rpc('save',clean));}catch(error){if(path)await db.storage.from('studio-private').remove([path]);throw error;}
 }catch(error){const code=error instanceof Error?error.message:'server_error';const safe=['forbidden','not_found','invalid_request','file_failed','file_required'].includes(code)?code:'server_error';return reply({error:safe},safe==='forbidden'?401:400);}
});
