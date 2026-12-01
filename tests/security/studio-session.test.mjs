import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

test('resume a server-validated session across studio pages and retain the viewer boundary',async()=>{
 const source=await readFile(new URL('../../supabase/functions/studio-session/index.ts',import.meta.url),'utf8');
 let handler,valid=true;
 const ctx={Response,Headers,AbortSignal,Deno:{env:{get:()=>''},serve:fn=>{handler=fn;}},
  fetch:async()=>Response.json(valid ? new Date(Date.now()+3600000).toISOString() : null)};
 vm.runInNewContext(source,ctx);
 const origin='https://tkooya-09.github.io';
 const send=(body,cookie='',site=origin)=>handler(new Request('https://example.test',{method:'POST',headers:{Origin:site,Cookie:cookie,'Content-Type':'application/json'},body:JSON.stringify(body)}));
 for(const role of ['admin','viewer']){
  const token=(role==='viewer'?'v_':'')+'2'.repeat(64);
  const remember=await send({action:'remember',token});
  const header=remember.headers.get('Set-Cookie');
  for(const flag of ['HttpOnly','Secure','SameSite=None','Partitioned'])assert.ok(header.includes(flag));
  const cookie=header.split(';')[0];
  assert.equal((await (await send({action:'resume',area:'haida'},cookie)).json()).session.access_token,token);
  const admin=(await (await send({action:'resume',area:'admin'},cookie)).json()).session;
  assert.equal(admin?.access_token,role==='admin'?token:undefined);
  assert.equal((await send({action:'resume'},cookie,'https://other.example')).status,403);
  assert.match((await send({action:'forget',token},cookie)).headers.get('Set-Cookie'),/Max-Age=0/);
  valid=false;
  assert.equal((await (await send({action:'resume'},cookie)).json()).session,null);
  valid=true;
 }
});