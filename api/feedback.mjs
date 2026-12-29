import {randomBytes} from 'node:crypto';
import {storeOn,redis,readSession,fromHere,isOwner,reply,DAY} from './_store.mjs';
import {overLimit} from './_limit.mjs';
// The feedback box and the usage numbers. Nobody has to sign in to write; only the site owner can read.
//   POST {action:'send',kind,text,reply,ctx}   a message          POST {action:'count',what}  one more use of a feature today (totals only, no visitor id)
//   GET                                        owner: messages and numbers of the last 30 days   POST {action:'done',id}  owner: remove a message
const KINDS=['price','dish','bug','idea'],WHAT=['open','new','app','plan','swap','week','fridge','chat','photo','save','share','install'],KEEP=365*DAY*1000,MAX=500;
const clean=(s,n)=>String(s??'').replace(/\r/g,'').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g,' ').trim().slice(0,n);
export const dayOf=t=>new Date(t+8*3600e3).toISOString().slice(0,10); // Taiwan date
const timeOf=id=>parseInt(String(id).split('-')[0],36)||0;
async function owner(request){const s=await readSession(request);if(!s)return null;return isOwner((await redis(['HGET','cp:user:'+s.uid,'email']))[0])?s:null}
export default {async fetch(request){
  if(!storeOn())return reply({error:'off'},503);
  try{
    if(request.method==='GET'){
      const s=await owner(request);if(!s)return reply({error:'Not allowed.'},403);
      const days=Array.from({length:30},(_,i)=>dayOf(Date.now()-i*DAY*1000)),[all,...use]=await redis(['HGETALL','cp:feedback'],...days.map(d=>['HGETALL','cp:day:'+d]));
      const pairs=x=>Array.isArray(x)?x:Object.entries(x||{}).flat(),items=[],a=pairs(all);
      for(let i=0;i<a.length;i+=2)try{items.push({id:a[i],t:timeOf(a[i]),...JSON.parse(a[i+1])})}catch{}
      items.sort((x,y)=>y.t-x.t);
      return reply({items,days:days.map((d,i)=>{const o={d},u=pairs(use[i]);for(let k=0;k<u.length;k+=2)o[u[k]]=Number(u[k+1])||0;return o})},200,s.setCookie);
    }
    if(request.method!=='POST')return reply({error:'Method not allowed.'},405);
    if(!fromHere(request))return reply({error:'Not allowed.'},403);
    const raw=await request.text();if(raw.length>6000)return reply({error:'too big'},413);
    let b;try{b=JSON.parse(raw)}catch{return reply({error:'Invalid request.'},400)}
    if(b?.action==='count'){
      if(!WHAT.includes(b.what))return reply({error:'Unknown.'},400);
      if(overLimit(request,'count'))return reply({ok:false},429);
      const k='cp:day:'+dayOf(Date.now());await redis(['HINCRBY',k,b.what,1],['EXPIRE',k,400*DAY]);return reply({ok:true});
    }
    if(b?.action==='done'){
      const s=await owner(request);if(!s)return reply({error:'Not allowed.'},403);
      const [,left]=await redis(['HDEL','cp:feedback',clean(b.id,40)||'-'],['HLEN','cp:feedback']);return reply({ok:true,left:Number(left)||0},200,s.setCookie);
    }
    if(b?.action!=='send')return reply({error:'Unknown action.'},400);
    const text=clean(b.text,1000),kind=KINDS.includes(b.kind)?b.kind:'idea',mail=clean(b.reply,120),c=b.ctx&&typeof b.ctx==='object'?b.ctx:{};
    if(text.length<3)return reply({error:'empty'},400);
    if(overLimit(request,'feedback'))return reply({error:'limit'},429);
    const now=Date.now(),id=now.toString(36)+'-'+randomBytes(4).toString('hex');
    const item={kind,text,reply:/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)?mail:'',lang:clean(c.lang,20),device:clean(c.device,60),dishes:(Array.isArray(c.dishes)?c.dishes:[]).slice(0,4).map(x=>clean(x,90)).filter(Boolean)};
    const [,ids]=await redis(['HSET','cp:feedback',id,JSON.stringify(item)],['HKEYS','cp:feedback']);
    // Messages older than a year go, and so do the oldest ones when there are too many.
    const sorted=(ids||[]).sort((x,y)=>timeOf(y)-timeOf(x)),old=sorted.filter((x,i)=>i>=MAX||now-timeOf(x)>KEEP);if(old.length)await redis(['HDEL','cp:feedback',...old]);
    return reply({ok:true});
  }catch(e){console.error('feedback',String(e.message||e).slice(0,160));return reply({error:'store'},503)}
}};
