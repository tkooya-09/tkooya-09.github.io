const site = 'https://tkooya-09.github.io';
const cookieName = '__Secure-ai-studio-session';
const cookiePath = '/functions/v1/studio-session';
const format = /^(?:v_)?[a-f0-9]{64}$/;

Deno.serve(async request => {
  if (request.headers.get('Origin') !== site) return new Response(null, {status:403});
  const headers = new Headers({
    'Access-Control-Allow-Origin': site, 'Access-Control-Allow-Credentials':'true',
    'Access-Control-Allow-Methods':'POST, OPTIONS', 'Access-Control-Allow-Headers':'apikey, content-type',
    'Cache-Control':'private, no-store', 'Vary':'Origin, Cookie', 'Content-Type':'application/json'
  });
  const reply = (data, status=200) => new Response(JSON.stringify(data), {status,headers});
  if (request.method==='OPTIONS') return new Response(null,{status:204,headers});
  if (request.method!=='POST' || !request.headers.get('Content-Type')?.startsWith('application/json')) return reply({},405);
  const setCookie = (token, age) => headers.set('Set-Cookie',cookieName+'='+token+'; Path='+cookiePath+'; Max-Age='+age+'; Secure; HttpOnly; SameSite=None; Partitioned');
  const cookie = (request.headers.get('Cookie') || '').split(';').map(part=>part.trim()).find(part=>part.startsWith(cookieName+'='))?.slice(cookieName.length+1) || '';
  let input;
  try { input=await request.json(); } catch { return reply({},400); }
  if (!input || typeof input!=='object') return reply({},400);
  if (input.action==='forget') {
    if (input.token===cookie) setCookie('',0);
    return reply({ok:true});
  }
  if (!['resume','remember'].includes(input.action)) return reply({},400);
  const token = input.action==='remember' ? input.token : cookie;
  if (typeof token!=='string' || !format.test(token)) return reply({session:null});
  try {
    const key=Deno.env.get('SUPABASE_ANON_KEY');
    const verify=await fetch(Deno.env.get('SUPABASE_URL')+'/rest/v1/rpc/studio_session_expiry',{
      method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({session_token:token}),signal:AbortSignal.timeout(8000)
    });
    if (!verify.ok) return reply({error:'unavailable'},503);
    const expires=Date.parse(await verify.json());
    const seconds=Math.floor((expires-Date.now())/1000);
    if (!(seconds>0)) return reply({session:null});
    if (input.action==='remember') {
      setCookie(token,seconds);
      return reply({expires});
    }
    if (input.area==='admin' && token.startsWith('v_')) return reply({session:null});
    return reply({session:{access_token:token,expires}});
  } catch { return reply({error:'unavailable'},503); }
});
