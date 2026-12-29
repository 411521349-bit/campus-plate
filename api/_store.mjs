import {createHash,randomBytes} from 'node:crypto';
// The account database: Upstash Redis over its REST address (added from the Vercel Marketplace, which sets KV_REST_API_*).
// Keys, the ones with <uid> are removed when a student deletes the account or does not use it for a year:
//   cp:user:<uid>   name, email, created, rev     cp:items:<uid>  one saved menu, weekly plan, favorite or avoided food per field
//   cp:feedback     messages from the feedback box (12 months)   cp:day:<date>  how often each feature was used that day, totals only
//   cp:usess:<uid>  its open sign-ins             cp:sess:<hash>  one sign-in (only a hash of the cookie is stored)
const url=()=>(process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL||'').replace(/\/$/,''),token=()=>process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN||'';
export const accountsOn=()=>!!(process.env.GOOGLE_CLIENT_ID&&process.env.GOOGLE_CLIENT_SECRET&&url()&&token());
export const storeOn=()=>!!(url()&&token());
// Runs all commands together (all or none) and gives back their results.
export async function redis(...cmds){
  const r=await fetch(url()+'/multi-exec',{method:'POST',headers:{authorization:'Bearer '+token(),'content-type':'application/json'},body:JSON.stringify(cmds),signal:AbortSignal.timeout(8000)});
  const d=await r.json().catch(()=>null);
  if(!r.ok||!Array.isArray(d))throw Error('store '+r.status+' '+String(d?.error||'').slice(0,120));
  return d.map(x=>{if(x.error)throw Error('store '+String(x.error).slice(0,120));return x.result});
}
// The site owner reads feedback and usage numbers in the account box. Who that is comes only from the OWNER_EMAIL setting; without it nobody can read them.
export const isOwner=email=>{const o=(process.env.OWNER_EMAIL||'').trim().toLowerCase();return !!o&&String(email||'').trim().toLowerCase()===o};
export const DAY=86400,SESSION_DAYS=90,KEEP_DAYS=365,COOKIE='__Host-cp';
const sha=s=>createHash('sha256').update(s).digest('hex');
export const publicId=uid=>sha('id:'+uid).slice(0,16);
export function cookies(request){const o={};(request.headers.get('cookie')||'').split(';').forEach(p=>{const i=p.indexOf('=');if(i>0)o[p.slice(0,i).trim()]=p.slice(i+1).trim()});return o}
export const cookie=(name,value,age)=>`${name}=${value}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax`;
const keepAlive=uid=>['cp:user:','cp:items:'].map(k=>['EXPIRE',k+uid,KEEP_DAYS*DAY]);
export async function openSession(uid,{name,email}){
  const t=randomBytes(32).toString('base64url'),h=sha(t),now=Date.now();
  await redis(['HSET','cp:user:'+uid,'name',name,'email',email],['HSETNX','cp:user:'+uid,'created',String(now)],['SET','cp:sess:'+h,JSON.stringify({uid,t:now}),'EX',SESSION_DAYS*DAY],['SADD','cp:usess:'+uid,h],['EXPIRE','cp:usess:'+uid,SESSION_DAYS*DAY],...keepAlive(uid));
  return cookie(COOKIE,t,SESSION_DAYS*DAY);
}
// Who is signed in on this request, or null. Once a day the sign-in and the account are kept for longer (setCookie).
export async function readSession(request){
  const t=cookies(request)[COOKIE];if(!t||!/^[\w-]{43}$/.test(t))return null;
  const h=sha(t),[raw]=await redis(['GET','cp:sess:'+h]);if(!raw)return null;
  const s=JSON.parse(raw);let setCookie=null;
  if(Date.now()-s.t>DAY*1000){await redis(['SET','cp:sess:'+h,JSON.stringify({uid:s.uid,t:Date.now()}),'XX','EX',SESSION_DAYS*DAY],['EXPIRE','cp:usess:'+s.uid,SESSION_DAYS*DAY],...keepAlive(s.uid));setCookie=cookie(COOKIE,t,SESSION_DAYS*DAY)}
  return {uid:s.uid,hash:h,setCookie};
}
export const closeSession=s=>redis(['DEL','cp:sess:'+s.hash],['SREM','cp:usess:'+s.uid,s.hash]);
export async function deleteAccount(uid){
  const [open]=await redis(['SMEMBERS','cp:usess:'+uid]);
  await redis(['DEL','cp:user:'+uid,'cp:items:'+uid,'cp:usess:'+uid,...(open||[]).map(h=>'cp:sess:'+h)]);
}
// Only this site's own pages may change an account.
export function fromHere(request){const o=request.headers.get('origin');return !!o&&o===new URL(request.url).origin&&(request.headers.get('content-type')||'').startsWith('application/json')}
export const reply=(data,status=200,setCookie=[])=>{const h=new Headers({'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'});[].concat(setCookie).filter(Boolean).forEach(c=>h.append('set-cookie',c));return new Response(JSON.stringify(data),{status,headers:h})};
