import {createHash,randomBytes} from 'node:crypto';
import {accountsOn,storeOn,redis,cookies,cookie,openSession,readSession,closeSession,deleteAccount,fromHere,publicId,reply,isOwner,COOKIE} from './_store.mjs';
// Optional sign-in with Google (OpenID Connect, authorization code flow with state, nonce and PKCE). No password ever reaches this site.
//   GET /api/auth            is sign-in switched on, and who is signed in
//   GET /api/auth?go=google  start: sends the browser to Google
//   GET /api/auth?code=...   Google sends the browser back here
//   POST {action}            logout | delete
const FLOW='__Host-cp-flow',rnd=()=>randomBytes(24).toString('base64url');
const go=(to,set=[])=>{const h=new Headers({location:to,'cache-control':'no-store','referrer-policy':'no-referrer'});[].concat(set).forEach(c=>h.append('set-cookie',c));return new Response(null,{status:302,headers:h})};
const clean=(s,n)=>String(s||'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,n);
async function finish(request,u,self){
  const done=(what,set=[])=>go('/?signin='+what,[cookie(FLOW,'',0),...set]);
  const [state,nonce,verifier]=(cookies(request)[FLOW]||'').split('.');
  if(u.searchParams.get('error'))return done(u.searchParams.get('error')==='access_denied'?'cancel':'error');
  // The browser that comes back must be the one that started: without its cookie nobody is signed in.
  if(!state||!verifier||u.searchParams.get('state')!==state)return done('expired');
  try{
    const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},signal:AbortSignal.timeout(10000),
      body:new URLSearchParams({code:u.searchParams.get('code'),client_id:process.env.GOOGLE_CLIENT_ID.trim(),client_secret:process.env.GOOGLE_CLIENT_SECRET.trim(),redirect_uri:self,grant_type:'authorization_code',code_verifier:verifier})});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||!d.id_token){console.error('google sign-in',r.status,String(d.error||'').slice(0,60));return done('error')}
    // The token comes straight from Google over HTTPS, so its content is checked and its signature needs no second check.
    const c=JSON.parse(Buffer.from(d.id_token.split('.')[1],'base64url').toString());
    if(!['https://accounts.google.com','accounts.google.com'].includes(c.iss)||c.aud!==process.env.GOOGLE_CLIENT_ID.trim()||!(c.exp*1000>Date.now())||c.nonce!==nonce||!/^[\w-]{1,255}$/.test(String(c.sub||''))){console.error('google sign-in: token refused');return done('error')}
    return done('ok',[await openSession('g:'+c.sub,{name:clean(c.name,80)||clean(c.email,80),email:c.email_verified===false?'':clean(c.email,120)})]);
  }catch(e){console.error('google sign-in',String(e.message||e).slice(0,160));return done('error')}
}
export default {async fetch(request){
  const u=new URL(request.url),self=u.origin+'/api/auth';
  if(request.method==='GET'){
    // Asked once a week by the price update, so that the free database is not closed for being idle.
    if(u.searchParams.has('ping')){if(storeOn())try{await redis(['PING'])}catch{return reply({ok:false},502)}return reply({ok:storeOn()})}
    if(!accountsOn())return u.searchParams.has('go')||u.searchParams.has('state')?go('/'):reply({enabled:false,user:null});
    if(u.searchParams.get('go')==='google'){
      const state=rnd(),nonce=rnd(),verifier=randomBytes(32).toString('base64url');
      const q=new URLSearchParams({client_id:process.env.GOOGLE_CLIENT_ID.trim(),redirect_uri:self,response_type:'code',scope:'openid email profile',state,nonce,prompt:'select_account',code_challenge:createHash('sha256').update(verifier).digest('base64url'),code_challenge_method:'S256'});
      return go('https://accounts.google.com/o/oauth2/v2/auth?'+q,[cookie(FLOW,[state,nonce,verifier].join('.'),600)]);
    }
    if(u.searchParams.has('state')||u.searchParams.has('error'))return finish(request,u,self);
    try{
      const s=await readSession(request);if(!s)return reply({enabled:true,user:null});
      const [name,email]=(await redis(['HMGET','cp:user:'+s.uid,'name','email']))[0];
      if(email==null&&name==null)return reply({enabled:true,user:null},200,cookie(COOKIE,'',0));
      const user={id:publicId(s.uid),name,email};if(isOwner(email)){user.owner=true;user.feedback=Number((await redis(['HLEN','cp:feedback']))[0])||0}
      return reply({enabled:true,user},200,s.setCookie);
    }catch(e){console.error('account',String(e.message||e).slice(0,160));return reply({error:'store'},503)}
  }
  if(request.method!=='POST')return reply({error:'Method not allowed.'},405);
  if(!accountsOn()||!fromHere(request))return reply({error:'Not allowed.'},403);
  try{
    const {action}=await request.json(),s=await readSession(request);
    if(action==='logout'){if(s)await closeSession(s);return reply({ok:true},200,cookie(COOKIE,'',0))}
    if(action==='delete'){if(!s)return reply({error:'signin'},401);await deleteAccount(s.uid);return reply({ok:true},200,cookie(COOKIE,'',0))}
    return reply({error:'Unknown action.'},400);
  }catch(e){console.error('account',String(e.message||e).slice(0,160));return reply({error:'store'},503)}
}};
